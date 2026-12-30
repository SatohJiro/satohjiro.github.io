"use client";

import { Check, Copy, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { contact } from "@/data/portfolio-content";
import { ui } from "@/data/ui-content";
import { useLanguage } from "@/hooks/useLanguage";
import { GithubIcon, LinkedinIcon } from "../icons/BrandIcons";

const links = [
  { href: siteConfig.links.phone, label: contact.phone, Icon: Phone },
  { href: contact.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
  { href: contact.github, label: "GitHub", Icon: GithubIcon },
];

export function ContactSection({ onCopyEmail, copied }: { onCopyEmail: () => void; copied: boolean }) {
  const { t } = useLanguage();

  return (
    <section id="contact" className="bg-accent text-on-accent">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <h2 className="text-3xl font-semibold tracking-[-0.025em] sm:text-5xl">{t(ui.contact.title)}</h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed">{t(ui.contact.intro)}</p>
        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
          <a href={siteConfig.links.email} className="break-all text-xl font-medium underline decoration-1 underline-offset-8 outline-offset-8 outline-on-accent hover:decoration-2 sm:text-3xl">
            {contact.email}
          </a>
          <button onClick={onCopyEmail} className="inline-flex items-center gap-2 rounded-md border border-on-accent px-4 py-2.5 text-sm font-medium outline-on-accent hover:bg-on-accent hover:text-accent">
            {copied ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
            {t(copied ? ui.contact.copied : ui.contact.copy)}
          </button>
        </div>
        <ul className="mt-10 flex flex-wrap gap-x-10 gap-y-3">
          {links.map(({ href, label, Icon }) => (
            <li key={href}>
              <a
                href={href}
                {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="inline-flex items-center gap-2.5 py-1.5 outline-on-accent underline-offset-4 hover:underline"
              >
                <Icon className="size-4" aria-hidden="true" />
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
