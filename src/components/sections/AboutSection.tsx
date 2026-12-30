"use client";

import { awards, education, practices } from "@/data/portfolio-content";
import { ui } from "@/data/ui-content";
import { useLanguage } from "@/hooks/useLanguage";
import { Section } from "./Section";

export function AboutSection() {
  const { t } = useLanguage();

  return (
    <Section id="about" title={t(ui.about.title)}>
      <div className="grid gap-14 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
        <div className="space-y-10">
          {practices.map((practice) => (
            <div key={practice.id}>
              <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{t(practice.title)}</h3>
              <p className="mt-2.5 max-w-2xl text-lg leading-relaxed text-muted">{t(practice.text)}</p>
            </div>
          ))}
        </div>

        <div className="rounded-lg bg-panel p-6 sm:p-9">
          <h3 className="text-xl font-semibold tracking-tight">{t(ui.about.recognition)}</h3>
          <div className="mt-6">
            <p className="font-semibold">{t(education.school)}</p>
            <p className="mt-1 leading-relaxed">{t(education.degree)}</p>
            <p className="mt-1 text-sm text-muted">
              {education.years}, GPA {education.gpa}
            </p>
          </div>
          <ul>
            {awards.map((award) => (
              <li key={award.id} className="mt-5 border-t pt-5">
                <p className="font-semibold">
                  {t(award.title)}, {award.year}
                </p>
                <p className="text-sm text-muted">{t(award.organization)}</p>
                <p className="mt-1.5 leading-relaxed">{t(award.description)}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
