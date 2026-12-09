"use client";
import type { ReactNode } from "react";

export function Button({
  children, onClick, disabled, variant = "primary", className = "",
}: { children: ReactNode; onClick?: () => void; disabled?: boolean; variant?: "primary" | "secondary" | "quiet"; className?: string }) {
  const styles = {
    primary: "bg-thread text-white hover:bg-thread-ink disabled:bg-line disabled:text-muted",
    secondary: "bg-ink text-paper hover:bg-thread-ink disabled:bg-line disabled:text-muted",
    quiet: "border border-line bg-card hover:border-ink disabled:text-muted",
  }[variant];
  return (
    <button onClick={onClick} disabled={disabled} className={`rounded-full px-5 py-2.5 font-semibold text-sm transition-colors disabled:cursor-not-allowed ${styles} ${className}`}>
      {children}
    </button>
  );
}

/** Results that come from the chain. Sage = verified by the chain. */
export function ChainPanel({ title, children, tone = "sage" }: { title: string; children: ReactNode; tone?: "sage" | "danger" | "sun" }) {
  const t = {
    sage: "border-sage bg-sage-soft",
    danger: "border-danger bg-danger-soft",
    sun: "border-sun bg-sun-soft",
  }[tone];
  return (
    <div className={`rounded-2xl border-l-4 ${t} p-4 text-sm`}>
      <div className="font-semibold mb-1">{title}</div>
      <div className="whitespace-pre-wrap break-words">{children}</div>
    </div>
  );
}

export function TxHash({ hash }: { hash?: string }) {
  if (!hash) return null;
  return (
    <div className="mt-1 font-mono text-xs text-muted break-all">
      Transaction {hash}
    </div>
  );
}

export function Status({ done, active }: { done: boolean; active: boolean }) {
  if (done) return <span className="rounded-full bg-sage text-white text-xs px-2.5 py-1 font-semibold">Verified on-chain</span>;
  if (active) return <span className="rounded-full bg-sun text-ink text-xs px-2.5 py-1 font-semibold">In progress</span>;
  return <span className="rounded-full bg-line text-muted text-xs px-2.5 py-1 font-semibold">Locked</span>;
}
