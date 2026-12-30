"use client";

import { Fragment, useState } from "react";
import { alsoUsed, matrixProjects, stackMatrix } from "@/data/portfolio-content";
import { ui } from "@/data/ui-content";
import { useLanguage } from "@/hooks/useLanguage";
import { resolveLocale } from "@/lib/locale";
import { Section } from "./Section";

export function SkillsSection() {
  const { isVi, t } = useLanguage();
  const [column, setColumn] = useState<string | null>(null);
  const nameOf = (id: string) => resolveLocale(matrixProjects.find((p) => p.id === id)?.name, isVi);

  return (
    <Section id="skills" title={t(ui.skills.title)} intro={t(ui.skills.intro)}>
      {/* Wide screens: technology by project. Hovering a column follows one project down the stack. */}
      <table className="hidden w-full table-fixed border-collapse text-left lg:table" onMouseLeave={() => setColumn(null)}>
        <thead>
          <tr className="text-sm">
            <th scope="col" className="w-[22%] pb-4 font-normal text-muted">
              {t(ui.skills.technology)}
            </th>
            {matrixProjects.map((p) => (
              <th key={p.id} scope="col" onMouseEnter={() => setColumn(p.id)} className={`px-3 pb-4 pt-3 align-bottom font-semibold transition-colors ${column === p.id ? "bg-panel" : ""}`}>
                {resolveLocale(p.name, isVi)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {stackMatrix.map((group) => (
            <Fragment key={group.id}>
              <tr>
                <th scope="colgroup" colSpan={matrixProjects.length + 1} className="border-t pb-1.5 pt-5 text-sm font-normal text-muted">
                  {t(group.label)}
                </th>
              </tr>
              {group.rows.map((row) => (
                <tr key={row.name} className="group">
                  <th scope="row" className="py-1.5 font-medium transition-colors group-hover:bg-panel">
                    {row.name}
                  </th>
                  {matrixProjects.map((p) => (
                    <td key={p.id} onMouseEnter={() => setColumn(p.id)} className={`px-3 py-1.5 transition-colors group-hover:bg-panel ${column === p.id ? "bg-panel" : ""}`}>
                      {row.projects.includes(p.id) ? (
                        <span className="block size-3.5 rounded-full bg-accent">
                          <span className="sr-only">{t(ui.skills.used)}</span>
                        </span>
                      ) : null}
                    </td>
                  ))}
                </tr>
              ))}
            </Fragment>
          ))}
        </tbody>
      </table>

      {/* Small screens: the same data as a list. */}
      <div className="space-y-8 lg:hidden">
        {stackMatrix.map((group) => (
          <div key={group.id}>
            <h3 className="text-sm text-muted">{t(group.label)}</h3>
            <dl className="mt-2">
              {group.rows.map((row) => (
                <div key={row.name} className="grid grid-cols-[9.5rem_1fr] gap-3 border-t py-2.5">
                  <dt className="font-medium">{row.name}</dt>
                  <dd className="text-muted">{row.projects.map(nameOf).join(", ")}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>

      <p className="mt-10 border-t pt-6 leading-relaxed text-muted">
        <span className="font-medium text-ink">{t(ui.skills.also)}:</span> {alsoUsed.join(", ")}
      </p>
    </Section>
  );
}
