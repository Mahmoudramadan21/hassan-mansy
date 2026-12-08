import Link from "next/link";
import { nav, ui, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";
import { PendingNote } from "./PendingNote";

export function Footer({ locale }: { locale: Locale }) {
  const t = ui[locale];
  return (
    <footer className="bg-navy text-ivory/80">
      <div className="container-x grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-serif text-3xl text-ivory">{site.name[locale]}</p>
          <p className="mt-2 text-sm text-brass">{site.title[locale]}</p>
          <p className="mt-6 max-w-sm font-serif text-lg italic text-ivory/70">{site.tagline[locale]}</p>
        </div>
        <nav aria-label="Footer" className="flex flex-col gap-2 text-sm">{nav.map((n) => <Link key={n.href} href={`/${locale}${n.href}`} className="hover:text-brass">{n[locale]}</Link>)}</nav>
        <address className="not-italic text-sm flex flex-col gap-2 items-start">
          <span>{site.city[locale]}</span>
          <a href={`tel:${site.phone.tel}`} dir="ltr" className="hover:text-brass">{site.phone.display}</a>
          <a href={`mailto:${site.email}`} className="hover:text-brass">{site.email}</a>
          <PendingNote label={t.pendingAddress} note={site.address.note} />
        </address>
      </div>
      <div className="border-t border-ivory/15"><div className="container-x py-6 text-xs text-ivory/55 flex flex-col gap-2 md:flex-row md:justify-between">
        <p>© {new Date().getFullYear()} {site.name[locale]}. {t.rights}</p><p className="max-w-xl">{t.disclaimer}</p></div></div>
    </footer>
  );
}
