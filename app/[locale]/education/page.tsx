import Link from "next/link";
import { PendingNote } from "@/components/PendingNote";
import { SectionHeading } from "@/components/SectionHeading";
import { articles, categories, edu } from "@/lib/education";
import type { Locale } from "@/lib/i18n";

export default async function Education({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale: l } = await params; const e = edu[l];
  return (
    <div className="container-x py-14 md:py-24">
      <SectionHeading level={1} eyebrow={e.eyebrow} title={e.title} lead={e.lead} />
      <nav aria-label={e.cats} className="mt-10 flex flex-wrap gap-2">
        {categories.map((c) => <a key={c.id} href={`#${c.id}`} className="border border-navy/25 px-4 py-2 text-sm transition-colors hover:border-navy hover:bg-navy hover:text-ivory">{c.name[l]}</a>)}
      </nav>
      {categories.map((c, i) => {
        const list = articles.filter((a) => a.category === c.id);
        return (
          <section key={c.id} id={c.id} className="mt-16 scroll-mt-24">
            <h2 className="flex items-baseline gap-4 border-b border-navy/15 pb-3 text-2xl"><span className="text-brass">{`0${i + 1}`}</span>{c.name[l]}</h2>
            {list.length === 0 ? <p className="mt-6 text-stone-600">{e.soon}</p> : (
              <ul className="mt-6 grid gap-6 md:grid-cols-3">
                {list.map((a) => (
                  <li key={a.slug}><Link href={`/${l}/education/${a.slug}`} className="group block h-full border border-navy/15 bg-stone-50 p-6 transition-colors hover:border-brass">
                    <h3 className="text-2xl group-hover:text-brass-deep">{a.title[l]}</h3><p className="mt-3 text-stone-600">{a.summary[l]}</p>
                    <p className="mt-6 flex items-center justify-between text-sm"><span className="border-b border-brass pb-0.5">{e.read}</span>{!a.reviewed && <PendingNote label={e.draft} note="Needs clinical review by Dr. Hassan" />}</p>
                  </Link></li>
                ))}
              </ul>)}
          </section>);
      })}
      <p className="mt-16 max-w-2xl border-t border-navy/15 pt-4 text-sm text-stone-600">{e.note}</p>
    </div>
  );
}
