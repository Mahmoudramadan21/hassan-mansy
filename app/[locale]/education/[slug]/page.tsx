import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/Button";
import { PendingNote } from "@/components/PendingNote";
import { articles, categories, edu } from "@/lib/education";
import { locales, ui, type Locale } from "@/lib/i18n";
import { site, waLink } from "@/lib/site";

export const generateStaticParams = () => locales.flatMap((locale) => articles.map((a) => ({ locale, slug: a.slug })));

export default async function Article({ params }: { params: Promise<{ locale: Locale; slug: string }> }) {
  const { locale: l, slug } = await params; const e = edu[l]; const t = ui[l];
  const a = articles.find((x) => x.slug === slug); if (!a) notFound();
  const cat = categories.find((c) => c.id === a.category)!;
  const wa = waLink("Hello Dr. Hassan, I would like to book an appointment.");
  return (
    <article className="container-x py-14 md:py-24">
      <Link href={`/${l}/education`} className="text-sm text-stone-600 hover:text-navy"><span aria-hidden className="inline-block rtl:rotate-180">←</span> {e.back}</Link>
      <div className="mx-auto mt-8 max-w-2xl">
        <p className="eyebrow">{cat.name[l]}</p>
        <h1 className="mt-4 text-4xl leading-tight md:text-5xl">{a.title[l]}</h1>
        <p className="mt-5 text-xl text-stone-600">{a.summary[l]}</p>
        {!a.reviewed && <p className="mt-5"><PendingNote label={e.draft} note="Needs clinical review by Dr. Hassan" /></p>}
        <div className="mt-10 space-y-5 text-lg leading-8">{a.body[l].map((p) => <p key={p}>{p}</p>)}</div>
        <p className="mt-12 border-t border-navy/15 pt-4 text-sm text-stone-600">{e.note}</p>
        <div className="mt-8"><Button href={wa ?? `/${l}/contact`} external={!!wa}>{wa ? t.whatsapp : e.ask}</Button>{!wa && <p className="mt-4"><PendingNote label={t.pendingWa} note={site.whatsapp.note} /></p>}</div>
      </div>
    </article>
  );
}
