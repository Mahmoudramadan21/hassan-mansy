/** Visible marker for content awaiting client confirmation. Never shown as fact. */
export function PendingNote({ label, note }: { label: string; note: string }) {
  return (
    <span className="inline-flex items-center gap-2 border border-dashed border-brass-deep/60 bg-brass/10 px-2.5 py-1 text-xs text-brass-deep" title={note}>
      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-brass" />{label}
    </span>
  );
}
