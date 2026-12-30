"use client";

import { siteConfig } from "@/config/site";
import { ui } from "@/data/ui-content";
import { useLanguage } from "@/hooks/useLanguage";

const PIXEL_URL = "https://pixel-portfolio-swart.vercel.app/";

export function Footer({ onOpenPrivacy }: { onOpenPrivacy: () => void }) {
  const { isVi, t } = useLanguage();
  const link = "py-1 transition-colors hover:text-ink";

  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-3 px-5 py-7 text-sm text-muted sm:px-8">
        <span>
          © {new Date().getFullYear()} {isVi ? siteConfig.vietnameseName : "Nguyen Tran Anh"}
        </span>
        <div className="flex flex-wrap gap-x-7 gap-y-2">
          <a href={PIXEL_URL} target="_blank" rel="noopener noreferrer" className={link}>
            {t(ui.footer.pixel)}
          </a>
          <button onClick={onOpenPrivacy} className={link}>
            {t(ui.footer.privacy)}
          </button>
        </div>
      </div>
    </footer>
  );
}
