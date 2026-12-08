"use client";
import { useState } from "react";
type P = { before: string | null; after: string | null; beforeLabel: string; afterLabel: string; hint: string; placeholder?: string; ratio?: string; interactive?: boolean };
/** Drag/keyboard comparison. Stays LTR in both languages so "before" is always the left side. */
export function BeforeAfter({ before, after, beforeLabel, afterLabel, hint, placeholder, ratio = "aspect-[4/3]", interactive = true }: P) {
  const [pos, setPos] = useState(50);
  const Side = ({ src, label, tint }: { src: string | null; label: string; tint: string }) =>
    src ? <img src={src} alt={label} className="h-full w-full object-cover" draggable={false} />
        : <div className={`flex h-full w-full items-end p-3 text-xs uppercase tracking-eyebrow text-stone-600 ${tint}`}>{placeholder ?? ""}</div>;
  return (
    <div dir="ltr" className={`relative ${ratio} w-full select-none overflow-hidden border border-navy/15 bg-stone-50`}>
      <div className="absolute inset-0"><Side src={after} label={afterLabel} tint="bg-stone-200" /></div>
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}><Side src={before} label={beforeLabel} tint="bg-stone-50" /></div>
      <span className="absolute start-3 top-3 bg-navy/85 px-2 py-1 text-[11px] uppercase tracking-eyebrow text-ivory">{beforeLabel}</span>
      <span className="absolute end-3 top-3 bg-navy/85 px-2 py-1 text-[11px] uppercase tracking-eyebrow text-ivory">{afterLabel}</span>
      {interactive && <input type="range" min={0} max={100} value={pos} onChange={(e) => setPos(+e.target.value)} aria-label={hint}
        className="peer absolute inset-0 z-10 h-full w-full cursor-ew-resize opacity-0" />}
      <div aria-hidden className="pointer-events-none absolute inset-y-0 w-px bg-brass peer-focus-visible:w-0.5" style={{ left: `${pos}%` }}>
        {interactive && <span className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-brass bg-ivory text-xs text-navy peer-focus-visible:ring-2">↔</span>}
      </div>
    </div>
  );
}
