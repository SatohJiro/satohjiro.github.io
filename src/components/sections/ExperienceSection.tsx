"use client";

import { experience } from "@/data/portfolio-content";
import { ui } from "@/data/ui-content";
import { useLanguage } from "@/hooks/useLanguage";
import { Section } from "./Section";

export function ExperienceSection() {
  const { t } = useLanguage();

  return (
    <Section id="experience" title={t(ui.experience.title)} shaded>
      {experience.map((role) => (
        <article key={role.id} id={role.id} className="grid gap-x-16 gap-y-6 border-t py-10 lg:grid-cols-[18rem_1fr]">
          <div>
            <h3 className="text-xl font-semibold">{role.company}</h3>
            <p className="mt-1">{t(role.title)}</p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {t(role.dates)}
              <br />
              {t(role.location)}
            </p>
          </div>
          <div className="max-w-3xl">
            <p className="text-lg leading-relaxed">{t(role.summary)}</p>
            {role.projects.map((project) => (
              <div key={project.name} className="mt-7">
                <h4 className="font-semibold">{project.name}</h4>
                <p className="mt-1.5 leading-relaxed">{t(project.points)[0]}</p>
                <p className="mt-1.5 text-sm text-muted">{project.technologies.join(", ")}</p>
                {project.caseStudy && (
                  <a href={`#${project.caseStudy}`} className="mt-1.5 inline-block py-1 text-sm font-medium text-accent underline underline-offset-4 hover:decoration-2">
                    {t(ui.experience.caseStudy)}
                    <span className="sr-only">: {project.name}</span>
                  </a>
                )}
              </div>
            ))}
          </div>
        </article>
      ))}
    </Section>
  );
}
