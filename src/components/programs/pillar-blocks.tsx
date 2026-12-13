import { Checklist, TONE, type ToneName } from '@/components/page/blocks';
import { Button } from '@/components/ui/button';
import { ArrowUpRight } from '@/components/ui/icons';
import type { Block, PillarProgram } from '@/content/pages/program-pillars';
import { audienceLabel } from '@/content/pages/programs';

const AUD_DOT = { hcp: 'bg-teal', org: 'bg-coral', all: 'bg-navy' } as const;

export function AudienceBadge({ a }: { a: PillarProgram['audience'] }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-bold text-ink ring-1 ring-ink/10">
      <span aria-hidden="true" className={`size-2 rounded-full ${AUD_DOT[a]}`} />
      For {audienceLabel[a].toLowerCase()}
    </span>
  );
}

function ext(href: string) {
  return href.startsWith('http');
}

export function BlockView({ b, tone }: { b: Block; tone: ToneName }) {
  switch (b.type) {
    case 'text':
      return (
        <div className="space-y-4 text-ink-soft">
          {b.body.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
      );
    case 'lists':
      return (
        <div className={`grid grid-cols-1 gap-4 ${b.items.length > 2 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
          {b.items.map((l) => (
            <div key={l.title} className="rounded-2xl bg-mist p-5">
              <h4 className={`text-xs font-bold tracking-[0.14em] uppercase ${TONE[tone].text}`}>{l.title}</h4>
              <div className="mt-4 text-[0.95rem]">
                <Checklist items={l.items} tone={tone} />
              </div>
            </div>
          ))}
        </div>
      );
    case 'facts':
      return (
        <dl className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {b.items.map((f) => (
            <div key={f.label} className="rounded-2xl bg-ink p-5 text-white">
              <dt className="sr-only">{f.label}</dt>
              <dd>
                <span className="text-4xl font-bold [font-family:var(--font-display)]">{f.value}</span>
                {f.unit && <span className={`ml-2 text-sm font-bold ${tone === 'navy' ? 'text-teal' : 'text-coral'}`}>{f.unit}</span>}
                <span className="mt-2 block text-sm text-white/70">{f.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      );
    case 'quote':
      return (
        <figure className={`relative rounded-2xl bg-mist py-6 pr-6 pl-8`}>
          <span aria-hidden="true" className={`absolute top-6 bottom-6 left-0 w-1 rounded-full ${TONE[tone].solid}`} />
          <blockquote className="text-lg font-medium text-ink">“{b.text}”</blockquote>
          <figcaption className="mt-3 text-sm text-ink-soft">
            {b.href ? (
              <a href={b.href} target="_blank" rel="noopener noreferrer" className="underline decoration-ink/25 underline-offset-4 hover:text-ink">
                {b.cite}
              </a>
            ) : (
              b.cite
            )}
          </figcaption>
        </figure>
      );
    case 'steps':
      return (
        <div>
          <h4 className="text-xs font-bold tracking-[0.14em] text-ink-soft uppercase">{b.title}</h4>
          <ol className={`mt-4 grid grid-cols-1 gap-3 ${b.items.length > 3 ? 'md:grid-cols-4' : 'md:grid-cols-3'}`}>
            {b.items.map((s, i) => (
              <li key={s} className="rounded-2xl bg-white p-5 ring-1 ring-ink/8">
                <span className={`grid size-8 place-items-center rounded-full text-sm font-bold text-white ${TONE[tone].solid}`}>{i + 1}</span>
                <p className="mt-3 text-[0.95rem] text-ink">{s}</p>
              </li>
            ))}
          </ol>
        </div>
      );
    case 'people':
      return (
        <div>
          <h4 className="text-xs font-bold tracking-[0.14em] text-ink-soft uppercase">{b.title}</h4>
          <ul className="mt-4 flex flex-wrap gap-2">
            {b.items.map((p) => (
              <li key={p.name}>
                {p.href ? (
                  <a href={p.href} className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-sm font-semibold text-ink ring-1 ring-ink/10 transition hover:text-red hover:ring-red/30">
                    {p.name} <span aria-hidden="true">→</span>
                  </a>
                ) : (
                  <span className="block rounded-full bg-mist px-3.5 py-1.5 text-sm font-semibold text-ink">{p.name}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      );
    case 'docs':
      return (
        <div>
          <h4 className="text-xs font-bold tracking-[0.14em] text-ink-soft uppercase">{b.title}</h4>
          <ul className="mt-3 divide-y divide-ink/8 rounded-2xl bg-white ring-1 ring-ink/8">
            {b.items.map((d) => (
              <li key={d.label}>
                <a
                  href={d.href}
                  {...(ext(d.href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="group flex items-center gap-4 px-5 py-4 transition hover:bg-mist"
                >
                  {d.date && <span className="w-20 shrink-0 text-xs font-bold text-ink-soft">{d.date}</span>}
                  <span className="min-w-0 flex-1 font-semibold text-ink group-hover:text-red">{d.label}</span>
                  <ArrowUpRight className="size-4 shrink-0 text-ink-soft group-hover:text-red" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      );
    case 'notice':
      return (
        <p
          className={`flex items-start gap-3 rounded-2xl px-5 py-4 text-[0.95rem] font-semibold ${
            b.tone === 'closed' ? 'border-2 border-dashed border-coral/40 bg-[#fdeee9]/60 text-ink' : 'bg-teal-soft text-ink'
          }`}
        >
          <span aria-hidden="true" className={`mt-1.5 size-2 shrink-0 rounded-full ${b.tone === 'closed' ? 'bg-coral' : 'bg-teal'}`} />
          {b.text}
        </p>
      );
  }
}

export function ProgramSection({ p, index, tone }: { p: PillarProgram; index: number; tone: ToneName }) {
  return (
    <article id={p.id} aria-labelledby={`${p.id}-h`} className="scroll-mt-28 border-t border-ink/10 py-14 first:border-t-0 first:pt-0 md:py-16">
      <div className="flex flex-wrap items-center gap-3">
        <span className={`text-sm font-bold ${TONE[tone].text}`}>{String(index + 1).padStart(2, '0')}</span>
        <AudienceBadge a={p.audience} />
        {p.status && <span className="rounded-full bg-ink px-3 py-1 text-xs font-bold text-white">{p.status}</span>}
      </div>
      <h3 id={`${p.id}-h`} className="display-md mt-4">
        {p.name}
      </h3>
      <p className="lede mt-4 max-w-3xl text-ink-soft">{p.summary}</p>
      {p.blocks.length > 0 && (
        <div className="mt-8 space-y-6">
          {p.blocks.map((b, i) => (
            <BlockView key={i} b={b} tone={tone} />
          ))}
        </div>
      )}
      {p.links && p.links.length > 0 && (
        <div className="mt-8 flex flex-wrap gap-3">
          {p.links.map((l) => (
            <Button key={l.label} href={l.href} variant={l.primary ? 'primary' : 'ghost'}>
              {l.label}
            </Button>
          ))}
        </div>
      )}
    </article>
  );
}
