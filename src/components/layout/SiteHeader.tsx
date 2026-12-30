"use client";

import { useState } from "react";
import { useTheme } from "next-themes";
import { Menu, Moon, Search, Sun, X } from "lucide-react";
import { resumePath, siteConfig } from "@/config/site";
import { ui } from "@/data/ui-content";
import { useHydrated } from "@/hooks/useHydrated";
import { useLanguage } from "@/hooks/useLanguage";
import { useScrollSpy } from "@/hooks/useScrollSpy";

const sectionIds = siteConfig.navItems.map((item) => item.id);
const iconButton = "size-11 items-center justify-center rounded-md text-muted transition-colors hover:bg-panel hover:text-ink";

export function SiteHeader({ onOpenPalette }: { onOpenPalette: () => void }) {
  const { language, isVi, toggleLanguage, t } = useLanguage();
  const { resolvedTheme, setTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const activeId = useScrollSpy(sectionIds, "");
  const dark = useHydrated() && resolvedTheme === "dark";

  return (
    <header className="sticky top-0 z-40 border-b bg-ground">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#home" className="whitespace-nowrap font-semibold tracking-tight">
          {isVi ? siteConfig.vietnameseName : "Nguyen Tran Anh"}
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label={t(ui.nav.label)}>
          {siteConfig.navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              aria-current={activeId === item.id ? "location" : undefined}
              className={`border-b-2 py-1 text-sm transition-colors ${
                activeId === item.id
                  ? "border-accent text-ink"
                  : "border-transparent text-muted hover:text-ink"
              }`}
            >
              {t(item.label)}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-0.5">
          <button onClick={onOpenPalette} className={`${iconButton} hidden sm:inline-flex`} aria-label={t(ui.nav.search)} title={`${t(ui.nav.search)} (Ctrl K)`}>
            <Search className="size-4" />
          </button>
          <button
            onClick={toggleLanguage}
            className={`${iconButton} inline-flex text-sm font-medium`}
            aria-label={t(ui.nav.language)}
            title={t(ui.nav.language)}
          >
            {language === "vi" ? "EN" : "VI"}
          </button>
          <button onClick={() => setTheme(dark ? "light" : "dark")} className={`${iconButton} inline-flex`} aria-label={t(ui.nav.theme)} title={t(ui.nav.theme)}>
            {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </button>
          <a
            href={resumePath[language]}
            className="ml-2 hidden rounded-md bg-accent px-4 py-2.5 text-sm font-medium text-on-accent transition-opacity hover:opacity-90 sm:block"
          >
            {t(ui.nav.resume)}
          </a>
          <button
            onClick={() => setMenuOpen((open) => !open)}
            className={`${iconButton} inline-flex lg:hidden`}
            aria-label={t(ui.nav.menu)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-menu" className="border-t px-5 pb-4 sm:px-8 lg:hidden" aria-label={t(ui.nav.label)}>
          {siteConfig.navItems.map((item) => (
            <a key={item.id} href={item.href} onClick={() => setMenuOpen(false)} className="block border-b py-3.5 text-lg font-medium">
              {t(item.label)}
            </a>
          ))}
          <a href={resumePath[language]} className="block py-3.5 text-lg font-medium text-accent">
            {t(ui.nav.resume)}
          </a>
        </nav>
      )}
    </header>
  );
}
