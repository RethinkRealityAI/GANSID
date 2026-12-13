import * as THREE from 'three';

/**
 * Inheritance diagram in 3D: each parent holds a pair of chromosomes (one
 * changed, one working); copies fly down to the four children one by one, so
 * the visitor watches each child receive one chromosome from each parent.
 *
 * The camera is orthographic in CSS pixels, so the models sit exactly in the
 * DOM "slots" of the glass cards laid over the canvas.
 */

export type Slot = { x: number; y: number; h: number };

const RED = new THREE.Color('#d7262e');
const SILVER = new THREE.Color('#aab6c9');

// Which parent chromosome (0 = changed, 1 = working) each child receives.
// Parent A holds [changed, working]; parent B holds [working, changed].
const FROM_A = [1, 0, 1, 0];
const FROM_B = [0, 0, 1, 1];

const STEP = 1.5; // seconds between children
const FLY = 1.1; // flight time
const HOLD = 3.2; // hold once all four have arrived
const OUT = 0.6; // fade-out before the loop restarts
const LOOP = STEP * 3 + FLY + HOLD + OUT;

function bandTexture() {
  const c = document.createElement('canvas');
  c.width = 4;
  c.height = 256;
  const g = c.getContext('2d')!;
  g.fillStyle = '#ffffff';
  g.fillRect(0, 0, 4, 256);
  // Karyotype-style bands, a little irregular so it reads as biology.
  const bands = [18, 34, 41, 60, 74, 96, 103, 150, 162, 181, 196, 214, 229, 238];
  bands.forEach((y, i) => {
    g.fillStyle = i % 3 === 0 ? 'rgba(0,0,0,0.30)' : 'rgba(0,0,0,0.16)';
    g.fillRect(0, y, 4, i % 2 ? 5 : 8);
  });
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

const ease = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
const pop = (k: number) => {
  const c = 1.70158 * 1.4;
  return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2);
};

export class GeneStage {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.OrthographicCamera(0, 1, 0, -1, -2000, 2000);
  private geo: THREE.BufferGeometry[] = [];
  private mats: { red: THREE.MeshPhysicalMaterial; silver: THREE.MeshPhysicalMaterial };
  private parents: THREE.Group[][] = []; // [parent][chromosome]
  private kids: THREE.Group[][] = []; // [child][0 from A, 1 from B]
  private flyers: THREE.Group[][] = [];
  private slots: { parents: Slot[]; kids: Slot[] } = { parents: [], kids: [] };
  private raf = 0;
  private running = false;
  private t0 = performance.now();
  private errors = 0;
  private arrived = -1;
  onArrive?: (child: number) => void;
  onReset?: () => void;

  constructor(
    private canvas: HTMLCanvasElement,
    private reduced: boolean,
  ) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;

    this.scene.add(new THREE.HemisphereLight('#ffffff', '#e8d6da', 1.6));
    const key = new THREE.DirectionalLight('#ffffff', 2.2);
    key.position.set(-0.6, 1, 1.2);
    this.scene.add(key);
    const rim = new THREE.DirectionalLight('#ffd9d4', 1.1);
    rim.position.set(1, -0.4, 0.6);
    this.scene.add(rim);

    const tex = bandTexture();
    const base = { map: tex, roughness: 0.32, clearcoat: 0.9, clearcoatRoughness: 0.25, sheen: 0.4 };
    this.mats = {
      red: new THREE.MeshPhysicalMaterial({ ...base, color: RED, emissive: RED, emissiveIntensity: 0 }),
      silver: new THREE.MeshPhysicalMaterial({ ...base, color: SILVER, emissive: SILVER, emissiveIntensity: 0 }),
    };

    // One chromatid: a capsule; a chromosome is two of them crossed at the
    // centromere, which sits a little above the middle like a real one.
    const chromatid = new THREE.CapsuleGeometry(0.2, 1.55, 8, 20);
    this.geo.push(chromatid);

    const make = (changed: boolean) => {
      const g = new THREE.Group();
      const mat = changed ? this.mats.red : this.mats.silver;
      for (const s of [-1, 1]) {
        const m = new THREE.Mesh(chromatid, mat);
        m.rotation.z = s * 0.3;
        m.position.set(0, -0.08, 0);
        g.add(m);
      }
      const inner = new THREE.Group();
      inner.add(g);
      return inner;
    };

    this.parents = [
      [make(true), make(false)],
      [make(false), make(true)],
    ];
    this.kids = FROM_A.map((a, k) => [make(a === 0), make(FROM_B[k] === 1)]);
    this.flyers = FROM_A.map((a, k) => [make(a === 0), make(FROM_B[k] === 1)]);
    [...this.parents.flat(), ...this.kids.flat(), ...this.flyers.flat()].forEach((o) => this.scene.add(o));
    this.flyers.flat().forEach((o) => (o.visible = false));
  }

  /** Slot centres and heights in CSS pixels, relative to the canvas. */
  layout(w: number, h: number, parents: Slot[], kids: Slot[]) {
    this.renderer.setSize(w, h, false);
    this.camera.left = 0;
    this.camera.right = w;
    this.camera.top = 0;
    this.camera.bottom = -h;
    this.camera.updateProjectionMatrix();
    this.slots = { parents, kids };
    if (!this.running) this.frame(performance.now());
  }

  private place(o: THREE.Object3D, s: Slot, side: number, scale: number) {
    const u = (s.h / 2.1) * 0.86; // model is ~2.1 units tall
    o.position.set(s.x + side * u * 0.55, -s.y, 0);
    o.scale.setScalar(u * scale);
  }

  start() {
    if (this.running) return;
    this.running = true;
    const loop = (now: number) => {
      if (!this.running) return;
      this.raf = requestAnimationFrame(loop);
      try {
        this.frame(now);
      } catch (e) {
        if (++this.errors > 5) {
          this.stop();
          throw e;
        }
      }
    };
    this.raf = requestAnimationFrame(loop);
  }

  stop() {
    this.running = false;
    cancelAnimationFrame(this.raf);
  }

  private frame(now: number) {
    const { parents, kids } = this.slots;
    if (parents.length < 2 || kids.length < 4) return;
    const time = (now - this.t0) / 1000;
    const t = this.reduced ? STEP * 3 + FLY + 0.5 : time % LOOP;
    const spin = this.reduced ? 0.5 : time;

    // Parents: gentle idle turn; the chromosome being copied glows.
    let glowA = -1;
    let glowB = -1;
    parents.forEach((s, p) => {
      this.parents[p].forEach((o, c) => {
        this.place(o, s, c === 0 ? -1 : 1, 1);
        o.rotation.y = Math.sin(spin * 0.8 + p * 1.3 + c) * 0.6;
        o.position.y += Math.sin(spin * 1.4 + c * 2 + p) * s.h * 0.015;
      });
    });

    let latest = -1;
    kids.forEach((s, k) => {
      const start = k * STEP;
      const local = t - start;
      const fade = t > LOOP - OUT ? 1 - (t - (LOOP - OUT)) / OUT : 1;
      for (let j = 0; j < 2; j++) {
        const kid = this.kids[k][j];
        const fly = this.flyers[k][j];
        const fromParent = j === 0 ? 0 : 1;
        const fromIndex = j === 0 ? FROM_A[k] : FROM_B[k];
        const src = this.parents[fromParent][fromIndex];
        if (local <= 0) {
          kid.visible = false;
          fly.visible = false;
        } else if (local < FLY) {
          // In flight along a soft arc from the parent to the child's slot.
          kid.visible = false;
          fly.visible = true;
          const e = ease(local / FLY);
          this.place(kid, s, j === 0 ? -1 : 1, 1);
          const a = src.position;
          const b = kid.position;
          const cx = (a.x + b.x) / 2;
          const cy = Math.max(a.y, b.y) + s.h * 0.35;
          fly.position.set(
            (1 - e) * (1 - e) * a.x + 2 * (1 - e) * e * cx + e * e * b.x,
            (1 - e) * (1 - e) * a.y + 2 * (1 - e) * e * cy + e * e * b.y,
            40,
          );
          const sa = src.scale.x;
          const sb = (s.h / 2.1) * 0.86;
          fly.scale.setScalar(sa + (sb - sa) * e);
          fly.rotation.set(0, e * Math.PI * 2, (j ? -1 : 1) * Math.sin(e * Math.PI) * 0.5);
          if (j === 0) glowA = fromIndex;
          else glowB = fromIndex;
        } else {
          fly.visible = false;
          kid.visible = true;
          const k2 = Math.min(1, (local - FLY) / 0.45);
          this.place(kid, s, j === 0 ? -1 : 1, (this.reduced ? 1 : pop(k2)) * Math.max(0, fade));
          kid.rotation.y = Math.sin(spin * 0.8 + k + j * 2) * 0.5;
          if (j === 0) latest = k;
        }
      }
    });

    this.parents[0].forEach((o, c) => this.glow(o, c === glowA));
    this.parents[1].forEach((o, c) => this.glow(o, c === glowB));

    if (latest !== this.arrived) {
      if (latest > this.arrived && latest >= 0) this.onArrive?.(latest);
      if (latest === -1 && this.arrived !== -1) this.onReset?.();
      this.arrived = latest;
    }
    this.renderer.render(this.scene, this.camera);
  }

  private glow(o: THREE.Object3D, on: boolean) {
    const target = on ? 1.12 : 1;
    const inner = o.children[0];
    inner.scale.setScalar(inner.scale.x + (target - inner.scale.x) * 0.15);
  }

  dispose() {
    this.stop();
    this.geo.forEach((g) => g.dispose());
    Object.values(this.mats).forEach((m) => {
      m.map?.dispose();
      m.dispose();
    });
    this.renderer.dispose();
  }
}
