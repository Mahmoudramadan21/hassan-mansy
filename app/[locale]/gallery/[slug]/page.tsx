import Link from "next/link";
import { notFound } from "next/navigation";
import { BeforeAfter } from "@/components/BeforeAfter";
import { Button } from "@/components/Button";
import { PendingNote } from "@/components/PendingNote";
import { cases, gal } from "@/lib/cases";
import { services } from "@/lib/content";
import { locales, ui, type Locale } from "@/lib/i18n";
import { site, waLink } from "@/lib/site";

export const generateStaticParams = () => locales.flatMap((locale) => cases.map((c) => ({ locale, slug: c.slug })));

export default async function CasePage({ params }: { params: Promise<{ locale: Locale; slug: string }> }) {
  const { locale: l, slug } = await params; const g = gal[l]; const t = ui[l];
  const idx = cases.findIndex((c) => c.slug === slug); if (idx < 0) notFound();
  const c = cases[idx]; const svc = services.find((s) => s.slug === c.service)!;
  const body = [c.concern, c.objectives, c.procedures, c.outcome];
  const wa = waLink(`Hello Dr. Hassan, I would like to ask about: ${svc.name.en}`);
  return (
    <div className="container-x py-14 md:py-24">
      <Link href={`/${l}/gallery`} className="text-sm text-stone-600 hover:text-navy"><span aria-hidden className="inline-block rtl:rotate-180">←</span> {g.back}</Link>
      <p className="eyebrow mt-8">{svc.name[l]}</p>
      <h1 className="mt-3 text-5xl md:text-6xl">{g.case} 0{idx + 1}</h1>
      <div className="mt-10 grid gap-12 md:grid-cols-[1.2fr_0.8fr]">
        <div><BeforeAfter before={c.consent ? c.before : null} after={c.consent ? c.after : null} beforeLabel={g.before} afterLabel={g.after} hint={g.drag} placeholder={g.img} ratio="aspect-[4/3]" /><p className="mt-3 text-xs text-stone-600">{g.drag}</p></div>
        <dl className="space-y-6">
          {g.fields.map((f, i) => (
            <div key={f} className="border-t border-navy/15 pt-4"><dt className="font-serif text-xl">{f}</dt>
              <dd className="mt-2 text-stone-600">{body[i] ? body[i]![l] : <PendingNote label={g.pending} note="Written description to be supplied and approved by Dr. Hassan" />}</dd></div>
          ))}
          <div className="border-t border-navy/15 pt-4"><dt className="font-serif text-xl">{g.consent}</dt><dd className="mt-2 text-stone-600">{c.consent ? g.consentYes : g.consentNo}</dd></div>
        </dl>
      </div>
      <p className="mt-12 max-w-2xl text-sm text-stone-600">{g.note}</p>
      <div className="mt-8"><Button href={wa ?? `/${l}/contact?service=${c.service}`} external={!!wa}>{g.ask}</Button>{!wa && <p className="mt-4"><PendingNote label={t.pendingWa} note={site.whatsapp.note} /></p>}</div>
    </div>
  );
}
