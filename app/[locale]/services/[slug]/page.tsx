import { notFound } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/Button";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { PendingNote } from "@/components/PendingNote";
import { services } from "@/lib/content";
import { locales, ui, type Locale } from "@/lib/i18n";
import { detail, svcUi } from "@/lib/pages";
import { site, waLink } from "@/lib/site";

export const generateStaticParams = () => locales.flatMap((locale) => services.map((s) => ({ locale, slug: s.slug })));

export default async function ServiceDetail({ params }: { params: Promise<{ locale: Locale; slug: string }> }) {
  const { locale: l, slug } = await params;
  const s = services.find((x) => x.slug === slug); if (!s) notFound();
  const d = detail[slug][l]; const u = svcUi[l]; const t = ui[l];
  const wa = waLink(`Hello Dr. Hassan, I would like to ask about: ${s.name.en}`);
  const List = ({ title, items }: { title: string; items: readonly string[] }) => (
    <div><h2 className="border-b border-brass pb-2 text-2xl">{title}</h2><ul className="mt-4 space-y-3">{items.map((i) => <li key={i} className="flex gap-3 text-stone-600"><span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brass" />{i}</li>)}</ul></div>
  );
  return (
    <div className="container-x py-14 md:py-24">
      <Link href={`/${l}/services`} className="text-sm text-stone-600 hover:text-navy"><span aria-hidden className="inline-block rtl:rotate-180">←</span> {u.all}</Link>
      <div className="mt-8 grid gap-12 md:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="eyebrow">{u.eyebrow}</p>
          <h1 className="mt-4 text-5xl md:text-6xl">{s.name[l]}</h1>
          <p className="mt-6 max-w-xl text-lg text-stone-600">{d.intro}</p>
          <div className="mt-10 grid gap-10 sm:grid-cols-2"><List title={u.benefits} items={d.benefits} /><List title={u.consider} items={d.consider} /></div>
          <div className="mt-12"><Button href={wa ?? `/${l}/contact?service=${slug}`} external={!!wa}>{wa ? t.whatsapp : t.book}</Button>
            {!wa && <p className="mt-4"><PendingNote label={t.pendingWa} note={site.whatsapp.note} /></p>}</div>
          <p className="mt-10 max-w-xl border-t border-navy/15 pt-4 text-sm text-stone-600">{u.note}</p>
        </div>
        <ImagePlaceholder label={u.img} ratio="aspect-[4/5]" />
      </div>
    </div>
  );
}
