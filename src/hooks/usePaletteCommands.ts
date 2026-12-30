"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { FileDown, Sun, Moon, Languages, Copy } from "lucide-react";
import { resumePath, siteConfig } from "@/config/site";
import { contact } from "@/data/portfolio-content";
import { ui } from "@/data/ui-content";
import { useLanguage } from "@/hooks/useLanguage";
import { telemetry } from "@/lib/telemetry";
import { resolveOsIcon } from "@/components/os/os-icons";
import type { PaletteCommand } from "@/components/editorial/CommandPalette";

/** Strip readonly from localized strings for command defs. */
function loc(v: { readonly en: string; readonly vi: string }): { en: string; vi: string } {
  return { en: v.en, vi: v.vi };
}

function scrollToHref(href: string) {
  document.querySelector(href)?.scrollIntoView();
}

export function usePaletteCommands() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const { toggleLanguage, language } = useLanguage();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const dark = resolvedTheme === "dark";

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
    } catch {
      return; // clipboard unavailable (insecure context or permission denied)
    }
    setCopied(true);
    telemetry.track("click", "copy_email");
  };

  const commands: PaletteCommand[] = [
    ...siteConfig.navItems.map((item) => ({
      id: `go-${item.id}`,
      label: item.label,
      keywords: [item.id, item.href.replace("#", "")],
      group: "jump" as const,
      icon: resolveOsIcon(item.icon),
      run: () => scrollToHref(item.href),
    })),
    {
      id: "resume",
      label: loc(ui.palette.actionResume),
      hint: "CV",
      keywords: ["cv", "download", "pdf", "resume"],
      group: "action",
      icon: FileDown,
      run: () => {
        telemetry.track("download_cv", "palette");
        router.push(resumePath[language]);
      },
    },
    {
      id: "theme",
      label: loc(ui.palette.actionTheme),
      keywords: ["dark", "light", "mode", "sang", "toi", "giao dien"],
      group: "action",
      icon: dark ? Sun : Moon,
      run: () => {
        setTheme(dark ? "light" : "dark");
        telemetry.track("theme_change", dark ? "light" : "dark");
      },
    },
    {
      id: "language",
      label: loc(ui.palette.actionLanguage),
      keywords: ["en", "vi", "english", "vietnamese", "tieng viet", "ngon ngu"],
      group: "action",
      icon: Languages,
      run: () => toggleLanguage(),
    },
    {
      id: "copy-email",
      label: loc(ui.contact.copy),
      keywords: ["contact", "mail", "email", "lien he"],
      group: "action",
      icon: Copy,
      run: copyEmail,
    },
  ];

  const openPalette = useCallback(() => setOpen(true), []);

  return { paletteOpen: open, setPaletteOpen: setOpen, openPalette, commands, copyEmail, copied };
}
