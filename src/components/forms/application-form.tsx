'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ButtonChip, buttonClass } from '@/components/ui/button';
import type { ApplicationForm as FormDef, FormField, SocialLink } from '@/lib/cms/types';

/**
 * Renders a portal form from its field list: a job application, a membership
 * application, a sign-up or a story submission.
 *
 * Submits to the portal's public API, POST {NEXT_PUBLIC_FORMS_API}/api/forms/:slug/submit
 * (multipart: answers as JSON plus files), which re-validates server-side,
 * stores the submission against the job and returns a reference. Until that
 * URL is set, the form runs in preview mode: everything works except the
 * send, and the success screen says nothing was sent.
 */
const API = process.env.NEXT_PUBLIC_FORMS_API;

// ISO 3166-1 alpha-2, rendered as names in the visitor's language.
const COUNTRY_CODES =
  'AF AX AL DZ AS AD AO AI AG AR AM AW AU AT AZ BS BH BD BB BY BE BZ BJ BM BT BO BQ BA BW BR IO VG BN BG BF BI CV KH CM CA KY CF TD CL CN CX CC CO KM CG CD CK CR CI HR CU CW CY CZ DK DJ DM DO EC EG SV GQ ER EE SZ ET FK FO FJ FI FR GF PF GA GM GE DE GH GI GR GL GD GP GU GT GG GN GW GY HT HN HK HU IS IN ID IR IQ IE IM IL IT JM JP JE JO KZ KE KI XK KW KG LA LV LB LS LR LY LI LT LU MO MG MW MY MV ML MT MH MQ MR MU YT MX FM MD MC MN ME MS MA MZ MM NA NR NP NL NC NZ NI NE NG NU NF KP MK MP NO OM PK PW PS PA PG PY PE PH PN PL PT PR QA RE RO RU RW BL SH KN LC MF PM VC WS SM ST SA SN RS SC SL SG SX SK SI SB SO ZA KR SS ES LK SD SR SJ SE CH SY TW TJ TZ TH TL TG TK TO TT TN TR TM TC TV UG UA AE GB US UM VI UY UZ VU VA VE VN WF EH YE ZM ZW'.split(' ');

type Answers = Record<string, string | string[] | boolean | SocialLink[]>;

const isLinks = (v: unknown): v is SocialLink[] => Array.isArray(v) && v.every((e) => typeof e === 'object' && e !== null);
/** Drop rows nobody filled in, so the saved answer only lists real channels. */
const cleanLinks = (v: SocialLink[]) => v.filter((e) => e.handle.trim()).map((e) => ({ channel: e.channel.trim(), handle: e.handle.trim(), ...(e.extra ? { extra: true } : {}) }));
type Files = Record<string, File | null>;

const fieldInput = 'h-12 w-full rounded-2xl bg-white px-4 text-base ring-1 ring-ink/12 transition-shadow outline-none placeholder:text-ink-soft/60 focus:ring-2 focus:ring-ink';
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const URL_RE = /^https?:\/\/\S+\.\S+/i;

function validate(f: FormField, v: Answers[string] | undefined, file: File | null | undefined): string | null {
  const empty = v === undefined || v === '' || v === false || (Array.isArray(v) && v.length === 0);
  if (f.type === 'file') {
    if (!file) return f.required ? 'Add your file.' : null;
    const okType = !f.accept || f.accept.split(',').some((ext) => file.name.toLowerCase().endsWith(ext.trim()));
    if (!okType) return `Use one of these file types: ${f.accept?.replaceAll(',', ', ')}.`;
    if (f.maxSizeMb && file.size > f.maxSizeMb * 1024 * 1024) return `Keep it under ${f.maxSizeMb} MB.`;
    return null;
  }
  if (f.type === 'social-links') {
    const rows = isLinks(v) ? v : [];
    if (f.required && !rows.some((e) => e.handle.trim())) return 'Add at least one channel.';
    if (rows.some((e) => e.extra && e.handle.trim() && !e.channel.trim())) return 'Name the channel for each one you added.';
    return null;
  }
  if (f.required && empty) return f.type === 'consent' ? 'Please tick this to continue.' : 'Please answer this question.';
  if (!empty && f.type === 'email' && !EMAIL.test(String(v))) return 'Check the email address. It should look like name@example.org.';
  if (!empty && f.type === 'url' && !URL_RE.test(String(v))) return 'Add the full link, starting with https://';
  if (!empty && f.type === 'number') {
    const n = Number(v);
    if (Number.isNaN(n)) return 'Use numbers only.';
    if (f.min !== undefined && n < f.min) return `Use ${f.min} or more.`;
    if (f.max !== undefined && n > f.max) return `Use ${f.max.toLocaleString('en')} or less.`;
  }
  return null;
}

const bytes = (n: number) => (n > 1024 * 1024 ? `${(n / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`);

function Choice({ on, children, onClick, kind }: { on: boolean; children: ReactNode; onClick: () => void; kind: 'radio' | 'checkbox' }) {
  return (
    <button
      type="button"
      role={kind}
      aria-checked={on}
      onClick={onClick}
      className={`flex min-h-12 items-center gap-3 rounded-2xl px-4 py-2.5 text-left font-semibold transition-[background-color,box-shadow,color] duration-200 ${
        on ? 'bg-ink text-white shadow-[0_10px_24px_-14px_rgb(27_20_22/0.7)]' : 'bg-white text-ink ring-1 ring-ink/12 hover:ring-ink/30'
      }`}
    >
      <span
        aria-hidden="true"
        className={`grid size-5 shrink-0 place-items-center ${kind === 'radio' ? 'rounded-full' : 'rounded-md'} ${on ? 'bg-white text-ink' : 'ring-1 ring-ink/25'}`}
      >
        {on && (
          <svg viewBox="0 0 12 12" className="size-3" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
            <path d="m2.5 6.2 2.3 2.3 4.7-5" />
          </svg>
        )}
      </span>
      {children}
    </button>
  );
}

export function ApplicationForm({ form, title, fallbackEmail }: { form: FormDef; title: string; fallbackEmail: string }) {
  const store = `gansid-form-${form.slug}`;
  const [answers, setAnswers] = useState<Answers>({});
  const [files, setFiles] = useState<Files>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [tried, setTried] = useState(false);
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const [reference, setReference] = useState<string | null>(null);
  const [drag, setDrag] = useState<string | null>(null);
  const started = useRef(Date.now());
  const root = useRef<HTMLFormElement>(null);

  // Built after load: country names come from the browser's own language data, which differs from the server's.
  const [countries, setCountries] = useState<string[]>([]);
  useEffect(() => {
    try {
      const dn = new Intl.DisplayNames([navigator.language, 'en'], { type: 'region' });
      setCountries(COUNTRY_CODES.map((c) => dn.of(c) ?? c).sort((a, b) => a.localeCompare(b)));
    } catch {
      setCountries(COUNTRY_CODES);
    }
  }, []);

  // Answers are kept on this device, so a reload or a closed tab never loses them.
  useEffect(() => {
    try {
      const saved = localStorage.getItem(store);
      if (saved) setAnswers(JSON.parse(saved));
    } catch {
      /* storage blocked */
    }
  }, [store]);
  useEffect(() => {
    if (state === 'done') return;
    try {
      if (Object.keys(answers).length) localStorage.setItem(store, JSON.stringify(answers));
    } catch {
      /* storage blocked */
    }
  }, [answers, store, state]);

  const shown = (f: FormField) => {
    if (!f.showIf) return true;
    const a = answers[f.showIf.key];
    return Array.isArray(a) ? (a as unknown[]).includes(f.showIf.equals) : a === f.showIf.equals;
  };
  const inputs = form.fields.filter((f) => f.type !== 'section' && f.type !== 'note' && shown(f));
  const required = inputs.filter((f) => f.required);
  const errorOf = (f: FormField) => validate(f, answers[f.key], files[f.key]);
  const doneCount = required.filter((f) => !errorOf(f)).length;
  const showError = (f: FormField) => (touched[f.key] || tried) && errorOf(f);

  const setA = (k: string, v: Answers[string]) => setAnswers((a) => ({ ...a, [k]: v }));
  const touch = (k: string) => setTouched((t) => ({ ...t, [k]: true }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTried(true);
    const firstBad = inputs.find((f) => errorOf(f));
    if (firstBad) {
      root.current?.querySelector<HTMLElement>(`[data-field="${firstBad.key}"] input, [data-field="${firstBad.key}"] textarea, [data-field="${firstBad.key}"] select, [data-field="${firstBad.key}"] button`)?.focus();
      return;
    }
    setState('sending');
    if (!API) {
      await new Promise((r) => setTimeout(r, 700));
      setState('done');
      return;
    }
    try {
      const body = new FormData();
      body.set('answers', JSON.stringify(Object.fromEntries(Object.entries(answers).map(([k, a]) => [k, isLinks(a) && a.length ? cleanLinks(a) : a]))));
      body.set('startedAt', String(started.current));
      body.set('source', window.location.pathname);
      body.set('company_website', (root.current?.querySelector<HTMLInputElement>('[name="company_website"]')?.value ?? '').trim());
      for (const [k, file] of Object.entries(files)) if (file) body.set(`file:${k}`, file);
      const res = await fetch(`${API}/api/forms/${form.slug}/submit`, { method: 'POST', body });
      if (!res.ok) throw new Error(String(res.status));
      const data = (await res.json().catch(() => ({}))) as { reference?: string };
      setReference(data.reference ?? null);
      setState('done');
      localStorage.removeItem(store);
    } catch {
      setState('error');
    }
  };

  if (state === 'done') {
    return (
      <div className="pick-in rounded-[2rem] bg-white p-8 text-center ring-1 ring-ink/8 md:p-14" role="status">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-teal text-white">
          <svg viewBox="0 0 24 24" className="size-8" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m5 12.5 4.5 4.5L19 7.5" />
          </svg>
        </span>
        <h3 className="heading-xl mt-6">{form.doneTitle ?? (API ? 'Application sent' : 'Your application is ready')}</h3>
        <p className="mx-auto mt-3 max-w-md text-ink-soft">{form.confirmation}</p>
        {reference && <p className="mt-4 text-sm font-bold">Your reference: {reference}</p>}
        {!API && (
          <p className="mx-auto mt-6 max-w-md rounded-2xl bg-blush px-4 py-3 text-sm text-crimson">
            Preview only: nothing was sent. Online forms switch on when the portal is connected.
          </p>
        )}
        <a href={form.doneLink?.href ?? '/get-involved/jobs'} className="mt-8 inline-flex items-center gap-2 font-bold text-red hover:text-ink">
          {form.doneLink?.label ?? 'See all open roles'} <span aria-hidden="true">→</span>
        </a>
      </div>
    );
  }

  // Group fields under their section headings.
  const groups: { title?: string; fields: FormField[] }[] = [];
  for (const f of form.fields) {
    if (f.type === 'section') groups.push({ title: f.label, fields: [] });
    else (groups.at(-1) ?? groups[groups.push({ fields: [] }) - 1]).fields.push(f);
  }

  return (
    <form ref={root} onSubmit={submit} noValidate className="rounded-[2rem] bg-white ring-1 ring-ink/8">
      {/* Progress */}
      <div className="sticky top-[calc(var(--header-h)+0.5rem)] z-10 rounded-t-[2rem] border-b border-ink/8 bg-white/90 px-6 py-4 backdrop-blur-xl md:px-10">
        <div className="flex items-center justify-between gap-4 text-sm">
          <p className="font-bold">
            {form.action ?? 'Apply'}: {title}
          </p>
          <p className="text-ink-soft tabular-nums" aria-live="polite">
            {doneCount} of {required.length} required answered
          </p>
        </div>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-ink/8" aria-hidden="true">
          <div className="h-full rounded-full bg-red transition-[width] duration-500 ease-[var(--ease-out-expo)]" style={{ width: `${(doneCount / Math.max(1, required.length)) * 100}%` }} />
        </div>
      </div>

      <div className="space-y-10 p-6 md:p-10">
        {/* Honeypot: people never see it; bots fill it in. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label>
            Company website <input name="company_website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>

        {groups.map((g, gi) => (
          <fieldset key={gi} className="min-w-0">
            {g.title && (
              <legend className="mb-5 flex items-center gap-3">
                <span className="grid size-8 place-items-center rounded-full bg-ink text-sm font-bold text-white tabular-nums">{gi + 1}</span>
                <span className="heading-lg">{g.title}</span>
              </legend>
            )}
            <div className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2">
              {g.fields.filter(shown).map((f) => {
                if (f.type === 'note')
                  return (
                    <p key={f.key} className="rounded-2xl bg-mist px-4 py-3 text-sm text-ink-soft sm:col-span-2">
                      {f.label}
                    </p>
                  );
                const err = showError(f);
                const id = `f-${f.key}`;
                const describedBy = [f.help ? `${id}-help` : '', err ? `${id}-err` : ''].filter(Boolean).join(' ') || undefined;
                const v = answers[f.key];
                const label = (
                  <span className="mb-2 block font-semibold">
                    {f.label}
                    {!f.required && f.type !== 'consent' && <span className="ml-1.5 text-sm font-normal text-ink-soft">optional</span>}
                  </span>
                );
                let control: ReactNode;
                switch (f.type) {
                  case 'short-text':
                  case 'email':
                  case 'phone':
                  case 'url':
                  case 'date':
                  case 'number':
                    control = (
                      <label htmlFor={id} className="block">
                        {label}
                        <input
                          id={id}
                          type={f.type === 'phone' ? 'tel' : f.type === 'short-text' ? 'text' : f.type}
                          inputMode={f.type === 'number' ? 'numeric' : undefined}
                          min={f.min}
                          max={f.max}
                          autoComplete={f.key === 'full_name' ? 'name' : f.type === 'email' ? 'email' : f.type === 'phone' ? 'tel' : f.type === 'url' ? 'url' : undefined}
                          value={String(v ?? '')}
                          placeholder={f.placeholder}
                          onChange={(e) => setA(f.key, e.target.value)}
                          onBlur={() => touch(f.key)}
                          aria-invalid={Boolean(err)}
                          aria-describedby={describedBy}
                          className={`${fieldInput} ${err ? 'ring-2 ring-red' : ''}`}
                        />
                      </label>
                    );
                    break;
                  case 'long-text':
                    control = (
                      <label htmlFor={id} className="block">
                        {label}
                        <textarea
                          id={id}
                          rows={5}
                          value={String(v ?? '')}
                          onChange={(e) => setA(f.key, e.target.value)}
                          onBlur={() => touch(f.key)}
                          aria-invalid={Boolean(err)}
                          aria-describedby={describedBy}
                          className={`${fieldInput} h-auto resize-y py-3 leading-relaxed ${err ? 'ring-2 ring-red' : ''}`}
                        />
                      </label>
                    );
                    break;
                  case 'country':
                  case 'select':
                    control = (
                      <label htmlFor={id} className="block">
                        {label}
                        <span className="relative block">
                          <select
                            id={id}
                            value={String(v ?? '')}
                            autoComplete={f.type === 'country' ? 'country-name' : undefined}
                            onChange={(e) => setA(f.key, e.target.value)}
                            onBlur={() => touch(f.key)}
                            aria-invalid={Boolean(err)}
                            aria-describedby={describedBy}
                            className={`${fieldInput} appearance-none pr-10 ${v ? '' : 'text-ink-soft'} ${err ? 'ring-2 ring-red' : ''}`}
                          >
                            <option value="">Choose…</option>
                            {(f.type === 'country' ? countries : (f.options ?? [])).map((o) => (
                              <option key={o}>{o}</option>
                            ))}
                          </select>
                          <svg viewBox="0 0 12 12" className="pointer-events-none absolute top-1/2 right-4 size-3 -translate-y-1/2 text-ink-soft" aria-hidden="true">
                            <path d="m3 4.5 3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                          </svg>
                        </span>
                      </label>
                    );
                    break;
                  case 'radio':
                  case 'yes-no':
                  case 'checkboxes': {
                    const opts = f.type === 'yes-no' ? ['Yes', 'No'] : (f.options ?? []);
                    const multi = f.type === 'checkboxes';
                    const list = multi ? ((v as string[]) ?? []) : [];
                    control = (
                      <div role={multi ? 'group' : 'radiogroup'} aria-labelledby={`${id}-l`} aria-describedby={describedBy}>
                        <span id={`${id}-l`}>{label}</span>
                        <div
                          className={`grid gap-2 ${
                            opts.some((o) => o.length > 26)
                              ? 'grid-cols-1 sm:grid-cols-2'
                              : opts.length === 2
                                ? 'grid-cols-2 sm:max-w-sm'
                                : 'grid-cols-2 sm:grid-cols-4'
                          }`}
                        >
                          {opts.map((o) => (
                            <Choice
                              key={o}
                              kind={multi ? 'checkbox' : 'radio'}
                              on={multi ? list.includes(o) : v === o}
                              onClick={() => {
                                setA(f.key, multi ? (list.includes(o) ? list.filter((x) => x !== o) : [...list, o]) : o);
                                touch(f.key);
                              }}
                            >
                              {o}
                            </Choice>
                          ))}
                        </div>
                      </div>
                    );
                    break;
                  }
                  case 'file': {
                    const file = files[f.key];
                    control = (
                      <div>
                        {label}
                        {file ? (
                          <div className="flex items-center gap-4 rounded-2xl bg-mist px-4 py-3 ring-1 ring-ink/8">
                            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white text-xs font-bold text-ink-soft uppercase ring-1 ring-ink/8">
                              {file.name.split('.').pop()}
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block truncate font-semibold">{file.name}</span>
                              <span className="text-sm text-ink-soft">{bytes(file.size)}</span>
                            </span>
                            <button type="button" onClick={() => setFiles((x) => ({ ...x, [f.key]: null }))} className="text-sm font-bold text-red hover:text-ink">
                              Remove
                            </button>
                          </div>
                        ) : (
                          <label
                            htmlFor={id}
                            onDragOver={(e) => {
                              e.preventDefault();
                              setDrag(f.key);
                            }}
                            onDragLeave={() => setDrag(null)}
                            onDrop={(e) => {
                              e.preventDefault();
                              setDrag(null);
                              const dropped = e.dataTransfer.files[0];
                              if (dropped) setFiles((x) => ({ ...x, [f.key]: dropped }));
                              touch(f.key);
                            }}
                            className={`flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed px-6 py-8 text-center transition-colors ${
                              drag === f.key ? 'border-red bg-blush' : err ? 'border-red/60 bg-white' : 'border-ink/15 bg-white hover:border-ink/35'
                            }`}
                          >
                            <svg viewBox="0 0 24 24" className="size-7 text-ink-soft" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M12 15.5V4.5M7.5 9 12 4.5 16.5 9M4.5 15v3.5h15V15" />
                            </svg>
                            <span className="font-semibold">
                              <span className="pointer-coarse:hidden">Drop your file here, or </span>
                              <span className="text-red underline underline-offset-4">
                                <span className="pointer-coarse:hidden">choose one</span>
                                <span className="hidden pointer-coarse:inline">Choose a file</span>
                              </span>
                            </span>
                            <span className="text-sm text-ink-soft">
                              {f.accept?.replaceAll(',', ', ').replaceAll('.', '').toUpperCase()}
                              {f.maxSizeMb ? `, up to ${f.maxSizeMb} MB` : ''}
                            </span>
                            <input
                              id={id}
                              type="file"
                              accept={f.accept}
                              className="sr-only"
                              aria-invalid={Boolean(err)}
                              aria-describedby={describedBy}
                              onChange={(e) => {
                                setFiles((x) => ({ ...x, [f.key]: e.target.files?.[0] ?? null }));
                                touch(f.key);
                              }}
                            />
                          </label>
                        )}
                      </div>
                    );
                    break;
                  }
                  case 'social-links': {
                    const rows = isLinks(v) ? v : [];
                    const presets = f.options ?? [];
                    const extras = rows.filter((e) => e.extra);
                    const handleOf = (c: string) => rows.find((e) => !e.extra && e.channel === c)?.handle ?? '';
                    const write = (pre: Record<string, string>, ex: SocialLink[]) =>
                      setA(f.key, [...presets.filter((c) => pre[c]).map((c) => ({ channel: c, handle: pre[c] })), ...ex]);
                    const current = () => Object.fromEntries(presets.map((c) => [c, handleOf(c)]));
                    const row = 'grid grid-cols-[6.5rem_minmax(0,1fr)] items-center gap-2 sm:grid-cols-[8rem_minmax(0,1fr)]';
                    control = (
                      <fieldset aria-describedby={describedBy}>
                        <legend className="contents">{label}</legend>
                        <div className="space-y-2">
                          {presets.map((c) => (
                            <div key={c} className={row}>
                              <label htmlFor={`${id}-${c}`} className="truncate text-[0.95rem] font-semibold text-ink-soft">
                                {c}
                              </label>
                              <input
                                id={`${id}-${c}`}
                                type="text"
                                value={handleOf(c)}
                                placeholder="@handle or link"
                                autoCapitalize="none"
                                spellCheck={false}
                                onChange={(e) => write({ ...current(), [c]: e.target.value }, extras)}
                                onBlur={() => touch(f.key)}
                                className={fieldInput}
                              />
                            </div>
                          ))}
                          {extras.map((x, i) => {
                            const update = (patch: Partial<SocialLink>) => write(current(), extras.map((e, j) => (j === i ? { ...e, ...patch } : e)));
                            const missingName = Boolean(err) && x.handle.trim() !== '' && !x.channel.trim();
                            return (
                              <div key={i} className="grid grid-cols-[6.5rem_minmax(0,1fr)_auto] items-center gap-2 sm:grid-cols-[8rem_minmax(0,1fr)_auto]">
                                <input
                                  id={`${id}-x${i}`}
                                  type="text"
                                  value={x.channel}
                                  placeholder="Channel"
                                  aria-label={`Other channel ${i + 1}: name`}
                                  aria-invalid={missingName}
                                  onChange={(e) => update({ channel: e.target.value })}
                                  onBlur={() => touch(f.key)}
                                  className={`${fieldInput} px-3 ${missingName ? 'ring-2 ring-red' : ''}`}
                                />
                                <input
                                  type="text"
                                  value={x.handle}
                                  placeholder="@handle or link"
                                  aria-label={`Other channel ${i + 1}: handle or link`}
                                  autoCapitalize="none"
                                  spellCheck={false}
                                  onChange={(e) => update({ handle: e.target.value })}
                                  onBlur={() => touch(f.key)}
                                  className={fieldInput}
                                />
                                <button
                                  type="button"
                                  onClick={() => write(current(), extras.filter((_, j) => j !== i))}
                                  aria-label={`Remove ${x.channel.trim() || `other channel ${i + 1}`}`}
                                  className="grid size-11 place-items-center rounded-full text-ink-soft ring-1 ring-ink/12 transition-colors hover:bg-ink hover:text-white"
                                >
                                  <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                                    <path d="M6 6l12 12M18 6 6 18" />
                                  </svg>
                                </button>
                              </div>
                            );
                          })}
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            write(current(), [...extras, { channel: '', handle: '', extra: true }]);
                            const n = extras.length;
                            requestAnimationFrame(() => document.getElementById(`${id}-x${n}`)?.focus());
                          }}
                          className="mt-3 inline-flex h-11 items-center gap-2 rounded-full px-4 text-[0.95rem] font-bold text-ink ring-1 ring-ink/15 transition-colors hover:bg-ink hover:text-white"
                        >
                          <span aria-hidden="true" className="text-lg leading-none">+</span> Add another channel
                        </button>
                      </fieldset>
                    );
                    break;
                  }
                  case 'consent':
                    control = (
                      <label htmlFor={id} className="flex cursor-pointer items-start gap-3 rounded-2xl bg-mist px-4 py-4">
                        <input
                          id={id}
                          type="checkbox"
                          checked={Boolean(v)}
                          onChange={(e) => {
                            setA(f.key, e.target.checked);
                            touch(f.key);
                          }}
                          aria-invalid={Boolean(err)}
                          aria-describedby={describedBy}
                          className="mt-0.5 size-5 shrink-0 accent-[var(--color-ink)]"
                        />
                        <span className="text-[0.95rem]">{f.label}</span>
                      </label>
                    );
                    break;
                }
                const wide = f.width !== 'half';
                return (
                  <div key={f.key} data-field={f.key} className={wide ? 'sm:col-span-2' : ''}>
                    {control}
                    {f.help && (
                      <p id={`${id}-help`} className="mt-1.5 text-sm text-ink-soft">
                        {f.help}
                      </p>
                    )}
                    {err && (
                      <p id={`${id}-err`} className="mt-1.5 text-sm font-semibold text-red">
                        {err}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </fieldset>
        ))}

        {state === 'error' && (
          <p role="alert" className="rounded-2xl bg-blush px-4 py-3 text-sm text-crimson">
            We couldn’t send this just now. Your answers are still here, so please try again in a moment, or email {fallbackEmail}.
          </p>
        )}
        {tried && inputs.some((f) => errorOf(f)) && (
          <p role="alert" className="text-sm font-semibold text-red">
            A few answers need another look. They are marked in red above.
          </p>
        )}

        <div className="flex flex-col gap-4 border-t border-ink/8 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-ink-soft">Your answers are saved on this device until you send them.</p>
          <button type="submit" disabled={state === 'sending'} className={`${buttonClass('primary', 'lg')} disabled:opacity-60`}>
            <span>{state === 'sending' ? 'Sending…' : (form.submitLabel ?? 'Send application')}</span>
            <ButtonChip size="lg" />
          </button>
        </div>
      </div>
    </form>
  );
}
