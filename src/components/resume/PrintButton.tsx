"use client";

import { Printer } from "lucide-react";
import { telemetry } from "@/lib/telemetry";

export function PrintButton({ label }: { label: string }) {
  return (
    <button
      onClick={() => {
        telemetry.track("download_cv", "print_button");
        window.print();
      }}
      className="ml-2 inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2.5 text-on-accent hover:opacity-90"
    >
      <Printer className="size-4" aria-hidden="true" />
      {label}
    </button>
  );
}
