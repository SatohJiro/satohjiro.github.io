"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { CommandPalette } from "@/components/editorial/CommandPalette";
import { Footer } from "@/components/layout/Footer";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { Hero } from "@/components/sections/Hero";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { WorkSection } from "@/components/sections/WorkSection";
import { ui } from "@/data/ui-content";
import { useLanguage } from "@/hooks/useLanguage";
import { usePaletteCommands } from "@/hooks/usePaletteCommands";
import { telemetry } from "@/lib/telemetry";

const PrivacyTelemetryDrawer = dynamic(
  () => import("@/components/analytics/PrivacyTelemetryDrawer").then((mod) => mod.PrivacyTelemetryDrawer),
  { ssr: false }
);

export default function HomePage() {
  const { t } = useLanguage();
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const { paletteOpen, setPaletteOpen, openPalette, commands, copyEmail, copied } = usePaletteCommands();

  useEffect(() => {
    telemetry.track("page_view", "homepage");
  }, []);

  return (
    <>
      <a href="#main" className="sr-only z-50 rounded-md bg-accent px-4 py-2 text-on-accent focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        {t(ui.skipToContent)}
      </a>
      <SiteHeader onOpenPalette={openPalette} />
      <main id="main">
        <Hero />
        <WorkSection />
        <ExperienceSection />
        <SkillsSection />
        <AboutSection />
        <ContactSection onCopyEmail={copyEmail} copied={copied} />
      </main>
      <Footer onOpenPrivacy={() => setPrivacyOpen(true)} />

      <CommandPalette
        key={paletteOpen ? "palette-open" : "palette-closed"}
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        commands={commands}
      />
      <div role="status" className={copied ? "fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-md bg-ink px-5 py-3 text-sm text-ground" : "sr-only"}>
        {copied ? t(ui.contact.copied) : ""}
      </div>
      <PrivacyTelemetryDrawer isOpen={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </>
  );
}
