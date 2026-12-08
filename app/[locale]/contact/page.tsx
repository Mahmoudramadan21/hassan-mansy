import { BookingForm } from "@/components/BookingForm";
import { PendingNote } from "@/components/PendingNote";
import { SectionHeading } from "@/components/SectionHeading";
import { ct } from "@/lib/contact";
import { services } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

export default async function Contact({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale: l } = await params; const t = ct[l];
  const wa = site.whatsapp.confirmed ? site.whatsapp.value : null;
  const h = "border-b border-navy/15 pb-2 font-serif text-xl";
  return (
    <div className="container-x py-14 md:py-24">
      <SectionHeading level={1} eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
      <div className="mt-14 grid gap-14 md:grid-cols-[1.1fr_0.9fr]">
        <BookingForm locale={l} waNumber={wa} services={services.map((s) => ({ slug: s.slug, name: s.name[l] }))} />
        <aside className="space-y-10">
          <section><h2 className={h}>{t.direct}</h2>
            <ul className="mt-4 space-y-2">
              <li><a href={`tel:${site.phone.tel}`} dir="ltr" className="inline-block border-b border-brass">{site.phone.display}</a></li>
              <li><a href={`mailto:${site.email}`} className="border-b border-brass">{site.email}</a></li></ul></section>
          <section><h2 className={h}>{t.location}</h2>
            <p className="mt-4">{site.city[l]}</p><p className="mt-2 text-sm text-stone-600">{t.locNote}</p>
            <p className="mt-3 flex flex-wrap gap-2"><PendingNote label={t.pAddress} note={site.address.note} /><PendingNote label={t.pHours} note={site.hours.note} /></p></section>
          <section><h2 className={h}>{t.social}</h2>
            <ul className="mt-4 space-y-2">
              <li><a href={site.social.facebook} target="_blank" rel="noopener noreferrer" className="border-b border-brass">Facebook</a></li>
              <li className="flex flex-wrap items-center gap-2">Instagram <PendingNote label={t.pSocial} note={site.social.instagram.note} /></li>
              <li className="flex flex-wrap items-center gap-2">TikTok <PendingNote label={t.pSocial} note={site.social.tiktok.note} /></li></ul></section>
        </aside>
      </div>
    </div>
  );
}
