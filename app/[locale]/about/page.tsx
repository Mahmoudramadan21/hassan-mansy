import Image from "next/image";
import { Button } from "@/components/Button";
import { PendingNote } from "@/components/PendingNote";
import { SectionHeading } from "@/components/SectionHeading";
import { ui, type Locale } from "@/lib/i18n";
import { about } from "@/lib/pages";
import { site, waLink } from "@/lib/site";

export default async function About({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale: l } = await params; const a = about[l]; const t = ui[l];
  const wa = waLink("Hello Dr. Hassan, I would like to book an appointment.");
  return (
    <>
      <section className="container-x grid items-center gap-12 py-14 md:grid-cols-[0.8fr_1.2fr] md:py-24">
        <div className="relative aspect-[4/5] max-w-sm overflow-hidden bg-stone-50">
          <Image src="/images/dr-hassan-portrait.png" alt={site.name[l]} fill sizes="(min-width:768px) 30vw, 80vw" className="object-cover [object-position:50%_30%]" />
        </div>
        <div>
          <p className="eyebrow">{a.eyebrow} · {site.title[l]}</p>
          <h1 className="mt-4 text-5xl md:text-6xl">{a.title}</h1>
          <p className="mt-6 max-w-xl text-lg text-stone-600">{a.bio}</p>
          <p className="mt-6 flex flex-wrap gap-2">{site.values[l].map((v) => <span key={v} className="border border-brass px-3 py-1 text-sm">{v}</span>)}</p>
        </div>
      </section>
      <section className="border-y border-navy/10 bg-stone-50 py-20">
        <div className="container-x grid gap-12 md:grid-cols-2">
          <div>
            <SectionHeading index="01" title={a.eduTitle} />
            <ol className="mt-8 border-s border-brass ps-6">
              {a.eduRows.map((r) => <li key={r} className="pb-6"><p className="font-serif text-xl">{r}</p><p className="mt-2"><PendingNote label={a.eduNote} note={site.education.note} /></p></li>)}
            </ol>
          </div>
          <div>
            <SectionHeading index="02" title={a.intTitle} />
            <ul className="mt-8 divide-y divide-navy/15 border-y border-navy/15">{a.ints.map((i) => <li key={i} className="py-4 font-serif text-xl">{i}</li>)}</ul>
            <p className="mt-4"><PendingNote label={a.draft} note="Confirm interests with Dr. Hassan" /></p>
          </div>
        </div>
      </section>
      <section className="container-x grid gap-12 py-20 md:grid-cols-2 md:py-28">
        <div><SectionHeading index="03" title={a.philTitle} /><p className="mt-6 max-w-md text-lg text-stone-600">{a.phil}</p></div>
        <div><SectionHeading index="04" title={a.careTitle} />
          <ol className="mt-8 space-y-4">{a.care.map((c, i) => <li key={c} className="flex gap-4 border-t border-navy/15 pt-4"><span className="font-serif text-brass">{`0${i + 1}`}</span>{c}</li>)}</ol>
          <p className="mt-6"><PendingNote label={a.draft} note="Philosophy and approach wording is a draft for approval" /></p></div>
      </section>
      <section className="bg-navy py-16 text-center text-ivory"><div className="container-x"><h2 className="text-3xl md:text-4xl">{site.tagline[l]}</h2>
        <p className="mt-8"><Button href={wa ?? `/${l}/contact`} external={!!wa} variant="light">{a.ask}</Button></p>
        {!wa && <p className="mt-4"><PendingNote label={t.pendingWa} note={site.whatsapp.note} /></p>}</div></section>
    </>
  );
}
