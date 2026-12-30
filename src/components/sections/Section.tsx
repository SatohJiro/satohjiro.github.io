import type { ReactNode } from "react";

interface SectionProps {
  id: string;
  title: string;
  intro?: string;
  aside?: ReactNode;
  children: ReactNode;
}

export function Section({ id, title, intro, aside, children }: SectionProps) {
  return (
    <section id={id} className="border-t">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-5 lg:mb-14">
          <div>
            <h2 className="text-3xl font-semibold tracking-[-0.025em] sm:text-5xl">{title}</h2>
            {intro && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{intro}</p>}
          </div>
          {aside}
        </div>
        {children}
      </div>
    </section>
  );
}
