import * as THREE from "three";

/**
 * "Specimen" view for the disorder pages: one large red blood cell that morphs
 * between its healthy shape and the shape a disorder gives it, with smaller
 * cells drifting around it. Everything is procedural (no model files), so it
 * stays light and every shape is drawn from the same mesh.
 */

export type SpecimenMode = "scd" | "thal" | "pkd" | "hemo" | "aa" | "fa";

/** Biconcave red-cell profile (Evans–Fung), revolved around Y. */
function rbcProfile(N = 40) {
  const pts: THREE.Vector2[] = [];
  const h = (r: number) =>
    Math.sqrt(Math.max(0, 1 - r * r)) *
    (0.207 + 2.003 * r * r - 1.123 * r ** 4) *
    0.5;
  for (let i = 0; i <= N; i++) {
    const r = Math.sin((i / N) * (Math.PI / 2)) * 0.999;
    pts.push(new THREE.Vector2(Math.max(r, 0.001), h(r)));
  }
  for (let i = N; i >= 0; i--) {
    const r = Math.sin((i / N) * (Math.PI / 2)) * 0.999;
    pts.push(new THREE.Vector2(Math.max(r, 0.001), -h(r)));
  }
  return pts;
}

function rbcGeometry(segments = 96) {
  const g = new THREE.LatheGeometry(rbcProfile(), segments);
  g.computeVertexNormals();
  return g;
}

/** Same vertices, bent into a crescent with pointed tips. */
function sickleTarget(p: THREE.BufferAttribute) {
  const out = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i),
      z = p.getZ(i);
    const X = x * 1.45;
    const taper = 1 - Math.pow(Math.min(1, Math.abs(x)), 2.4) * 0.92;
    const Z = z * 0.32 * taper;
    const R = 1.05;
    const th = X / R;
    out[i * 3] = Math.sin(th) * (R - Z);
    out[i * 3 + 1] = (Math.sign(y) * 0.11 + y * 0.35) * taper;
    out[i * 3 + 2] = R - Math.cos(th) * (R - Z) - 0.45;
  }
  return out;
}

/** Smaller "target" cell with a raised centre (thalassemia). */
function targetTarget(p: THREE.BufferAttribute) {
  const out = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i),
      z = p.getZ(i);
    const r2 = x * x + z * z;
    const bump = 0.16 * Math.exp(-r2 * 14);
    out[i * 3] = x * 0.8;
    out[i * 3 + 1] = (y + Math.sign(y || 1) * bump) * 0.85;
    out[i * 3 + 2] = z * 0.8;
  }
  return out;
}

/** Crenated, spiky cell breaking down (pyruvate kinase deficiency). */
function spikyTarget(p: THREE.BufferAttribute) {
  const out = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i),
      z = p.getZ(i);
    const r = Math.hypot(x, z);
    const a = Math.atan2(z, x);
    const s =
      Math.pow(
        Math.max(
          0,
          Math.sin(a * 11) * Math.cos(r * Math.PI * 1.6 + (y > 0 ? 0 : 1)),
        ),
        3,
      ) * 0.22;
    const sphere = 0.55; // crenated cells round up
    out[i * 3] = x * (0.82 + s);
    out[i * 3 + 1] =
      (y * (1 - sphere) +
        Math.sign(y || 1) * Math.sqrt(Math.max(0, 1 - r * r)) * 0.42 * sphere) *
      (1 + s * 2.2);
    out[i * 3 + 2] = z * (0.82 + s);
  }
  return out;
}

type Bit = {
  pos: THREE.Vector3;
  home: THREE.Vector3;
  /** Spot in the tight cluster shown for the marrow and bleeding disorders. */
  near: THREE.Vector3;
  rot: THREE.Euler;
  spin: THREE.Vector3;
  scale: number;
  phase: number;
};

const PALE = new THREE.Color(0xf09a8f);
const RED = new THREE.Color(0xc0161f);

export class SpecimenStage {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(35, 1, 0.1, 50);
  private hero: THREE.Mesh;
  private heroMat: THREE.MeshPhysicalMaterial;
  private group = new THREE.Group();
  private reds: THREE.InstancedMesh;
  private platelets: THREE.InstancedMesh;
  private whites: THREE.InstancedMesh;
  private nuclei: THREE.InstancedMesh;
  private redBits: Bit[] = [];
  private plateBits: Bit[] = [];
  private whiteBits: Bit[] = [];
  private dummy = new THREE.Object3D();
  private clock = new THREE.Clock();
  private raf = 0;
  private running = false;
  private errors = 0;
  private ro: ResizeObserver;
  private drag = { on: false, x: 0, y: 0, vx: 0, vy: 0 };
  private spin = new THREE.Vector2(0.35, 0.6);
  /** 0 = healthy, 1 = affected. Eased towards `target`. */
  private k = 0;
  private target = 0;
  private morphIndex = 0;
  /** 0 = single cell model, 1 = cluster model (eased). */
  private c = 0;

  constructor(
    private canvas: HTMLCanvasElement,
    private mode: SpecimenMode,
    private reduced: boolean,
  ) {
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    this.renderer.setClearColor(0x000000, 0);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.camera.position.set(0, 0, 6.2);

    this.scene.add(new THREE.HemisphereLight(0xffd2c8, 0x200306, 1.4));
    const key = new THREE.DirectionalLight(0xfff3ee, 2.8);
    key.position.set(3, 5, 6);
    const rim = new THREE.DirectionalLight(0x5ad0ff, 2.2);
    rim.position.set(-5, -1, -3);
    const warm = new THREE.PointLight(0xff6a4a, 18, 12);
    warm.position.set(-2, 2, 3);
    this.scene.add(key, rim, warm);

    // Hero cell with morph targets.
    const g = rbcGeometry();
    const pos = g.attributes.position as THREE.BufferAttribute;
    const morphs = [sickleTarget(pos), targetTarget(pos), spikyTarget(pos)].map(
      (a) => {
        const attr = new THREE.Float32BufferAttribute(a, 3);
        return attr;
      },
    );
    g.morphAttributes.position = morphs;
    // Normals per morph so lighting follows the new shape.
    g.morphAttributes.normal = morphs.map((m) => {
      const tmp = new THREE.BufferGeometry();
      tmp.setAttribute("position", m);
      tmp.setIndex(g.index);
      tmp.computeVertexNormals();
      return tmp.attributes.normal as THREE.BufferAttribute;
    });
    this.heroMat = new THREE.MeshPhysicalMaterial({
      color: RED.clone(),
      roughness: 0.34,
      clearcoat: 0.7,
      clearcoatRoughness: 0.3,
      sheen: 0.8,
      sheenColor: new THREE.Color(0xff9d8c),
      emissive: 0x2a0204,
    });
    this.hero = new THREE.Mesh(g, this.heroMat);
    this.hero.scale.setScalar(1.4);
    this.hero.rotation.set(0, 0, 0.25);
    this.morphIndex =
      mode === "scd" ? 0 : mode === "thal" ? 1 : mode === "pkd" ? 2 : -1;
    this.group.add(this.hero);
    this.scene.add(this.group);

    // Surrounding cells.
    const redMat = this.heroMat.clone();
    this.reds = new THREE.InstancedMesh(rbcGeometry(36), redMat, 16);
    const pGeo = new THREE.SphereGeometry(1, 20, 14);
    pGeo.scale(1, 0.45, 0.8);
    this.platelets = new THREE.InstancedMesh(
      pGeo,
      new THREE.MeshPhysicalMaterial({
        color: 0xf2b46b,
        roughness: 0.5,
        sheen: 0.5,
        sheenColor: new THREE.Color(0xffe2b8),
        emissive: 0x2a1500,
      }),
      24,
    );
    // White blood cells: a smooth, softly ruffled translucent body with a
    // lobed purple nucleus inside, so they read as cells rather than plain orbs.
    const wGeo = new THREE.SphereGeometry(1, 72, 54);
    const wp = wGeo.attributes.position as THREE.BufferAttribute;
    const v = new THREE.Vector3();
    for (let i = 0; i < wp.count; i++) {
      v.fromBufferAttribute(wp, i);
      const ruffle =
        Math.sin(v.x * 5.1 + v.y * 2.3) * Math.sin(v.y * 4.7 - v.z * 1.9) * Math.sin(v.z * 5.3 + v.x * 1.7);
      v.multiplyScalar(1 + ruffle * 0.035);
      wp.setXYZ(i, v.x, v.y, v.z);
    }
    wGeo.computeVertexNormals();
    this.whites = new THREE.InstancedMesh(
      wGeo,
      new THREE.MeshPhysicalMaterial({
        color: 0xf1e9f6,
        roughness: 0.42,
        transmission: 0.7,
        thickness: 0.8,
        ior: 1.33,
        attenuationColor: new THREE.Color(0xd9c6ec),
        attenuationDistance: 2.5,
        sheen: 0.6,
        sheenRoughness: 0.5,
        sheenColor: new THREE.Color(0xe6d6ff),
        clearcoat: 0.3,
        clearcoatRoughness: 0.4,
      }),
      4,
    );
    const nGeo = new THREE.SphereGeometry(1, 48, 36);
    const np = nGeo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < np.count; i++) {
      v.fromBufferAttribute(np, i);
      const a = Math.atan2(v.z, v.x);
      const lobes = 1 + 0.32 * Math.cos(3 * a) * (1 - Math.abs(v.y));
      v.set(v.x * lobes * 0.66, v.y * 0.4, v.z * lobes * 0.66);
      np.setXYZ(i, v.x, v.y, v.z);
    }
    nGeo.computeVertexNormals();
    this.nuclei = new THREE.InstancedMesh(
      nGeo,
      new THREE.MeshStandardMaterial({ color: 0x6a4a9e, roughness: 0.55, emissive: 0x1c0f33 }),
      4,
    );
    // Everything turns together when dragged.
    this.group.add(this.reds, this.platelets, this.nuclei, this.whites);
    const inBall = (r: number) => {
      const v = new THREE.Vector3().randomDirection();
      return v.multiplyScalar(r * Math.cbrt(0.25 + Math.random() * 0.75));
    };
    const ring = (
      n: number,
      rMin: number,
      rMax: number,
      s: [number, number],
      nearR = 1,
    ) =>
      Array.from({ length: n }, (_, i) => {
        const a = (i / n) * Math.PI * 2 + Math.random() * 0.6;
        const r = rMin + Math.random() * (rMax - rMin);
        const home = new THREE.Vector3(
          Math.cos(a) * r,
          Math.sin(a) * r * 0.75,
          -1.5 - Math.random() * 3.5,
        );
        return {
          pos: home.clone(),
          home,
          near: inBall(nearR),
          rot: new THREE.Euler(
            Math.random() * 6,
            Math.random() * 6,
            Math.random() * 6,
          ),
          spin: new THREE.Vector3(
            (Math.random() - 0.5) * 0.8,
            (Math.random() - 0.5) * 0.8,
            (Math.random() - 0.5) * 0.4,
          ),
          scale: s[0] + Math.random() * (s[1] - s[0]),
          phase: Math.random() * 10,
        };
      });
    this.redBits = ring(this.reds.count, 2.4, 4.6, [0.3, 0.4], 1.05);
    this.plateBits = ring(this.platelets.count, 1.9, 4.2, [0.07, 0.11], 0.8);
    this.whiteBits = ring(this.whites.count, 2.6, 4.2, [0.34, 0.42], 0.75);
    // Start already in the cluster so nothing flies in from off screen.
    [...this.redBits, ...this.plateBits, ...this.whiteBits].forEach((b) =>
      b.pos.copy(b.near),
    );

    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(canvas);
    this.resize();
    canvas.addEventListener("pointerdown", this.onDown);
    addEventListener("pointermove", this.onMove, { passive: true });
    addEventListener("pointerup", this.onUp);
  }

  /** 0 = healthy, 1 = affected. */
  setState(v: number) {
    this.target = v;
    if (this.reduced) this.k = v;
  }

  /** The overview page cycles the hero through every disorder shape. */
  setMode(m: SpecimenMode) {
    this.mode = m;
    this.morphIndex = m === "scd" ? 0 : m === "thal" ? 1 : m === "pkd" ? 2 : -1;
  }

  private onDown = (e: PointerEvent) => {
    this.drag = { on: true, x: e.clientX, y: e.clientY, vx: 0, vy: 0 };
    this.canvas.setPointerCapture(e.pointerId);
  };
  private onMove = (e: PointerEvent) => {
    if (!this.drag.on) return;
    this.drag.vx = (e.clientX - this.drag.x) * 0.01;
    this.drag.vy = (e.clientY - this.drag.y) * 0.01;
    this.group.rotation.y += this.drag.vx;
    this.group.rotation.x += this.drag.vy;
    this.drag.x = e.clientX;
    this.drag.y = e.clientY;
  };
  private onUp = () => {
    this.drag.on = false;
  };

  private resize() {
    const w = this.canvas.clientWidth,
      h = this.canvas.clientHeight;
    if (!w || !h) return;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.position.z = w / h < 0.9 ? 7.4 : 6.4;
    this.camera.updateProjectionMatrix();
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.clock.getDelta();
    const loop = () => {
      if (!this.running) return;
      this.raf = requestAnimationFrame(loop);
      try {
        this.frame();
        this.errors = 0;
      } catch (e) {
        if (++this.errors > 5) {
          this.stop();
          console.error("specimen stopped", e);
        }
      }
    };
    this.raf = requestAnimationFrame(loop);
  }
  stop() {
    this.running = false;
    cancelAnimationFrame(this.raf);
  }

  private place(
    mesh: THREE.InstancedMesh,
    bits: Bit[],
    dt: number,
    t: number,
    visible: (i: number) => number,
    spread = 1,
  ) {
    const sp = this.reduced ? 0.2 : 1;
    bits.forEach((b, i) => {
      b.rot.x += b.spin.x * dt * sp;
      b.rot.y += b.spin.y * dt * sp;
      b.rot.z += b.spin.z * dt * sp;
      const goal = b.near.clone().multiplyScalar(spread);
      goal.x += Math.sin(t * 0.5 + b.phase) * 0.05 * spread;
      goal.y += Math.cos(t * 0.45 + b.phase) * 0.05 * spread;
      b.pos.lerp(goal, Math.min(1, dt * 1.8));
      this.dummy.position.copy(b.pos);
      this.dummy.rotation.copy(b.rot);
      this.dummy.scale.setScalar(Math.max(0.0001, b.scale * visible(i)));
      this.dummy.updateMatrix();
      mesh.setMatrixAt(i, this.dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  }

  private frame() {
    const dt = Math.min(this.clock.getDelta(), 0.05);
    const t = this.clock.elapsedTime;
    this.k +=
      (this.target - this.k) * Math.min(1, dt * (this.reduced ? 20 : 2.4));
    const k = this.k;
    const m = this.mode;

    // Hero morph and colour.
    // Each shape eases on its own, so switching disorder melts one into the next.
    const inf = this.hero.morphTargetInfluences!;
    const rate = Math.min(1, dt * (this.reduced ? 20 : 2.4));
    for (let j = 0; j < inf.length; j++)
      inf[j] += ((j === this.morphIndex ? this.target : 0) - inf[j]) * rate;
    this.heroMat.color.copy(RED).lerp(PALE, m === "thal" ? k * 0.75 : 0);

    // Single cell (SCD, thalassemia, PKD) or a cluster (bleeding and marrow).
    const cluster = m === "hemo" || m === "aa" || m === "fa";
    this.c +=
      ((cluster ? 1 : 0) - this.c) *
      Math.min(1, dt * (this.reduced ? 20 : 2.2));
    const c = this.c;
    this.hero.scale.setScalar(Math.max(0.0001, 1.4 * (1 - c)));
    this.hero.visible = c < 0.99;

    if (!this.drag.on) {
      const sp = this.reduced ? 0.15 : 1;
      this.group.rotation.y += this.spin.y * dt * sp * 0.8;
      this.group.rotation.x = THREE.MathUtils.lerp(
        this.group.rotation.x,
        0.5 + Math.sin(t * 0.3) * 0.18,
        dt,
      );
    }
    this.group.position.y = Math.sin(t * 0.8) * 0.06;

    const hemo = m === "hemo";
    const marrow = m === "aa" || m === "fa";
    // Marrow failure: most cells fade until a few are left.
    const keep = (i: number, n: number) =>
      !marrow ? 1 : i / n < 1 - k * 0.75 ? 1 : Math.max(0, 1 - k * 1.6);
    this.place(
      this.reds,
      this.redBits,
      dt,
      t,
      (i) => c * (hemo ? (i < 6 ? 1 : 0) : keep(i, this.redBits.length)),
    );
    // Bleeding disorders: a tight clot when healthy, loose platelets when not.
    this.place(
      this.platelets,
      this.plateBits,
      dt,
      t,
      (i) => c * (hemo ? 2.1 : keep(i, this.plateBits.length) * 1.4),
      hemo ? 1 + k * 1.6 : 1.15,
    );
    this.place(
      this.whites,
      this.whiteBits,
      dt,
      t,
      (i) => c * (hemo ? 0 : keep(i, this.whiteBits.length)),
    );
    // Each nucleus sits inside its white cell.
    (this.nuclei.instanceMatrix.array as Float32Array).set(this.whites.instanceMatrix.array as Float32Array);
    this.nuclei.instanceMatrix.needsUpdate = true;
    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    this.stop();
    this.ro.disconnect();
    this.canvas.removeEventListener("pointerdown", this.onDown);
    removeEventListener("pointermove", this.onMove);
    removeEventListener("pointerup", this.onUp);
    this.renderer.dispose();
  }
}
