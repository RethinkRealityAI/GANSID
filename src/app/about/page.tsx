import { OriginalText } from '@/components/legacy/original-text';
import type { Metadata } from "next";
import { PageHero, SectionHead } from "@/components/page/page-hero";
import { ScrollWords, SplitText } from "@/components/motion/split-text";
import { WhyScroll } from "@/components/about/why-scroll";
import { NetworkWeb } from "@/components/about/network-web";
import { TiltCard } from "@/components/about/tilt-card";
import { ObjectivesExplorer } from "@/components/about/objectives-explorer";
import { FoundersCarousel } from "@/components/about/founders-carousel";
import { RegionsGlobe } from "@/components/about/regions-globe";
import { StoryOrbit } from "@/components/v2/story";
import { Button } from "@/components/ui/button";
import { LogoMark } from "@/components/ui/logo-mark";
import {
  aboutIntro,
  founderPeople,
  gap,
  mission,
  objectiveLabels,
  objectives,
  opportunity,
  regions,
  regionsIntro,
  vision,
  whoWeAre,
} from "@/content/about";

export const metadata: Metadata = {
  title: "About GANSID",
  description: aboutIntro.lede,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        eyebrow={aboutIntro.eyebrow}
        title={aboutIntro.title}
        accentLine={1}
        lede={aboutIntro.lede}
        photo="/photos/d1-gansid2026.webp"
        photoAlt="GANSID members gathered behind the GANSID 2026 letters at the Congress in Hyderabad"
        card={aboutIntro.place}
      >
        <Button href="/get-involved#membership">Become a member</Button>
        <Button href="#mission" variant="ghost">
          Vision & mission
        </Button>
      </PageHero>

      <WhyScroll gap={gap} opportunity={opportunity} />

      {/* Who we are */}
      <section
        aria-labelledby="who-h"
        className="relative isolate overflow-hidden bg-navy-deep py-24 text-white md:py-32"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(45%_60%_at_80%_40%,rgb(0_137_182/0.4),transparent),radial-gradient(40%_50%_at_0%_100%,rgb(224_106_80/0.28),transparent)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 opacity-[0.06]"
          style={{
            backgroundImage:
              "radial-gradient(rgb(255 255 255) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
            maskImage:
              "radial-gradient(70% 70% at 70% 50%, black, transparent)",
          }}
        />
        <div className="container-x grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <p className="eyebrow text-coral">Who we are</p>
            <h2 id="who-h" className="sr-only">
              Who we are
            </h2>
            <ScrollWords
              text={whoWeAre.statement}
              className="mt-6 text-3xl leading-tight font-semibold tracking-tight md:text-4xl"
            />
            <p className="lede mt-8 text-white/75">{whoWeAre.how}</p>
          </div>
          <NetworkWeb members={whoWeAre.members} />
        </div>
      </section>

      {/* Vision & mission */}
      <section
        id="mission"
        aria-labelledby="mission-h"
        className="relative isolate scroll-mt-24 overflow-hidden bg-mist py-24 md:py-32"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(35%_45%_at_100%_0%,rgb(0_137_182/0.12),transparent),radial-gradient(35%_45%_at_0%_100%,rgb(224_106_80/0.14),transparent)]"
        />
        <div className="container-x">
          <p className="eyebrow text-teal">Vision, mission & objectives</p>
          <SplitText
            as="h2"
            lines={[
              { text: "What we're" },
              { text: "working toward", className: "text-teal" },
            ]}
            className="display-lg mt-4"
          />
          <span id="mission-h" className="sr-only">
            Vision and mission
          </span>
          <div className="mt-14 grid gap-5 lg:grid-cols-2">
            <TiltCard className="reveal rounded-[var(--radius-panel)] bg-white p-8 shadow-[0_40px_80px_-50px_rgb(26_60_110/0.55)] ring-1 ring-ink/5 md:p-12">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="grid size-11 place-items-center rounded-full bg-teal-soft text-teal"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="size-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                </span>
                <p className="eyebrow text-teal">Our vision</p>
              </div>
              <blockquote className="mt-8 text-2xl leading-snug font-semibold text-ink md:text-[1.75rem]">
                {vision}
              </blockquote>
            </TiltCard>
            <TiltCard className="reveal rounded-[var(--radius-panel)] bg-teal p-8 text-white shadow-[0_40px_80px_-50px_rgb(0_137_182/0.9)] md:p-12">
              <LogoMark
                mono="#ffffff"
                className="pointer-events-none absolute -right-16 -bottom-16 -z-10 size-72 opacity-15"
              />
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="grid size-11 place-items-center rounded-full bg-white/15"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="size-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <circle cx="12" cy="12" r="5" />
                    <circle cx="12" cy="12" r="1.5" fill="currentColor" />
                  </svg>
                </span>
                <p className="eyebrow text-white/80">Our mission</p>
              </div>
              <blockquote className="mt-8 text-2xl leading-snug font-semibold md:text-[1.75rem]">
                {mission}
              </blockquote>
            </TiltCard>
          </div>

          <div className="mt-24 flex flex-wrap items-end justify-between gap-6">
            <h3 className="display-md">
              Seven <span className="text-red">objectives</span>
            </h3>
            <p className="max-w-md text-ink-soft">
              Pick one to read it in full, or let them play through.
            </p>
          </div>
          <div className="mt-10">
            <ObjectivesExplorer items={objectives} labels={objectiveLabels} />
          </div>
        </div>
      </section>

      {/* History: the Orbit timeline saved from the homepage review */}
      <StoryOrbit />

      {/* Founders */}
      <section
        aria-labelledby="founders-h"
        className="relative isolate overflow-hidden bg-paper py-24 md:py-32"
      >
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-1/3 -z-10 h-2/3 bg-[radial-gradient(50%_50%_at_50%_50%,rgb(215_38_46/0.08),transparent)]"
        />
        <div className="container-x">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow text-red">Founders</p>
            <SplitText
              as="h2"
              lines={[
                { text: "The founding" },
                { text: "team", className: "text-red" },
              ]}
              className="display-lg mt-4"
            />
            <span id="founders-h" className="sr-only">
              Founders
            </span>
            <p className="lede mx-auto mt-6 text-ink-soft">
              GANSID was envisioned and established by Mrs. Lanre Tunji-Ajayi,
              M.S.M. Other founding members are Dr. Adlette Inati, Mr. Riyad
              Elbard, Dr. Marimilia Pita, and Dr. Eydith Ortiz.
            </p>
          </div>
          <div className="mt-6">
            <FoundersCarousel people={founderPeople} />
          </div>
          <div className="mt-12 flex flex-wrap justify-center gap-3">
            <Button href="/about/board" variant="dark">
              Board of Directors
            </Button>
            <Button href="/about/team" variant="ghost">
              The Team
            </Button>
          </div>
        </div>
      </section>

      {/* Regional networks */}
      <section
        id="regions"
        aria-labelledby="regions-h"
        className="relative isolate scroll-mt-24 overflow-hidden bg-[#0d0809] py-24 text-white md:py-32"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(50%_60%_at_75%_50%,rgb(26_60_110/0.55),transparent_70%),radial-gradient(40%_50%_at_0%_0%,rgb(155_21_25/0.35),transparent_70%)]"
        />
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] lg:items-end">
            <div>
              <p className="eyebrow text-coral">Regional networks</p>
              <SplitText
                as="h2"
                lines={[
                  { text: "Eight regions," },
                  { text: "one network", className: "text-coral" },
                ]}
                className="display-lg mt-4"
              />
              <span id="regions-h" className="sr-only">
                Regions of the GANSID
              </span>
              <p className="lede mt-6 text-white/75">{regionsIntro.body}</p>
            </div>
            <div className="glass-dark rounded-3xl p-6">
              <p className="text-sm font-bold">
                Each region is led by a regional lead responsible for:
              </p>
              <ul className="mt-3 space-y-2 text-sm text-white/75">
                {regionsIntro.leadDuties.map((d) => (
                  <li key={d} className="flex gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 size-2 shrink-0 rounded-full bg-coral"
                    />
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-14">
            <RegionsGlobe regions={regions} />
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-white/55">{regionsIntro.note}</p>
            <a href="/about/regions" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-ink transition hover:bg-blush">
              Explore each region <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

      {/* Join */}
      <section aria-labelledby="join-h" className="bg-paper py-20">
        <div className="container-x">
          <div className="relative isolate flex flex-col gap-8 overflow-hidden rounded-[2rem] bg-crimson p-8 text-white md:flex-row md:items-center md:justify-between md:p-14">
            <LogoMark
              mono="#ffffff"
              className="absolute -top-20 -right-10 -z-10 size-80 opacity-15"
            />
            <div>
              <h2 id="join-h" className="display-md">
                Join the network
              </h2>
              <p className="lede mt-4 text-white/80">
                Connect with advocates, organizations, and experts at national,
                regional, and global levels to amplify the voices of millions
                affected by inherited blood disorders.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button href="/get-involved#membership" variant="light">
                Apply for membership
              </Button>
              <Button href="/get-involved#affiliate" variant="ghost-light">
                Be an affiliate
              </Button>
            </div>
          </div>
        </div>
      </section>
      <OriginalText route="/about/" />
    </>
  );
}
