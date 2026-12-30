"use client";

import React, { useEffect } from "react";
import { useLanguage } from "@/hooks/useLanguage";
import { useTelemetry } from "@/hooks/useTelemetry";
import { formatDate } from "@/lib/utils";
import {
  ShieldCheck,
  Trash2,
  Lock,
  CheckCircle2,
  X,
  Clock,
} from "lucide-react";

interface PrivacyTelemetryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PrivacyTelemetryDrawer({ isOpen, onClose }: PrivacyTelemetryDrawerProps) {
  const { isVi } = useLanguage();
  const { events, isOptedOut, toggleOptOut, clearEvents } = useTelemetry();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Slide-over Glass Drawer */}
      <div className="relative w-full max-w-md h-full bg-ground border-l border-line p-6 flex flex-col justify-between shadow-2xl z-10 animate-in slide-in-from-right duration-300">
        {/* Header */}
        <div className="space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-line">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-5 h-5 text-accent" />
              <h3 className="text-base font-bold text-ink">
                {isVi ? "Quyền riêng tư" : "Privacy"}
              </h3>
            </div>
            <button
              onClick={onClose}
              aria-label={isVi ? "Đóng" : "Close"}
              className="p-1.5 rounded-lg text-muted hover:text-ink hover:bg-panel transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Privacy Principles Banner */}
          <div className="p-3.5 rounded-lg bg-panel border text-xs text-muted space-y-2">
            <div className="font-bold text-ink flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5" />
              <span>{isVi ? "Trang này không gửi dữ liệu của bạn đi đâu" : "This site sends your data nowhere"}</span>
            </div>
            <ul className="space-y-1 text-xs text-muted">
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3 h-3 text-accent shrink-0" />
                <span>{isVi ? "Không dùng cookie của bên thứ 3" : "Zero third-party cookies"}</span>
              </li>
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3 h-3 text-accent shrink-0" />
                <span>{isVi ? "Không thu thập IP hoặc dấu vân tay thiết bị" : "No IP address or fingerprint logging"}</span>
              </li>
              <li className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3 h-3 text-accent shrink-0" />
                <span>{isVi ? "Nhật ký bên dưới chỉ lưu trong trình duyệt của bạn" : "The log below is stored only in your browser"}</span>
              </li>
            </ul>
          </div>

          {/* Opt-out Control */}
          <div className="p-3.5 rounded-lg bg-panel border border-line flex items-center justify-between">
            <div>
              <div className="text-xs font-semibold text-ink">
                {isVi ? "Nhật ký tương tác" : "Interaction log"}
              </div>
              <div className="text-xs text-muted">
                {isOptedOut
                  ? (isVi ? "Đã tắt" : "Off")
                  : (isVi ? "Đang bật" : "On")}
              </div>
            </div>

            <button
              onClick={toggleOptOut}
              role="switch"
              aria-checked={!isOptedOut}
              aria-label={isVi ? "Nhật ký tương tác" : "Interaction log"}
              className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out ${
                !isOptedOut ? "bg-accent" : "bg-muted"
              }`}
            >
              <span
                className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                  !isOptedOut ? "translate-x-5" : "translate-x-0"
                }`}
              />
            </button>
          </div>
        </div>

        {/* Live Event Stream */}
        <div className="flex-1 my-4 overflow-y-auto space-y-2 pr-1">
          <div className="flex items-center justify-between text-xs text-muted pb-1">
            <span>{isVi ? "Tương tác đã ghi" : "Recorded interactions"}</span>
            <span>{events.length} {isVi ? "sự kiện" : "events"}</span>
          </div>

          {events.length === 0 ? (
            <div className="p-8 text-center text-xs text-muted italic">
              {isOptedOut
                ? (isVi ? "Nhật ký đang tắt, không có gì được ghi." : "The log is off, so nothing is recorded.")
                : (isVi ? "Chưa có sự kiện tương tác nào trong phiên này." : "No session events recorded yet.")}
            </div>
          ) : (
            events.map((evt) => (
              <div
                key={evt.id}
                className="p-2.5 rounded-lg bg-panel border border-line text-xs space-y-1"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="text-ink font-bold">{evt.type}</span>
                  <span className="text-muted flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {formatDate(evt.timestamp)}
                  </span>
                </div>
                {evt.target && (
                  <div className="text-muted text-xs truncate">
                    Target: <span className="text-ink">{evt.target}</span>
                  </div>
                )}
              </div>
            ))
          )}
        </div>

        {/* Footer Actions */}
        <div className="pt-3 border-t border-line flex items-center justify-between gap-2">
          <button
            onClick={clearEvents}
            className="inline-flex items-center gap-2 rounded-md border border-line px-4 py-2 text-xs font-semibold text-muted transition-colors hover:border-rose-500/60 hover:text-rose-500 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            {isVi ? "Xóa nhật ký" : "Clear log"}
          </button>

          <button
            onClick={onClose}
            className="rounded-md bg-accent px-4 py-2 text-xs font-semibold text-on-accent cursor-pointer"
          >
            {isVi ? "Đóng" : "Close"}
          </button>
        </div>
      </div>
    </div>
  );
}
