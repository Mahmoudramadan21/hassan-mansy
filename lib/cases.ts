import type { Locale } from "./i18n";
type L<T> = Record<Locale, T>;
/**
 * CLINICAL CASES. Every entry below is an EMPTY TEMPLATE, not a real case.
 * To publish a real case: add before/after image paths (public/images/cases/...),
 * fill the text fields, and set consent: true ONLY with written patient consent.
 * A case is shown as real only when consent && before && after are all set.
 */
export type Case = {
  slug: string; service: string; consent: boolean;
  before: string | null; after: string | null;
  concern: L<string> | null; objectives: L<string> | null; procedures: L<string> | null; outcome: L<string> | null;
};
const empty = { consent: false, before: null, after: null, concern: null, objectives: null, procedures: null, outcome: null };
export const cases: Case[] = [
  { slug: "case-01", service: "cosmetic-dentistry", ...empty },
  { slug: "case-02", service: "dental-prosthetics", ...empty },
  { slug: "case-03", service: "teeth-whitening", ...empty },
  { slug: "case-04", service: "dental-fillings", ...empty },
];
export const isReal = (c: Case) => c.consent && !!c.before && !!c.after;
export const gal = {
  en: { eyebrow: "Smile Gallery", title: "Clinical cases", lead: "A portfolio of treated cases, shown with written patient consent and consistent photography.", all: "All", banner: "Sample layout. Real cases will be added with images and written patient consent. Nothing on this page is a patient result.", case: "Case", open: "Open case", view: "View case", before: "Before", after: "After", drag: "Drag to compare", close: "Close", zoom: "Zoom", prev: "Previous", next: "Next", back: "All cases", fields: ["Presenting concern", "Treatment objectives", "Procedures performed", "Final outcome"], pending: "Pending: approved description", consent: "Patient consent", consentNo: "Not yet confirmed", consentYes: "Confirmed", note: "Results vary between individuals. Images are shown with consent and are not a guarantee of outcome.", ask: "Ask about this treatment", img: "Image pending" },
  ar: { eyebrow: "معرض الابتسامات", title: "الحالات السريرية", lead: "معرض لحالات تمت معالجتها، يُعرض بموافقة كتابية من المرضى وبتصوير متسق.", all: "الكل", banner: "نموذج للتصميم. ستُضاف الحالات الحقيقية مع الصور وموافقة المرضى الكتابية. لا شيء في هذه الصفحة يمثل نتيجة مريض.", case: "حالة", open: "افتح الحالة", view: "عرض الحالة", before: "قبل", after: "بعد", drag: "اسحب للمقارنة", close: "إغلاق", zoom: "تكبير", prev: "السابق", next: "التالي", back: "كل الحالات", fields: ["الشكوى عند الزيارة", "أهداف العلاج", "الإجراءات المنفذة", "النتيجة النهائية"], pending: "قيد التأكيد: وصف معتمد", consent: "موافقة المريض", consentNo: "لم تُؤكَّد بعد", consentYes: "مؤكدة", note: "تختلف النتائج من شخص لآخر. تُعرض الصور بموافقة المرضى ولا تمثل ضمانًا للنتيجة.", ask: "استفسر عن هذا العلاج", img: "الصورة قيد التأكيد" },
} as const;
