/**
 * SINGLE SOURCE OF TRUTH for site facts.
 * verified: from the client brief. pending: placeholder, never rendered as fact.
 * To publish a pending item, set its value and flip `confirmed` to true.
 */
export type Pending<T = string> = { value: T | null; confirmed: boolean; note: string };
const pending = <T = string>(note: string): Pending<T> => ({ value: null, confirmed: false, note });

export const site = {
  name: { en: "Dr. Hassan Mansy", ar: "د. حسن منسي" }, // Arabic spelling: confirm with client
  title: { en: "Prosthodontics Master's Candidate", ar: "طالب ماجستير في التركيبات السنية" },
  tagline: { en: "Restoring Smiles. Enhancing Confidence.", ar: "نستعيد الابتسامات. ونعزز الثقة." },
  values: { en: ["Precision", "Aesthetics", "Natural Results"], ar: ["الدقة", "الجمالية", "نتائج طبيعية"] },
  city: { en: "Port Said, Egypt", ar: "بورسعيد، مصر" },
  phone: { display: "+20 11 01018967", tel: "+201101018967" },
  email: "dr.hassanmansy@gmail.com",
  // ---- Pending (centralized placeholders) ----
  whatsapp: pending("Confirm +201101018967 is a WhatsApp number, or supply another"),
  clinicName: pending("Clinic name (appears cropped in supplied portrait)"),
  address: pending("Verified clinic address"),
  hours: pending("Working hours"),
  education: pending<{ institution: string; year: string }[]>("Institutions and graduation dates"),
  social: { facebook: "https://www.facebook.com/Dr.HassanMansy", instagram: pending("Instagram URL"), tiktok: pending("TikTok URL") },
};

/** WhatsApp link, or null while the number is unconfirmed. */
export function waLink(msg: string) {
  const { value, confirmed } = site.whatsapp;
  return confirmed && value ? `https://wa.me/${value.replace(/\D/g, "")}?text=${encodeURIComponent(msg)}` : null;
}
