"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { CornerDownLeft } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import { ui } from "@/data/ui-content";
import { filterOsCommands, type OsCommandDef } from "@/lib/os-commands";
import type { LucideIcon } from "lucide-react";
import { telemetry } from "@/lib/telemetry";

export interface PaletteCommand extends OsCommandDef {
  run: () => void;
  group: "jump" | "action";
  icon: LucideIcon;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  commands: PaletteCommand[];
}

export function CommandPalette({ open, onClose, commands }: CommandPaletteProps) {
  const { language, isVi } = useLanguage();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const t = ui.palette;

  const filtered = useMemo(() => {
    const defs = filterOsCommands(commands, query);
    const byId = new Map(commands.map((c) => [c.id, c]));
    return defs.map((d) => byId.get(d.id)).filter((c): c is PaletteCommand => Boolean(c));
  }, [commands, query]);

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 40);
    return () => window.clearTimeout(timer);
  }, [open]);

  const handleQueryChange = (value: string) => {
    setQuery(value);
    setActiveIndex(0);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((i) =>
          filtered.length ? (i - 1 + filtered.length) % filtered.length : 0,
        );
      } else if (e.key === "Enter") {
        const cmd = filtered[activeIndex];
        if (cmd) {
          telemetry.track("click", `palette_${cmd.id}`);
          cmd.run();
          onClose();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, filtered, activeIndex, onClose]);

  if (!open) return null;

  const renderGroup = (group: "jump" | "action") => {
    const items = filtered.filter((c) => c.group === group);
    if (items.length === 0) return null;
    const title = isVi
      ? group === "jump" ? t.groupJump.vi : t.groupAction.vi
      : group === "jump" ? t.groupJump.en : t.groupAction.en;
    return (
      <div key={group}>
        <div className="px-4 pb-1 pt-3 text-xs text-muted">
          {title}
        </div>
        {items.map((cmd) => {
          const globalIdx = filtered.indexOf(cmd);
          const isActive = globalIdx === activeIndex;
          const Icon = cmd.icon;
          return (
            <button
              key={cmd.id}
              onMouseEnter={() => setActiveIndex(globalIdx)}
              onClick={() => {
                telemetry.track("click", `palette_${cmd.id}`);
                cmd.run();
                onClose();
              }}
              className={`flex w-full cursor-pointer items-center gap-3 px-4 py-2.5 text-left transition-colors ${
                isActive
                  ? "bg-accent text-on-accent"
                  : "text-ink hover:bg-panel"
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span className="flex-1 text-sm font-medium">
                {language === "vi" ? cmd.label.vi : cmd.label.en}
              </span>
              {cmd.hint && (
                <kbd
                  className={`rounded border px-1.5 text-xs ${
                    isActive
                      ? "border-on-accent"
                      : "border-line text-muted"
                  }`}
                >
                  {cmd.hint}
                </kbd>
              )}
            </button>
          );
        })}
      </div>
    );
  };

  return (
    <div
      className="fixed inset-0 z-[90] flex items-start justify-center bg-black/50 px-4 pt-[14vh]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={isVi ? t.placeholder.vi : t.placeholder.en}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-lg border bg-ground shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 border-b border-line px-4">
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => handleQueryChange(e.target.value)}
            placeholder={isVi ? t.placeholder.vi : t.placeholder.en}
            className="h-12 w-full bg-transparent text-sm text-ink outline-none placeholder:text-muted"
            aria-label={isVi ? t.placeholder.vi : t.placeholder.en}
          />
          <kbd className="shrink-0 rounded border border-line px-1.5 text-xs text-muted">
            esc
          </kbd>
        </div>
        <div className="max-h-[46vh] overflow-y-auto py-1">
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center text-sm text-muted">
              {isVi ? t.empty.vi : t.empty.en}
            </div>
          ) : (
            <>
              {renderGroup("jump")}
              {renderGroup("action")}
            </>
          )}
        </div>
        <div className="flex items-center gap-4 border-t border-line px-4 py-2.5 text-xs text-muted">
          <span className="flex items-center gap-1">
            <CornerDownLeft className="h-3 w-3" /> {isVi ? ui.palette.select.vi : ui.palette.select.en}
          </span>
          <span>↑↓ {isVi ? ui.palette.navigate.vi : ui.palette.navigate.en}</span>
          <span className="ml-auto">⌘K</span>
        </div>
      </div>
    </div>
  );
}
