import type { Locale } from "./i18n";
type L<T> = Record<Locale, T>;
/** Home copy. DRAFT wording (no credentials or claims) pending client approval. */
export const services: { slug: string; name: L<string>; text: L<string> }[] = [
  { slug: "general-dentistry", name: { en: "General Dentistry", ar: "طب الأسنان العام" }, text: { en: "Examinations, preventive care and treatment planning for everyday oral health.", ar: "فحوصات ورعاية وقائية وخطط علاج لصحة الفم والأسنان اليومية." } },
  { slug: "cosmetic-dentistry", name: { en: "Cosmetic Dentistry", ar: "تجميل الأسنان" }, text: { en: "Treatments that refine the colour, shape and harmony of your smile.", ar: "علاجات تحسّن لون الأسنان وشكلها وانسجام الابتسامة." } },
  { slug: "dental-fillings", name: { en: "Dental Fillings", ar: "حشوات الأسنان" }, text: { en: "Restoring teeth affected by decay, with materials chosen for the case.", ar: "ترميم الأسنان المتأثرة بالتسوس بمواد تُختار حسب الحالة." } },
  { slug: "root-canal-treatment", name: { en: "Root Canal Treatment", ar: "علاج قنوات الجذور" }, text: { en: "Treating infection inside the tooth to help preserve it.", ar: "علاج العدوى داخل السن للمساعدة في الحفاظ عليه." } },
  { slug: "dental-prosthetics", name: { en: "Dental Prosthetics", ar: "التركيبات السنية" }, text: { en: "Crowns, bridges and dentures to replace or rebuild teeth.", ar: "تيجان وجسور وأطقم لتعويض الأسنان أو إعادة بنائها." } },
  { slug: "teeth-whitening", name: { en: "Teeth Whitening", ar: "تبييض الأسنان" }, text: { en: "Professional options to lighten tooth colour, subject to suitability.", ar: "خيارات احترافية لتفتيح لون الأسنان حسب مدى ملاءمتها للحالة." } },
];
export const home = {
  en: {
    intro: "A dentist in Port Said focused on precise, natural-looking restorative and cosmetic care.",
    statementEyebrow: "Approach", statement: "Dentistry that treats function and appearance as one conversation.",
    values: [["Precision", "Careful planning and attention to detail at every stage."], ["Aesthetics", "Smiles designed to suit the face, not to follow a template."], ["Natural Results", "Restorations that look and feel like part of you."]],
    servicesEyebrow: "Services", servicesTitle: "Care for every stage of your smile", all: "All services",
    casesEyebrow: "Smile Gallery", casesTitle: "Selected cases", casesLead: "Real cases will appear here once images and written patient consent are provided.", sample: "Sample layout", before: "Before", after: "After", viewGallery: "Open the gallery",
    whyEyebrow: "Why Dr. Hassan", whyTitle: "A patient-centred way of working",
    why: [["Clear explanations", "Your options, considerations and limitations explained in plain language."], ["Planned around you", "Decisions begin with your goals and your clinical situation."], ["Natural-looking outcomes", "Aesthetics guided by proportion and restraint."], ["Honest expectations", "No guarantees. Outcomes depend on each individual case."]],
    draft: "Draft copy — pending approval",
    eduEyebrow: "Patient Education", eduTitle: "Understand your care", eduLead: "Practical, original guidance for patients.", soon: "Articles coming soon", read: "Explore education",
    edu: ["Oral Hygiene", "Gum Health", "Teeth Whitening"],
    ctaTitle: "Ready to talk about your smile?", ctaLead: "Send a request and we will arrange a consultation.", call: "Or call",
  },
  ar: {
    intro: "طبيب أسنان في بورسعيد، يركّز على رعاية ترميمية وتجميلية دقيقة بنتائج طبيعية.",
    statementEyebrow: "الأسلوب", statement: "طب أسنان يرى الوظيفة والمظهر معًا في حوار واحد.",
    values: [["الدقة", "تخطيط متأنٍّ واهتمام بالتفاصيل في كل مرحلة."], ["الجمالية", "ابتسامات تُصمَّم لتناسب الوجه، لا لتتبع قالبًا جاهزًا."], ["نتائج طبيعية", "ترميمات تبدو وتُحَسّ كأنها جزء منك."]],
    servicesEyebrow: "الخدمات", servicesTitle: "رعاية لكل مرحلة من مراحل ابتسامتك", all: "كل الخدمات",
    casesEyebrow: "معرض الابتسامات", casesTitle: "حالات مختارة", casesLead: "ستظهر الحالات الحقيقية هنا عند توفر الصور وموافقة المرضى الكتابية.", sample: "نموذج للتصميم", before: "قبل", after: "بعد", viewGallery: "افتح المعرض",
    whyEyebrow: "لماذا د. حسن", whyTitle: "أسلوب عمل يضع المريض أولًا",
    why: [["شرح واضح", "خياراتك واعتباراتها وحدودها بلغة بسيطة."], ["خطة تناسبك", "تبدأ القرارات من أهدافك وحالتك السريرية."], ["نتائج بمظهر طبيعي", "جماليات تحكمها النِّسب والاعتدال."], ["توقعات صادقة", "لا وعود مضمونة. تختلف النتائج من حالة لأخرى."]],
    draft: "نص مبدئي — بانتظار الموافقة",
    eduEyebrow: "توعية المرضى", eduTitle: "افهم رعايتك", eduLead: "إرشادات عملية وأصلية للمرضى.", soon: "المقالات قريبًا", read: "تصفح التوعية",
    edu: ["نظافة الفم", "صحة اللثة", "تبييض الأسنان"],
    ctaTitle: "هل أنت مستعد للحديث عن ابتسامتك؟", ctaLead: "أرسل طلبك وسننسّق معك موعد استشارة.", call: "أو اتصل",
  },
} as const;
