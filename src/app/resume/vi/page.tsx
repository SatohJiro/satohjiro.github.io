import type { Metadata } from "next";
import { ResumeDocument } from "@/components/resume/ResumeDocument";
import { resumePath, siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "CV",
  description: siteConfig.vietnameseDescription,
  alternates: { canonical: resumePath.vi, languages: { en: resumePath.en, vi: resumePath.vi } },
};

export default function VietnameseResumePage() {
  return <ResumeDocument lang="vi" />;
}
