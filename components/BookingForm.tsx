"use client";
import { useEffect, useState } from "react";
import { ct } from "@/lib/contact";
import type { Locale } from "@/lib/i18n";

type Svc = { slug: string; name: string };
export function BookingForm({ locale, waNumber, services }: { locale: Locale; waNumber: string | null; services: Svc[] }) {
  const t = ct[locale];
  const [v, setV] = useState({ name: "", phone: "", service: "", date: "", time: "0", message: "", consent: false });
  const [err, setErr] = useState<Record<string, string>>({});
  const [out, setOut] = useState<null | { msg: string; sent: boolean }>(null);
  const [copied, setCopied] = useState(false);
  useEffect(() => { const s = new URLSearchParams(location.search).get("service"); if (s && services.some((x) => x.slug === s)) setV((p) => ({ ...p, service: s })); }, [services]);
  const set = (k: string, val: string | boolean) => setV((p) => ({ ...p, [k]: val }));

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (v.name.trim().length < 2) er.name = t.eName;
    if (v.phone.replace(/\D/g, "").length < 8) er.phone = t.ePhone;
    if (!v.consent) er.consent = t.eConsent;
    setErr(er); if (Object.keys(er).length) return;
    const svc = services.find((s) => s.slug === v.service)?.name ?? t.any;
    const lines = [t.greet, `${t.lName}: ${v.name.trim()}`, `${t.lPhone}: ${v.phone.trim()}`, `${t.lService}: ${svc}`];
    if (v.date) lines.push(`${t.lDate}: ${v.date}`);
    if (v.time !== "0") lines.push(`${t.lTime}: ${t.times[+v.time]}`);
    if (v.message.trim()) lines.push(`${t.lMsg}: ${v.message.trim()}`);
    const msg = lines.join("\n");
    if (waNumber) { window.open(`https://wa.me/${waNumber.replace(/\D/g, "")}?text=${encodeURIComponent(msg)}`, "_blank", "noopener"); setOut({ msg, sent: true }); }
    else setOut({ msg, sent: false });
  }
  const copy = async () => { try { await navigator.clipboard.writeText(out!.msg); setCopied(true); } catch { /* user can select the text manually */ } };
  const field = "mt-2 w-full border border-navy/25 bg-ivory px-4 py-3 text-base focus:border-navy";
  const Err = ({ k }: { k: string }) => err[k] ? <p id={`e-${k}`} role="alert" className="mt-1 text-sm text-[#9B2C2C]">{err[k]}</p> : null;
  return (
    <form onSubmit={submit} noValidate className="space-y-6">
      <div><label htmlFor="name" className="font-medium">{t.name}</label><input id="name" autoComplete="name" value={v.name} onChange={(e) => set("name", e.target.value)} aria-invalid={!!err.name} aria-describedby={err.name ? "e-name" : undefined} className={field} /><Err k="name" /></div>
      <div><label htmlFor="phone" className="font-medium">{t.phone}</label><input id="phone" type="tel" dir="ltr" autoComplete="tel" value={v.phone} onChange={(e) => set("phone", e.target.value)} aria-invalid={!!err.phone} aria-describedby={err.phone ? "e-phone" : undefined} className={`${field} text-start`} /><Err k="phone" /></div>
      <div><label htmlFor="service" className="font-medium">{t.service}</label><select id="service" value={v.service} onChange={(e) => set("service", e.target.value)} className={field}><option value="">{t.any}</option>{services.map((s) => <option key={s.slug} value={s.slug}>{s.name}</option>)}</select></div>
      <div className="grid gap-6 sm:grid-cols-2">
        <div><label htmlFor="date" className="font-medium">{t.date}</label><input id="date" type="date" value={v.date} onChange={(e) => set("date", e.target.value)} className={field} /></div>
        <div><label htmlFor="time" className="font-medium">{t.time}</label><select id="time" value={v.time} onChange={(e) => set("time", e.target.value)} className={field}>{t.times.map((x, i) => <option key={x} value={i}>{x}</option>)}</select></div>
      </div>
      <div><label htmlFor="message" className="font-medium">{t.message}</label><textarea id="message" rows={4} value={v.message} onChange={(e) => set("message", e.target.value)} className={field} /></div>
      <div><label className="flex items-start gap-3 text-sm"><input type="checkbox" checked={v.consent} onChange={(e) => set("consent", e.target.checked)} aria-invalid={!!err.consent} aria-describedby={err.consent ? "e-consent" : undefined} className="mt-1 h-4 w-4 accent-[#0F2A33]" />{t.consent}</label><Err k="consent" /></div>
      <button type="submit" className="btn btn-primary w-full sm:w-auto">{t.submit}</button>
      <p className="text-sm text-stone-600">{t.notRequest}</p>
      {out && (
        <div role="status" className="border border-brass bg-stone-50 p-5">
          {out.sent ? <p>{t.opened}</p> : (<>
            <p className="font-serif text-xl">{t.pendTitle}</p><p className="mt-2 text-sm text-stone-600">{t.pendText}</p>
            <textarea readOnly rows={7} value={out.msg} onFocus={(e) => e.currentTarget.select()} className="mt-4 w-full border border-navy/25 bg-ivory p-3 text-sm" />
            <button type="button" onClick={copy} className="btn btn-ghost mt-3 !py-2 text-sm">{copied ? t.copied : t.copy}</button></>)}
        </div>)}
    </form>
  );
}
