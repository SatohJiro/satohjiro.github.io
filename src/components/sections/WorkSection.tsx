"use client";

import { ExternalLink } from "lucide-react";
import { caseStudies, otherProjects } from "@/data/portfolio-content";
import { ui } from "@/data/ui-content";
import { useLanguage } from "@/hooks/useLanguage";
import { telemetry } from "@/lib/telemetry";
import { DiagramLegend, SystemDiagram } from "./SystemDiagram";
import { Section } from "./Section";

const outbound = "inline-flex items-center gap-2 font-medium text-accent underline underline-offset-4 hover:decoration-2";

export function WorkSection() {
  const { t } = useLanguage();

  return (
    <Section id="projects" title={t(ui.work.title)} intro={t(ui.work.intro)} aside={<DiagramLegend />}>
      <div>
        {caseStudies.map((study) => (
          <article key={study.id} id={study.id} className="grid gap-8 border-t py-12 first:scroll-mt-8 first:border-t-0 first:pt-0 lg:grid-cols-2 lg:gap-16 lg:py-20">
            <div>
              <p className="text-muted">
                <span className="font-semibold text-ink">{study.name}</span>
                <br />
                {study.company}, {study.period}. {t(study.role)}.
              </p>
              <h3 className="mt-4 text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">{t(study.title)}</h3>
              <p className="mt-5 leading-relaxed">{t(study.context)}</p>
              <ul className="mt-5 list-disc space-y-2.5 pl-5 leading-relaxed marker:text-accent">
                {t(study.points).map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              {study.result && (
                <p className="mt-6 border-l-4 border-accent pl-4 font-medium leading-relaxed">
                  <span className="sr-only">{t(ui.work.result)}: </span>
                  {t(study.result)}
                </p>
              )}
              {study.href && (
                <a href={study.href} target="_blank" rel="noopener noreferrer" className={`mt-6 ${outbound}`} onClick={() => telemetry.track("click", `case_${study.id}`)}>
                  {t(ui.work.visit)}
                  <ExternalLink className="size-4" aria-hidden="true" />
                </a>
              )}
            </div>
            <div className="lg:sticky lg:top-24 lg:self-start">
              <SystemDiagram study={study} />
            </div>
          </article>
        ))}
      </div>

      <h3 className="border-t pt-12 text-2xl font-semibold tracking-tight">{t(ui.work.more)}</h3>
      <ul className="mt-6">
        {otherProjects.map((project) => (
          <li key={project.id} className="grid gap-x-10 gap-y-2 border-t py-6 lg:grid-cols-[1fr_1.6fr_auto]">
            <div>
              <h4 className="font-semibold">{t(project.name)}</h4>
              <p className="mt-1 text-sm text-muted">
                {t(project.origin)}, {project.year}
              </p>
            </div>
            <div>
              <p className="max-w-2xl leading-relaxed">{t(project.description)}</p>
              <p className="mt-1.5 text-sm text-muted">{project.technologies.join(", ")}</p>
            </div>
            <div className="lg:w-32">
              {project.href && (
                <a href={project.href} target="_blank" rel="noopener noreferrer" className={`text-sm ${outbound}`}>
                  {t(ui.work.source)}
                  <span className="sr-only">: {t(project.name)}</span>
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
