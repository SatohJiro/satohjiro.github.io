"use client";

import { ui } from "@/data/ui-content";
import { useLanguage } from "@/hooks/useLanguage";
import { resolveLocale } from "@/lib/locale";
import type { CaseStudy } from "@/types";

const mineStyle = "border border-accent/50 bg-tint text-ink";
const contextStyle = "border border-dashed border-muted/70 text-muted";

export function DiagramLegend() {
  const { t } = useLanguage();
  return (
    <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted" aria-hidden="true">
      <span className="flex items-center gap-2">
        <span className={`size-4 rounded-sm ${mineStyle}`} />
        {t(ui.work.mine)}
      </span>
      <span className="flex items-center gap-2">
        <span className={`size-4 rounded-sm ${contextStyle}`} />
        {t(ui.work.context)}
      </span>
    </div>
  );
}

/** Layers of one system, top to bottom, with the connection between them named. */
export function SystemDiagram({ study }: { study: CaseStudy }) {
  const { isVi, t } = useLanguage();

  return (
    <ol className="rounded-lg bg-panel p-5 sm:p-8" aria-label={study.name}>
      {study.layers.map((layer, i) => (
        <li key={i} className={i > 0 && !study.layers[i - 1].link ? "mt-6 border-t pt-6" : ""}>
          <div className="grid gap-2.5 sm:grid-cols-[7.5rem_1fr] sm:gap-4">
            <span className="text-sm font-medium sm:pt-3">{t(layer.label)}</span>
            <ul className="flex flex-wrap gap-2">
              {layer.nodes.map((node, n) => (
                <li
                  key={n}
                  className={`flex min-h-12 flex-1 basis-32 items-center rounded-md px-4 py-2.5 text-sm font-medium leading-snug ${node.mine ? mineStyle : contextStyle}`}
                >
                  <span>
                    {resolveLocale(node.name, isVi)}
                    <span className="sr-only"> ({t(node.mine ? ui.work.mine : ui.work.context)})</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          {layer.link && (
            <div className="sm:pl-[8.5rem]">
              <div className="ml-6 flex min-h-12 items-center border-l-2 border-accent/50 pl-4 text-sm text-muted">{t(layer.link)}</div>
            </div>
          )}
        </li>
      ))}
    </ol>
  );
}
