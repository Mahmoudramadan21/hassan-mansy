import Link from "next/link";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { SectionHeading } from "@/components/SectionHeading";
import { services } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { groups, svcUi } from "@/lib/pages";

export default async function Services({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale: l } = await params; const u = svcUi[l];
  return (
    <div className="container-x py-14 md:py-24">
      <SectionHeading level={1} eyebrow={u.eyebrow} title={u.title} lead={u.lead} />
      {groups.map((g, gi) => (
        <section key={g.id} className="mt-16">
          <h2 className="flex items-baseline gap-4 border-b border-navy/15 pb-3 text-2xl"><span className="text-brass">{`0${gi + 1}`}</span>{g.title[l]}</h2>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            {g.slugs.map((slug) => { const s = services.find((x) => x.slug === slug)!; return (
              <Link key={slug} href={`/${l}/services/${slug}`} className="group block">
                <ImagePlaceholder label={u.img} />
                <h3 className="mt-4 text-2xl transition-colors group-hover:text-brass-deep">{s.name[l]}</h3>
                <p className="mt-1 text-stone-600">{s.text[l]}</p>
              </Link>); })}
          </div>
        </section>
      ))}
    </div>
  );
}
