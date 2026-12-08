import { Button } from "@/components/Button";
import { PendingNote } from "@/components/PendingNote";
import { SectionHeading } from "@/components/SectionHeading";
import { testi, testimonials } from "@/lib/education";
import type { Locale } from "@/lib/i18n";

export default async function Testimonials({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale: l } = await params; const x = testi[l];
  const approved = testimonials.filter((t) => t.consent);
  return (
    <div className="container-x py-14 md:py-24">
      <SectionHeading level={1} eyebrow={x.eyebrow} title={x.title} lead={x.lead} />
      {approved.length > 0 ? (
        <ul className="mt-12 grid gap-6 md:grid-cols-2">
          {approved.map((t) => <li key={t.id} className="border border-navy/15 p-8"><blockquote className="font-serif text-2xl leading-snug">{t.quote[l]}</blockquote><p className="mt-6 text-sm text-stone-600">{t.initials} · {t.treatment[l]}</p></li>)}
        </ul>
      ) : (
        <>
          <p className="mt-12 border-y border-navy/15 py-10 text-center font-serif text-2xl md:text-3xl">{x.empty}</p>
          <div className="mt-12"><p className="eyebrow mb-4">{x.tpl}</p>
            <ul className="grid gap-6 md:grid-cols-2" aria-hidden>
              {[1, 2].map((n) => (
                <li key={n} className="border border-dashed border-brass-deep/50 bg-stone-50 p-8">
                  <p className="font-serif text-xl text-stone-400">“ {x.quote} ”</p>
                  <div className="mt-6 space-y-1 text-sm text-stone-600"><p>{x.name} · {x.treat}</p><p><PendingNote label={x.consent} note="Real testimonials are published only with written consent" /></p></div>
                </li>))}
            </ul></div>
        </>
      )}
      <p className="mt-12 max-w-2xl text-sm text-stone-600">{x.note}</p>
      <p className="mt-8"><Button href={`/${l}/contact`}>{x.cta}</Button></p>
    </div>
  );
}
