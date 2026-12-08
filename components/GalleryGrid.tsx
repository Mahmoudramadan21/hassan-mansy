"use client";
import { useEffect, useRef, useState } from "react";
import { BeforeAfter } from "./BeforeAfter";
export type Item = { slug: string; service: string; serviceName: string; title: string; before: string | null; after: string | null; href: string };
type T = { all: string; view: string; before: string; after: string; drag: string; close: string; zoom: string; prev: string; next: string; img: string; sample: string };

export function GalleryGrid({ items, filters, t }: { items: Item[]; filters: { id: string; label: string }[]; t: T }) {
  const [f, setF] = useState("all"); const [open, setOpen] = useState<number | null>(null); const [zoom, setZoom] = useState(false);
  const shown = items.filter((i) => f === "all" || i.service === f);
  const trigger = useRef<HTMLElement | null>(null); const closeBtn = useRef<HTMLButtonElement>(null);
  const go = (d: number) => { setZoom(false); setOpen((o) => (o === null ? o : (o + d + shown.length) % shown.length)); };
  const close = () => { setOpen(null); setZoom(false); trigger.current?.focus(); };
  useEffect(() => {
    if (open === null) return;
    closeBtn.current?.focus(); document.body.style.overflow = "hidden";
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") close(); const rtl = document.documentElement.dir === "rtl"; if (e.key === "ArrowRight") go(rtl ? -1 : 1); if (e.key === "ArrowLeft") go(rtl ? 1 : -1); };
    window.addEventListener("keydown", k); return () => { window.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }); // eslint-disable-line react-hooks/exhaustive-deps
  const cur = open !== null ? shown[open] : null;
  return (
    <>
      <div className="flex flex-wrap gap-2" role="group">
        {filters.map((x) => <button key={x.id} aria-pressed={f === x.id} onClick={() => setF(x.id)} className={`border px-4 py-2 text-sm transition-colors ${f === x.id ? "border-navy bg-navy text-ivory" : "border-navy/25 hover:border-navy"}`}>{x.label}</button>)}
      </div>
      <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((i, n) => (
          <li key={i.slug}>
            <button aria-label={`${t.view}: ${i.title}`} onClick={(e) => { trigger.current = e.currentTarget; setOpen(n); }} className="group block w-full text-start">
              <div className="pointer-events-none"><BeforeAfter before={i.before} after={i.after} beforeLabel={t.before} afterLabel={t.after} hint={t.drag} placeholder={t.img} interactive={false} /></div>
              <p className="mt-3 flex items-center justify-between"><span className="font-serif text-xl group-hover:text-brass-deep">{i.title}</span><span className="text-xs text-brass-deep">{i.before ? "" : t.sample}</span></p>
              <p className="text-sm text-stone-600">{i.serviceName}</p>
            </button>
          </li>
        ))}
      </ul>
      {cur && (
        <div role="dialog" aria-modal="true" aria-label={cur.title} className="fixed inset-0 z-50 flex flex-col bg-navy p-4 text-ivory md:p-8" onClick={(e) => e.target === e.currentTarget && close()}>
          <div className="flex items-center justify-between gap-3">
            <p className="font-serif text-xl">{cur.title} <span className="text-sm text-ivory/60">· {cur.serviceName}</span></p>
            <div className="flex gap-2 text-sm">
              <button onClick={() => setZoom(!zoom)} aria-pressed={zoom} className="border border-ivory/40 px-3 py-1.5 hover:bg-ivory hover:text-navy">{t.zoom}</button>
              <button ref={closeBtn} onClick={close} className="border border-ivory/40 px-3 py-1.5 hover:bg-ivory hover:text-navy">{t.close}</button>
            </div>
          </div>
          <div className="my-4 flex min-h-0 flex-1 items-center justify-center overflow-auto">
            <div className={`w-full transition-[max-width] duration-200 ${zoom ? "max-w-[1600px]" : "max-w-4xl"}`}><BeforeAfter before={cur.before} after={cur.after} beforeLabel={t.before} afterLabel={t.after} hint={t.drag} placeholder={t.img} /></div>
          </div>
          <div className="flex items-center justify-between text-sm">
            <button onClick={() => go(-1)} className="border border-ivory/40 px-4 py-2 hover:bg-ivory hover:text-navy">{t.prev}</button>
            <a href={cur.href} className="border-b border-brass pb-1">{t.view}</a>
            <button onClick={() => go(1)} className="border border-ivory/40 px-4 py-2 hover:bg-ivory hover:text-navy">{t.next}</button>
          </div>
        </div>
      )}
    </>
  );
}
