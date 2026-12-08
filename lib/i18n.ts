export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];
export const dirOf = (l: Locale) => (l === "ar" ? "rtl" : "ltr");
export const isLocale = (l: string): l is Locale => (locales as readonly string[]).includes(l);

export const nav = [
  { href: "", en: "Home", ar: "الرئيسية" },
  { href: "/about", en: "About", ar: "عن الدكتور" },
  { href: "/services", en: "Services", ar: "الخدمات" },
  { href: "/gallery", en: "Smile Gallery", ar: "معرض الابتسامات" },
  { href: "/education", en: "Education", ar: "التوعية" },
  { href: "/testimonials", en: "Testimonials", ar: "آراء المرضى" },
  { href: "/contact", en: "Contact", ar: "تواصل" },
] as const;

export const ui = {
  en: { book: "Book an appointment", whatsapp: "Book on WhatsApp", pendingWa: "WhatsApp number pending confirmation", menu: "Menu", rights: "All rights reserved.", disclaimer: "Information on this site is general and not a substitute for a clinical consultation. Results vary by individual case.", pending: "Pending", pendingAddress: "Clinic address pending confirmation", switchTo: "العربية" },
  ar: { book: "احجز موعدًا", whatsapp: "احجز عبر واتساب", pendingWa: "رقم واتساب بانتظار التأكيد", menu: "القائمة", rights: "جميع الحقوق محفوظة.", disclaimer: "المعلومات في هذا الموقع عامة ولا تغني عن الاستشارة السريرية. تختلف النتائج من حالة لأخرى.", pending: "قيد التأكيد", pendingAddress: "عنوان العيادة بانتظار التأكيد", switchTo: "English" },
} as const;
