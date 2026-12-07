"use client";

import { Fragment } from "react";

/** Renders `inline code` spans from the question bank text. */
export function Md({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`)/g);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith("`") && p.endsWith("`") ? <code key={i}>{p.slice(1, -1)}</code> : <Fragment key={i}>{p}</Fragment>,
      )}
    </>
  );
}

export function Bar({ value, ok }: { value: number; ok?: boolean }) {
  const w = Math.max(0, Math.min(100, Math.round(value * 100)));
  return (
    <div className={`bar${ok ? " ok" : ""}`} role="progressbar" aria-valuenow={w} aria-valuemin={0} aria-valuemax={100}>
      <i style={{ width: `${w}%` }} />
    </div>
  );
}

export function Ring({ value, size = 120, stroke = 10, label }: { value: number; size?: number; stroke?: number; label?: string }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const v = Math.max(0, Math.min(1, value));
  return (
    <svg className="ring" width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-label={label}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--zone)" strokeWidth={stroke} />
      {v > 0 && <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="var(--co2)"
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={`${c * v} ${c}`}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
        style={{ transition: "stroke-dasharray .5s" }}
      />}
    </svg>
  );
}

export const LEVEL_NAME: Record<string, string> = { B: "Beginner", I: "Intermediate", A: "Advanced" };

export function LevelTag({ level }: { level: string }) {
  return <span className={`tag lv${level}`}>{LEVEL_NAME[level] ?? level}</span>;
}
