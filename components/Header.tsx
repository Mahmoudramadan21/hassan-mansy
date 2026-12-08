"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { nav, ui, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

export function Header({ locale }: { locale: Locale }) {
  const path = usePathname(); const [open, setOpen] = useState(false);
  const other: Locale = locale === "en" ? "ar" : "en";
  const swap = path.replace(new RegExp(`^/${locale}`), `/${other}`);
  const active = (h: string) => (h === "" ? path === `/${locale}` : path.startsWith(`/${locale}${h}`));
  const links = nav.map((n) => (
    <Link key={n.href} href={`/${locale}${n.href}`} onClick={() => setOpen(false)} aria-current={active(n.href) ? "page" : undefined}
      className={`text-[15px] py-2 border-b ${active(n.href) ? "border-brass text-navy" : "border-transparent text-stone-600 hover:text-navy"}`}>{n[locale]}</Link>
  ));
  return (
    <header className="sticky top-0 z-40 border-b border-navy/10 bg-ivory/90 backdrop-blur">
      <div className="container-x flex h-[72px] items-center justify-between gap-6">
        <Link href={`/${locale}`} className="font-serif text-xl leading-none">{site.name[locale]}</Link>
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">{links}</nav>
        <div className="flex items-center gap-3">
          <Link href={swap} hrefLang={other} lang={other} className="text-sm border border-navy/25 px-3 py-1.5 hover:bg-navy hover:text-ivory">{ui[locale].switchTo}</Link>
          <button className="lg:hidden border border-navy/25 px-3 py-1.5 text-sm hover:bg-navy hover:text-ivory" aria-expanded={open} aria-controls="mnav" onClick={() => setOpen(!open)}>{ui[locale].menu}</button>
        </div>
      </div>
      {open && <nav id="mnav" aria-label="Mobile" className="lg:hidden container-x flex flex-col pb-6 border-t border-navy/10">{links}</nav>}
    </header>
  );
}
