import type { ReactNode } from 'react';
import {
  BadgeCheck, BookOpen, Building2, CalendarDays, CircleDollarSign, Clock, Dna, Droplets, Eye, FlaskConical, Globe,
  GraduationCap, HandHeart, Handshake, HeartHandshake, Layers, Mail, MapPin, Megaphone, MessageCircle, Microscope,
  Newspaper, PenLine, Ribbon, Scale, Sparkles, Stethoscope, UserRound, Users, Video, Vote, type LucideIcon,
} from 'lucide-react';
import { SplitText } from '../motion/split-text';
import { LogoMark } from '../ui/logo-mark';
import { Button } from '../ui/button';

/** Icons the hub pages use, by name so content files stay plain data. */
const ICONS = {
  BadgeCheck, BookOpen, Building2, CalendarDays, CircleDollarSign, Clock, Dna, Droplets, Eye, FlaskConical, Globe,
  GraduationCap, HandHeart, Handshake, HeartHandshake, Layers, Mail, MapPin, Megaphone, MessageCircle, Microscope,
  Newspaper, PenLine, Ribbon, Scale, Sparkles, Stethoscope, UserRound, Users, Video, Vote,
} satisfies Record<string, LucideIcon>;
export type HubIcon = keyof typeof ICONS;

export function HubIconGlyph({ name, className = 'size-5' }: { name: HubIcon | string; className?: string }) {
  const C = (ICONS as Record<string, LucideIcon>)[name] ?? Sparkles;
  return <C aria-hidden="true" className={className} strokeWidth={1.8} />;
}

export type ToneName = 'red' | 'coral' | 'teal' | 'navy';

export const TONE: Record<ToneName, { text: string; soft: string; blob: string; ring: string; solid: string }> = {
  red: { text: 'text-red', soft: 'bg-blush text-red', blob: 'bg-red/30', ring: 'ring-red/25', solid: 'bg-red' },
  coral: { text: 'text-coral', soft: 'bg-[#fdeee9] text-coral', blob: 'bg-coral/30', ring: 'ring-coral/25', solid: 'bg-coral' },
  teal: { text: 'text-teal', soft: 'bg-teal-soft text-teal', blob: 'bg-teal/25', ring: 'ring-teal/25', solid: 'bg-teal' },
  navy: { text: 'text-navy', soft: 'bg-[#e8edf5] text-navy', blob: 'bg-navy/25', ring: 'ring-navy/25', solid: 'bg-navy' },
};

/** Liquid glass card with two soft colour blobs behind it. */
export function GlassCard({
  tone = 'red',
  second = 'teal',
  dark = false,
  className = '',
  children,
}: {
  tone?: ToneName;
  second?: ToneName;
  dark?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`relative isolate ${className}`}>
      <span aria-hidden="true" className={`absolute -top-6 -left-4 -z-10 size-40 rounded-full blur-2xl ${TONE[tone].blob} opacity-80`} />
      <span aria-hidden="true" className={`absolute -right-4 -bottom-6 -z-10 size-36 rounded-full blur-2xl ${TONE[second].blob} opacity-60`} />
      <div className={`${dark ? 'glass-dark text-white' : 'glass'} sheen h-full rounded-[1.75rem] p-6 md:p-7`}>{children}</div>
    </div>
  );
}

/** Centred or left section header with the split-line animated title. */
export function HubHead({
  eyebrow,
  lines,
  accent = 1,
  intro,
  tone = 'red',
  light = false,
  center = false,
  id,
}: {
  eyebrow: string;
  lines: string[];
  accent?: number;
  intro?: string;
  tone?: ToneName;
  light?: boolean;
  center?: boolean;
  id?: string;
}) {
  const accentClass = light ? (tone === 'red' ? 'text-coral' : TONE[tone].text) : TONE[tone].text;
  return (
    <div className={center ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <p className={`eyebrow ${accentClass}`}>{eyebrow}</p>
      <SplitText
        as="h2"
        lines={lines.map((t, i) => ({ text: t, className: i === accent ? accentClass : undefined }))}
        className="display-lg mt-4"
      />
      {id && (
        <span id={id} className="sr-only">
          {lines.join(' ')}
        </span>
      )}
      {intro && <p className={`lede mt-6 ${center ? 'mx-auto' : ''} ${light ? 'text-white/75' : 'text-ink-soft'}`}>{intro}</p>}
    </div>
  );
}

/** Soft radial wash used behind light sections. */
export function Wash({ variant = 'a' }: { variant?: 'a' | 'b' }) {
  return (
    <div
      aria-hidden="true"
      className={`absolute inset-0 -z-10 ${
        variant === 'a'
          ? 'bg-[radial-gradient(35%_45%_at_100%_0%,rgb(0_137_182/0.12),transparent),radial-gradient(35%_45%_at_0%_100%,rgb(224_106_80/0.14),transparent)]'
          : 'bg-[radial-gradient(40%_50%_at_0%_10%,rgb(215_38_46/0.10),transparent),radial-gradient(40%_50%_at_100%_90%,rgb(26_60_110/0.12),transparent)]'
      }`}
    />
  );
}

/** Dark section backdrop: navy and crimson light with a fine dot grid. */
export function DarkBackdrop() {
  return (
    <>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(50%_60%_at_80%_30%,rgb(0_137_182/0.35),transparent_70%),radial-gradient(40%_50%_at_0%_100%,rgb(155_21_25/0.4),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-[0.06]"
        style={{
          backgroundImage: 'radial-gradient(rgb(255 255 255) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          maskImage: 'radial-gradient(70% 70% at 60% 40%, black, transparent)',
        }}
      />
    </>
  );
}

export function Chips({ items, light = false }: { items: string[]; light?: boolean }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((t) => (
        <li
          key={t}
          className={`rounded-full px-3.5 py-1.5 text-sm font-semibold ${
            light ? 'bg-white/10 text-white ring-1 ring-white/15' : 'bg-white text-ink ring-1 ring-ink/8'
          }`}
        >
          {t}
        </li>
      ))}
    </ul>
  );
}

export function Checklist({ items, tone = 'red', light = false }: { items: string[]; tone?: ToneName; light?: boolean }) {
  return (
    <ul className="space-y-3">
      {items.map((t) => (
        <li key={t} className={`flex gap-3 text-[0.95rem] leading-relaxed ${light ? 'text-white/80' : 'text-ink-soft'}`}>
          <span aria-hidden="true" className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ${TONE[tone].solid} text-white`}>
            <svg viewBox="0 0 12 12" className="size-3" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="m2.5 6.2 2.3 2.3 4.7-5" />
            </svg>
          </span>
          {t}
        </li>
      ))}
    </ul>
  );
}

/** Crimson join band that closes most hub pages. */
export function CtaBand({
  title,
  body,
  primary,
  secondary,
}: {
  title: string;
  body: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <section aria-label={title} className="bg-paper py-20">
      <div className="container-x">
        <div className="relative isolate flex flex-col gap-8 overflow-hidden rounded-[2rem] bg-crimson p-8 text-white md:flex-row md:items-center md:justify-between md:p-14">
          <LogoMark mono="#ffffff" className="absolute -top-20 -right-10 -z-10 size-80 opacity-15" />
          <div className="max-w-2xl">
            <h2 className="display-md">{title}</h2>
            <p className="lede mt-4 text-white/80">{body}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href={primary.href} variant="light">
              {primary.label}
            </Button>
            {secondary && (
              <Button href={secondary.href} variant="ghost-light">
                {secondary.label}
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Full-bleed photo hero with a smoked glass panel, for event-led pages. */
export function PhotoHero({
  crumbs,
  eyebrow,
  title,
  accentLine = 1,
  lede,
  photo,
  photoAlt,
  children,
  aside,
}: {
  crumbs: { label: string; href?: string }[];
  eyebrow: string;
  title: string[];
  accentLine?: number;
  lede: string;
  photo: string;
  photoAlt: string;
  children?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-ink pt-[calc(var(--header-h)+5rem)] pb-14 text-white md:min-h-[88svh] md:pb-20">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={photo} alt={photoAlt} className="absolute inset-0 -z-20 size-full object-cover" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(16_10_12/0.55)_0%,rgb(16_10_12/0.35)_40%,rgb(16_10_12/0.88)_100%)]" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(60%_60%_at_0%_100%,rgb(155_21_25/0.45),transparent)]" />
      <div className="container-x flex h-full flex-col justify-end gap-10 md:min-h-[calc(88svh-var(--header-h)-10rem)] lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <nav aria-label="Breadcrumb" className="fade-up">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-white/70">
              {crumbs.map((c, i) => (
                <li key={c.label} className="flex items-center gap-2">
                  {i > 0 && <span aria-hidden="true">/</span>}
                  {c.href ? (
                    <a href={c.href} className="hover:text-white">
                      {c.label}
                    </a>
                  ) : (
                    <span aria-current="page" className="font-semibold text-white">
                      {c.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <p className="eyebrow mt-8 text-coral">{eyebrow}</p>
          <SplitText
            as="h1"
            className="display-xl mt-4"
            lines={title.map((t, i) => ({ text: t, className: i === accentLine ? 'text-coral' : undefined }))}
          />
          <p className="lede fade-up mt-6 max-w-2xl text-white/80">{lede}</p>
          {children && <div className="fade-up mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
        {aside && <div className="fade-up w-full max-w-sm shrink-0">{aside}</div>}
      </div>
    </section>
  );
}
