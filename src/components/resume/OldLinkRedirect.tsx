"use client";

import { useEffect } from "react";
import { resumePath } from "@/config/site";

/** Keeps links shared as /resume?lang=vi working. */
export function OldLinkRedirect() {
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("lang") === "vi") window.location.replace(resumePath.vi);
  }, []);
  return null;
}
