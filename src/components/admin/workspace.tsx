"use client";

import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export function GlassCard({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div
      className={cn(
        "rounded-[19.2px] border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="font-sans text-sm font-medium text-almost-white">{label}</span>
      {children}
      {hint && <span className="mt-1 block font-sans text-xs text-steel">{hint}</span>}
    </label>
  );
}

export const inputClass =
  "mt-1 block w-full rounded-[6px] border border-white/15 bg-transparent px-3 py-2 font-sans text-sm text-almost-white placeholder:text-ash focus:border-signal-violet/60 focus:outline-none focus:ring-1 focus:ring-signal-violet/40";

export function PrimaryButton({
  children,
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type={props.type ?? "button"}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full bg-signal-violet px-5 py-2.5 font-sans text-sm font-medium text-almost-white transition-all hover:shadow-[0_0_20px_rgba(175,80,255,0.4)] disabled:opacity-50",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function GhostButton({
  children,
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type={props.type ?? "button"}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-4 py-2 font-sans text-sm text-almost-white transition-colors hover:border-white/30",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export function formatCurrency(value?: number) {
  return value == null ? "—" : inr.format(value);
}

export function formatDate(ts?: number) {
  if (!ts) return "—";
  return new Date(ts).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function formatDateShort(ts?: number) {
  if (!ts) return "—";
  return new Date(ts).toLocaleDateString("en-IN", { day: "numeric", month: "short" });
}

export function statusBadge(status: string) {
  const map: Record<string, string> = {
    NEW: "text-sky-300 border-sky-500/30 bg-sky-500/10",
    CONTACTED: "text-amber-300 border-amber-500/30 bg-amber-500/10",
    QUALIFIED: "text-emerald-300 border-emerald-500/30 bg-emerald-500/10",
    LOST: "text-rose-300 border-rose-500/30 bg-rose-500/10",
    PROPOSAL: "text-violet-300 border-violet-500/30 bg-violet-500/10",
    WON: "text-emerald-300 border-emerald-500/30 bg-emerald-500/10",
    DRAFT: "text-ash border-white/15",
    SENT: "text-amber-300 border-amber-500/30 bg-amber-500/10",
    PAID: "text-emerald-300 border-emerald-500/30 bg-emerald-500/10",
    TODO: "text-ash border-white/15",
    IN_PROGRESS: "text-amber-300 border-amber-500/30 bg-amber-500/10",
    DONE: "text-emerald-300 border-emerald-500/30 bg-emerald-500/10",
  };
  return cn(
    "shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider",
    map[status] ?? "text-ash border-white/15",
  );
}
