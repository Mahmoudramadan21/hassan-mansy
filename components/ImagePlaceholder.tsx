/** Clearly labelled frame used until real, approved photography is supplied. */
export function ImagePlaceholder({ label, ratio = "aspect-[4/3]" }: { label: string; ratio?: string }) {
  return <div className={`${ratio} flex items-end border border-dashed border-brass-deep/50 bg-stone-50 p-4 text-xs uppercase tracking-eyebrow text-stone-600`}>{label}</div>;
}
