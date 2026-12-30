import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { resumePath, siteConfig } from "@/config/site";
import { awards, contact, education, experience, resumeSkills, summary } from "@/data/portfolio-content";
import { ui } from "@/data/ui-content";
import type { Language, Localized } from "@/types";
import { PrintButton } from "./PrintButton";

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-5 print:mt-2.5">
      <h2 className="mb-2 border-b border-[#12272c] pb-1 text-base font-semibold print:mb-1.5 print:text-[11pt]">{title}</h2>
      {children}
    </section>
  );
}

/** Rendered to static HTML, so the resume is readable before (or without) JavaScript. */
export function ResumeDocument({ lang }: { lang: Language }) {
  const t = <T,>(value: Localized<T>) => value[lang];

  return (
    <div className="min-h-dvh bg-panel px-4 py-6 sm:py-10 print:bg-white print:p-0">
      <div className="no-print mx-auto mb-6 flex max-w-[210mm] flex-wrap items-center justify-between gap-4">
        <Link href="/" className="inline-flex items-center gap-2 py-2 text-sm font-medium text-accent underline-offset-4 hover:underline">
          <ArrowLeft className="size-4" aria-hidden="true" />
          {t(ui.resume.back)}
        </Link>
        <div className="flex items-center gap-2 text-sm font-medium">
          {(["en", "vi"] as const).map((code) => (
            <a
              key={code}
              href={resumePath[code]}
              aria-current={lang === code ? "page" : undefined}
              className={`rounded-md px-3 py-2.5 ${lang === code ? "bg-tint" : "text-muted hover:text-ink"}`}
            >
              {code === "en" ? "English" : "Tiếng Việt"}
            </a>
          ))}
          <PrintButton label={t(ui.resume.print)} />
        </div>
      </div>

      {/* Paper stays white with dark ink in both themes. */}
      <main lang={lang} className="mx-auto max-w-[210mm] bg-white p-6 text-sm leading-relaxed text-[#12272c] shadow-sm sm:p-12 print:max-w-none print:p-0 print:text-[9pt] print:leading-[1.34] print:shadow-none">
        <header>
          <h1 className="text-3xl font-semibold tracking-tight print:text-[20pt]">{lang === "vi" ? siteConfig.vietnameseName : "Nguyen Tran Anh"}</h1>
          <p className="mt-0.5 text-base print:text-[11pt]">{t(experience[0].title)}</p>
          <p className="mt-2 text-[#4b6168]">
            {t(contact.location)} | {contact.phone} | <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <br />
            <a href={contact.linkedin}>linkedin.com/in/satohjiro</a> | <a href={contact.github}>github.com/SatohJiro</a> |{" "}
            <a href={contact.portfolio}>satohjiro.github.io</a>
          </p>
        </header>

        <Block title={t(ui.resume.summary)}>
          <p>{t(summary)}</p>
        </Block>

        <Block title={t(ui.resume.skills)}>
          {resumeSkills.map((group) => (
            <p key={group.label.en}>
              <span className="font-semibold">{t(group.label)}:</span> {group.items.join(", ")}
            </p>
          ))}
        </Block>

        <Block title={t(ui.resume.experience)}>
          <div className="space-y-4 print:space-y-2">
            {experience.map((role) => (
              <div key={role.id}>
                <div className="flex flex-wrap justify-between gap-x-4 break-after-avoid">
                  <h3 className="font-semibold">
                    {t(role.title)}, {role.company}
                  </h3>
                  <span className="text-[#4b6168]">{t(role.dates)}</span>
                </div>
                {role.projects.map((project) => (
                  <div key={project.name} className="resume-item mt-1.5 print:mt-0.5">
                    <h4 className="font-medium">{project.name}</h4>
                    <ul className="list-disc pl-5">
                      {t(project.points).map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                    <p className="text-[#4b6168]">{project.technologies.join(", ")}</p>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </Block>

        <Block title={t(ui.resume.education)}>
          <div className="resume-item">
            <div className="flex flex-wrap justify-between gap-x-4">
              <h3 className="font-semibold">{t(education.school)}</h3>
              <span className="text-[#4b6168]">{education.years}</span>
            </div>
            <p>
              {t(education.degree)}. GPA {education.gpa}
            </p>
          </div>
        </Block>

        <Block title={t(ui.resume.awards)}>
          <ul className="resume-item list-disc pl-5">
            {awards.map((award) => (
              <li key={award.id}>
                {t(award.title)}, {t(award.organization)}, {award.year}
              </li>
            ))}
          </ul>
        </Block>
      </main>
    </div>
  );
}
