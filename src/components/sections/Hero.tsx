"use client";

import { resumePath, siteConfig } from "@/config/site";
import { contact, experience } from "@/data/portfolio-content";
import { ui } from "@/data/ui-content";
import { useLanguage } from "@/hooks/useLanguage";
import { careerSpan, monthsInclusive } from "@/lib/career";
import type { Experience } from "@/types";

const span = careerSpan(experience);
/** Width, in months, of the open "available now" end of the bar. */
const OPEN_MONTHS = 8;
const scale = span.totalMonths + OPEN_MONTHS;
const years = [2023, 2024, 2025, 2026].map((year) => ({
  year,
  left: ((monthsInclusive(span.start, `${year}-01`) - 1) / scale) * 100,
}));
const fills = ["bg-tint-strong", "bg-mid", "bg-accent"];

function RoleText({ role }: { role: Experience }) {
  const { t } = useLanguage();
  return (
    <>
      <span className="block font-semibold group-hover:underline group-hover:underline-offset-4">{role.company}</span>
      <span className="mt-0.5 block text-sm text-muted">{t(role.dates)}</span>
      <span className="mt-1.5 block text-sm leading-snug">{t(role.domain)}</span>
    </>
  );
}

export function Hero() {
  const { language, t } = useLanguage();

  return (
    <section id="home" className="mx-auto flex min-h-[calc(100dvh-4rem)] max-w-7xl flex-col justify-between gap-14 px-5 pb-10 pt-14 sm:px-8 lg:pt-20">
      <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_20rem] lg:items-end">
        <div>
          <h1 className="max-w-6xl text-[clamp(2.2rem,6.2vw,5.25rem)] font-semibold leading-[1.16] tracking-[-0.035em]">
            {t(ui.hero.title)}
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl sm:leading-relaxed">{t(ui.hero.description)}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#projects" className="rounded-md bg-accent px-6 py-3.5 font-medium text-on-accent transition-opacity hover:opacity-90">
              {t(ui.hero.work)}
            </a>
            <a href={resumePath[language]} className="rounded-md border border-accent px-6 py-3.5 font-medium text-accent transition-colors hover:bg-panel">
              {t(ui.hero.resume)}
            </a>
          </div>
        </div>

        <dl className="space-y-4 lg:border-l lg:pl-8">
          <div>
            <dt className="text-sm text-muted">{t(ui.hero.location)}</dt>
            <dd className="mt-0.5 font-medium">{t(contact.location)}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted">{t(ui.hero.arrangement)}</dt>
            <dd className="mt-0.5 font-medium">On-site, hybrid, remote</dd>
          </div>
          <div>
            <dt className="text-sm text-muted">Email</dt>
            <dd className="mt-0.5 font-medium">
              <a href={siteConfig.links.email} className="break-all text-accent underline underline-offset-4 hover:decoration-2">
                {contact.email}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-sm text-muted">{t(ui.hero.profiles)}</dt>
            <dd className="mt-0.5 flex gap-5 font-medium">
              <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-4 hover:decoration-2">
                LinkedIn
              </a>
              <a href={contact.github} target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-4 hover:decoration-2">
                GitHub
              </a>
            </dd>
          </div>
        </dl>
      </div>

      <figure>
        <figcaption className="sr-only">{t(ui.hero.timeline)}</figcaption>
        <div className="career-bar">
          <div className="relative h-7 text-sm tabular-nums text-muted" aria-hidden="true">
            {years.map(({ year, left }) => (
              <span key={year} className="absolute" style={{ left: `${left}%` }}>
                {year}
              </span>
            ))}
          </div>
          <div className="flex h-5 gap-[3px] lg:h-7" aria-hidden="true">
            {span.segments.map(({ role, months }, i) => (
              <div key={role.id} className={fills[i]} style={{ width: `${(months / scale) * 100}%` }} />
            ))}
            <div className="flex-1 border-2 border-dashed border-accent" />
          </div>
        </div>
        <ol className="mt-4 grid gap-5 sm:grid-cols-2 lg:flex lg:gap-[3px]">
          {span.segments.map(({ role, months }, i) => (
            <li key={role.id} className="lg:w-(--w) lg:shrink-0" style={{ "--w": `${(months / scale) * 100}%` } as React.CSSProperties}>
              <a href={`#${role.id}`} className="group flex gap-3 pr-4">
                <span className={`mt-1.5 size-3 shrink-0 lg:hidden ${fills[i]}`} aria-hidden="true" />
                <span>
                  <RoleText role={role} />
                </span>
              </a>
            </li>
          ))}
          <li className="flex gap-3 font-semibold text-accent lg:block">
            <span className="mt-1.5 size-3 shrink-0 border-2 border-dashed border-accent lg:hidden" aria-hidden="true" />
            <a href="#contact" className="hover:underline hover:underline-offset-4">
              {t(ui.hero.available)}
            </a>
          </li>
        </ol>
      </figure>
    </section>
  );
}
