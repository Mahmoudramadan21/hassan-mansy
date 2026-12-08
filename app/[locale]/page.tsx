import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/Button";
import { SectionHeading } from "@/components/SectionHeading";
import { PendingNote } from "@/components/PendingNote";
import { ui, type Locale } from "@/lib/i18n";
import { home, services } from "@/lib/content";
import { site, waLink } from "@/lib/site";

const Arrow = () => <span aria-hidden className="inline-block rtl:rotate-180">→</span>;

export default async function Home({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale: l } = await params; const t = ui[l]; const c = home[l];
  const wa = waLink("Hello Dr. Hassan, I would like to book an appointment.");
  const bookHref = wa ?? `/${l}/contact`;
  return (
    <>
      {/* 01 Hero */}
      <section className="container-x grid items-center gap-14 pb-16 pt-12 md:grid-cols-[1.1fr_0.9fr] md:pb-24 md:pt-20">
        <div>
          <p className="eyebrow">{site.title[l]}</p>
          <h1 className="mt-5 text-[2.9rem] leading-[1.04] md:text-7xl">{site.tagline[l]}</h1>
          <p className="mt-6 max-w-md text-lg text-stone-600">{c.intro}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button href={bookHref} external={!!wa}>{wa ? t.whatsapp : t.book}</Button>
            <Button href={`/${l}/services`} variant="ghost">{c.servicesEyebrow}</Button>
          </div>
          {!wa && <p className="mt-4"><PendingNote label={t.pendingWa} note={site.whatsapp.note} /></p>}
        </div>
        <div className="relative mx-auto w-full max-w-md md:max-w-none">
          <div aria-hidden className="absolute inset-0 translate-x-4 translate-y-4 border border-brass rtl:-translate-x-4" />
          <div className="relative aspect-[4/5] overflow-hidden bg-stone-50">
            <Image src="/images/dr-hassan-portrait.png" alt={site.name[l]} fill priority sizes="(min-width:768px) 40vw, 90vw" className="object-cover [object-position:50%_30%]" />
          </div>
        </div>
      </section>

      {/* 02 Positioning */}
      <section className="border-y border-navy/10 bg-stone-50">
        <div className="container-x grid gap-12 py-20 md:grid-cols-[1fr_1.2fr] md:py-28">
          <div><p className="eyebrow">{c.statementEyebrow}</p><h2 className="mt-4 text-3xl leading-tight md:text-4xl">{c.statement}</h2></div>
          <dl className="grid gap-8 sm:grid-cols-3">
            {c.values.map(([k, v], i) => (
              <div key={k} className="border-t border-brass pt-4"><dt className="font-serif text-xl">{`0${i + 1}`} · {k}</dt><dd className="mt-2 text-sm text-stone-600">{v}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      {/* 03 Services */}
      <section className="container-x py-20 md:py-28">
        <SectionHeading index="01" eyebrow={c.servicesEyebrow} title={c.servicesTitle} />
        <ul className="mt-12 border-t border-navy/15">
          {services.map((s, i) => (
            <li key={s.slug} className="border-b border-navy/15">
              <Link href={`/${l}/services/${s.slug}`} className="group grid items-baseline gap-2 py-6 md:grid-cols-[4rem_1fr_1.4fr_2rem] md:gap-6">
                <span className="font-serif text-brass">{`0${i + 1}`}</span>
                <span className="font-serif text-2xl transition-colors group-hover:text-brass-deep">{s.name[l]}</span>
                <span className="text-stone-600">{s.text[l]}</span>
                <span className="hidden text-brass-deep transition-transform group-hover:translate-x-1 md:block rtl:group-hover:-translate-x-1"><Arrow /></span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-8"><Link href={`/${l}/services`} className="border-b border-brass pb-1 text-sm font-medium">{c.all} <Arrow /></Link></p>
      </section>

      {/* 04 Selected cases (placeholders only) */}
      <section className="bg-navy py-20 text-ivory md:py-28">
        <div className="container-x">
          <SectionHeading index="02" eyebrow={c.casesEyebrow} title={c.casesTitle} lead={c.casesLead} invert />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <figure key={n} className="border border-ivory/20">
                <div className="grid aspect-[4/3] grid-cols-2 divide-x divide-ivory/20 rtl:divide-x-reverse">
                  {[c.before, c.after].map((x) => <div key={x} className="flex items-end bg-ivory/5 p-3 text-xs uppercase tracking-eyebrow text-ivory/60">{x}</div>)}
                </div>
                <figcaption className="flex items-center justify-between p-4 text-sm"><span>{`0${n}`}</span><PendingNote label={c.sample} note="Placeholder until real, consented case images are supplied" /></figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-10"><Button href={`/${l}/gallery`} variant="ghost-light">{c.viewGallery}</Button></p>
        </div>
      </section>

      {/* 05 Why */}
      <section className="container-x py-20 md:py-28">
        <SectionHeading index="03" eyebrow={c.whyEyebrow} title={c.whyTitle} />
        <div className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2">
          {c.why.map(([k, v]) => <div key={k} className="border-t border-navy/15 pt-5"><h3 className="text-2xl">{k}</h3><p className="mt-2 max-w-md text-stone-600">{v}</p></div>)}
        </div>
        <p className="mt-8"><PendingNote label={c.draft} note="Wording is drafted from the brand values; confirm before publishing" /></p>
      </section>

      {/* 06 Education preview */}
      <section className="border-y border-navy/10 bg-stone-50 py-20 md:py-28">
        <div className="container-x">
          <SectionHeading index="04" eyebrow={c.eduEyebrow} title={c.eduTitle} lead={c.eduLead} />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {c.edu.map((e) => <Link key={e} href={`/${l}/education`} className="group border border-navy/15 bg-ivory p-6 transition-colors hover:border-brass"><h3 className="text-2xl">{e}</h3><p className="mt-10 text-sm text-stone-600">{c.soon}</p></Link>)}
          </div>
          <p className="mt-8"><Link href={`/${l}/education`} className="border-b border-brass pb-1 text-sm font-medium">{c.read} <Arrow /></Link></p>
        </div>
      </section>

      {/* 07 Booking CTA */}
      <section className="container-x py-20 text-center md:py-28">
        <h2 className="mx-auto max-w-2xl text-4xl md:text-5xl">{c.ctaTitle}</h2>
        <p className="mx-auto mt-5 max-w-md text-stone-600">{c.ctaLead}</p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Button href={bookHref} external={!!wa}>{wa ? t.whatsapp : t.book}</Button>
          <span className="text-sm text-stone-600">{c.call} <a href={`tel:${site.phone.tel}`} dir="ltr" className="border-b border-brass font-medium text-navy">{site.phone.display}</a></span>
        </div>
        {!wa && <p className="mt-5"><PendingNote label={t.pendingWa} note={site.whatsapp.note} /></p>}
      </section>
    </>
  );
}
