import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ApplicationForm } from "@/components/forms/application-form";
import { RoleDetail } from "@/components/involve/role-detail";
import { SplitText } from "@/components/motion/split-text";
import { CtaBand, DarkBackdrop, HubHead, Wash } from "@/components/page/blocks";
import { Button } from "@/components/ui/button";
import { regionDirectory } from "@/content/pages/regions";
import { getJob, getJobs } from "@/lib/cms";
import { employmentLabels, workplaceLabels } from "@/lib/cms/types";

export async function generateStaticParams() {
  return (await getJobs()).map((j) => ({ slug: j.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const j = await getJob((await params).slug);
  return j
    ? {
        title: `${j.title}: ${employmentLabels[j.employment].toLowerCase()} role`,
        description: j.summary,
      }
    : {};
}

export default async function JobPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const job = await getJob((await params).slug);
  if (!job) notFound();
  const regionNames = Object.fromEntries(
    regionDirectory.map((r) => [r.id, r.name]),
  );
  const mailto = `mailto:${job.contactEmail}?subject=${encodeURIComponent(`${job.title} application`)}`;
  const [first, ...rest] = job.title.split(" ");
  const facts = [
    {
      label: "Role type",
      value: `${employmentLabels[job.employment]} · ${workplaceLabels[job.workplace]}`,
    },
    { label: "Time", value: job.hours },
    { label: "Reports to", value: job.reportsTo },
    { label: "Pay", value: job.payLabel },
  ];

  return (
    <>
      <section
        aria-labelledby="job-h"
        className="relative isolate overflow-hidden bg-[#0d0809] pt-[calc(var(--header-h)+3rem)] pb-20 text-white md:pb-24"
      >
        <DarkBackdrop />
        <div className="container-x">
          <nav
            aria-label="Breadcrumb"
            className="fade-up text-sm text-white/65"
          >
            <a href="/get-involved" className="hover:text-white">
              Get involved
            </a>{" "}
            /{" "}
            <a href="/get-involved/jobs" className="hover:text-white">
              Jobs
            </a>{" "}
            / <span className="font-semibold text-white">{job.title}</span>
          </nav>
          <div className="mt-8 grid grid-cols-1 items-end gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
            <div>
              <p className="eyebrow text-coral">
                {job.status === "open" ? "Open role" : "Closed"}
                {job.openingsNote ? ` · ${job.openingsNote}` : ""}
              </p>
              <SplitText
                as="h1"
                className="display-xl mt-4"
                lines={[
                  { text: first },
                  ...(rest.length
                    ? [{ text: rest.join(" "), className: "text-coral" }]
                    : []),
                ]}
              />
              <span id="job-h" className="sr-only">
                {job.title}
              </span>
              <p className="lede fade-up mt-6 max-w-2xl text-white/75">
                {job.summary}
              </p>
              <div className="fade-up mt-8 flex flex-wrap gap-3">
                <Button href="#apply" variant="light">
                  Apply now
                </Button>
                <Button href="#role" variant="ghost-light">
                  Read the role
                </Button>
              </div>
            </div>
            <dl className="fade-up grid grid-cols-2 gap-3">
              {facts.map((f) => (
                <div key={f.label} className="glass-dark rounded-3xl px-5 py-4">
                  <dt className="text-xs font-bold tracking-[0.14em] text-white/55 uppercase">
                    {f.label}
                  </dt>
                  <dd className="mt-2 font-bold">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* The role */}
      <section
        id="role"
        aria-labelledby="role-h"
        className="relative isolate scroll-mt-24 overflow-hidden bg-paper py-24 md:py-28"
      >
        <Wash />
        <div className="container-x grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:self-start">
            <HubHead
              eyebrow="The role"
              lines={["What the role", "involves"]}
              tone="coral"
              intro={job.environment}
              id="role-h"
            />
            <p className="mt-6 rounded-2xl bg-white px-5 py-4 text-sm text-ink-soft ring-1 ring-ink/8">
              <span className="font-bold text-ink">Pay. </span>
              {job.payNote}
            </p>
          </div>
          <RoleDetail sections={job.sections} />
        </div>
      </section>

      {/* Regions */}
      {job.coverage && (
        <section aria-labelledby="where-h" className="bg-mist py-24 md:py-28">
          <div className="container-x">
            <HubHead
              eyebrow="Where"
              lines={job.coverage.heading}
              tone="teal"
              intro={job.coverage.intro}
              id="where-h"
            />
            <ul className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {regionDirectory
                .filter(
                  (r) => job.regions.length === 0 || job.regions.includes(r.id),
                )
                .map((r) => {
                  const filled = r.leads.length > 0;
                  return (
                    <li key={r.id}>
                      <a
                        href="/about/regions"
                        className={`lift flex h-full flex-col justify-between gap-6 rounded-3xl p-5 ${filled ? "bg-white ring-1 ring-ink/8" : "border-2 border-dashed border-ink/15"}`}
                      >
                        <span>
                          {r.code && (
                            <span className="text-xs font-bold text-ink-soft">
                              {r.code}
                            </span>
                          )}
                          <span className="mt-1 block font-bold text-ink">
                            {r.name}
                          </span>
                        </span>
                        <span
                          className={`inline-flex items-center gap-2 text-sm font-semibold ${filled ? "text-teal" : "text-coral"}`}
                        >
                          <span
                            aria-hidden="true"
                            className={`size-2 rounded-full ${filled ? "bg-teal" : "border-2 border-coral"}`}
                          />
                          {filled
                            ? `Led by ${r.leads.map((l) => l.name).join(" and ")}`
                            : "No lead listed yet"}
                        </span>
                      </a>
                    </li>
                  );
                })}
            </ul>
          </div>
        </section>
      )}

      {/* Apply */}
      <section
        id="apply"
        aria-labelledby="apply-h"
        className="relative isolate scroll-mt-24 overflow-hidden bg-paper py-24 md:py-28"
      >
        <Wash variant="b" />
        <div className="container-x grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)]">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:self-start">
            <HubHead
              eyebrow="Apply"
              lines={["Send your", "application"]}
              tone="red"
              intro="It takes about ten minutes. Have your résumé ready as a PDF or Word file."
              id="apply-h"
            />
            <p className="mt-6 text-sm text-ink-soft">
              Prefer email? Send your résumé to{" "}
              <a
                href={mailto}
                className="font-semibold text-ink underline decoration-ink/25 underline-offset-4 [overflow-wrap:anywhere] hover:decoration-ink"
              >
                {job.contactEmail}
              </a>
              .
            </p>
          </div>
          <ApplicationForm
            form={job.form}
            title={job.title}
            fallbackEmail={job.contactEmail}
          />
        </div>
      </section>

      <CtaBand
        title="Not the right fit?"
        body="Volunteers help with advocacy, writing, photography, data entry, fundraising, social media and more."
        primary={{ label: "See all roles", href: "/get-involved/jobs" }}
        secondary={{
          label: "Mentor a clinician",
          href: "/programs/capacity-building#mentorship",
        }}
      />
    </>
  );
}
