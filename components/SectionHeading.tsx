export function SectionHeading({ index, eyebrow, title, lead, invert, level = 2 }: { level?: 1 | 2; index?: string; eyebrow?: string; title: string; lead?: string; invert?: boolean }) {
  const H = level === 1 ? "h1" : "h2";
  return (
    <header className="max-w-2xl">
      <p className="eyebrow flex items-center gap-4">{index && <span className="font-serif text-2xl normal-case tracking-normal text-brass">{index}</span>}{eyebrow}</p>
      <H className={`mt-4 text-4xl md:text-5xl leading-[1.08] ${invert ? "text-ivory" : ""}`}>{title}</H>
      {lead && <p className={`mt-5 text-lg ${invert ? "text-ivory/75" : "text-stone-600"}`}>{lead}</p>}
    </header>
  );
}
