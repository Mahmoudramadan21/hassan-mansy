import { GalleryGrid } from "@/components/GalleryGrid";
import { SectionHeading } from "@/components/SectionHeading";
import { cases, gal } from "@/lib/cases";
import { services } from "@/lib/content";
import type { Locale } from "@/lib/i18n";

export default async function Gallery({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale: l } = await params; const g = gal[l];
  const name = (slug: string) => services.find((s) => s.slug === slug)!.name[l];
  const items = cases.map((c, i) => ({ slug: c.slug, service: c.service, serviceName: name(c.service), title: `${g.case} 0${i + 1}`, before: c.consent ? c.before : null, after: c.consent ? c.after : null, href: `/${l}/gallery/${c.slug}` }));
  const filters = [{ id: "all", label: g.all }, ...[...new Set(cases.map((c) => c.service))].map((s) => ({ id: s, label: name(s) }))];
  return (
    <div className="container-x py-14 md:py-24">
      <SectionHeading level={1} eyebrow={g.eyebrow} title={g.title} lead={g.lead} />
      <p className="mt-8 border-s-2 border-brass bg-stone-50 p-4 text-sm text-stone-600">{g.banner}</p>
      <div className="mt-12"><GalleryGrid items={items} filters={filters} t={{ all: g.all, view: g.view, before: g.before, after: g.after, drag: g.drag, close: g.close, zoom: g.zoom, prev: g.prev, next: g.next, img: g.img, sample: g.banner.split(".")[0] }} /></div>
      <p className="mt-12 max-w-2xl text-sm text-stone-600">{g.note}</p>
    </div>
  );
}
