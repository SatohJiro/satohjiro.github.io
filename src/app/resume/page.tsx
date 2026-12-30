import type { Metadata } from "next";
import { OldLinkRedirect } from "@/components/resume/OldLinkRedirect";
import { ResumeDocument } from "@/components/resume/ResumeDocument";
import { resumePath } from "@/config/site";

export const metadata: Metadata = {
  title: "Resume",
  alternates: { canonical: resumePath.en, languages: { en: resumePath.en, vi: resumePath.vi } },
};

export default function ResumePage() {
  return (
    <>
      <OldLinkRedirect />
      <ResumeDocument lang="en" />
    </>
  );
}
