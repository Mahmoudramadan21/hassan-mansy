import type { Locale } from "./i18n";
type L<T> = Record<Locale, T>;
/**
 * ORIGINAL, general patient-education drafts. Not copied from any source.
 * `reviewed: false` shows a "pending clinical review" marker. Set true after Dr. Hassan approves.
 */
export const categories: { id: string; name: L<string> }[] = [
  { id: "oral-hygiene", name: { en: "Oral Hygiene", ar: "نظافة الفم" } },
  { id: "gum-health", name: { en: "Gum Health", ar: "صحة اللثة" } },
  { id: "cosmetic-dentistry", name: { en: "Cosmetic Dentistry", ar: "تجميل الأسنان" } },
  { id: "teeth-whitening", name: { en: "Teeth Whitening", ar: "تبييض الأسنان" } },
  { id: "restorations", name: { en: "Dental Restorations", ar: "الترميمات السنية" } },
  { id: "faq", name: { en: "Common Questions", ar: "أسئلة شائعة" } },
];
export type Article = { slug: string; category: string; reviewed: boolean; title: L<string>; summary: L<string>; body: L<string[]> };
export const articles: Article[] = [
  { slug: "daily-oral-care", category: "oral-hygiene", reviewed: false,
    title: { en: "Daily oral care that actually matters", ar: "العناية اليومية بالفم: ما يهم فعلًا" },
    summary: { en: "Simple habits that protect teeth and gums.", ar: "عادات بسيطة تحمي الأسنان واللثة." },
    body: {
      en: ["Brush twice a day for about two minutes with a fluoride toothpaste, using a soft brush and gentle pressure.", "Clean between your teeth once a day with floss or interdental brushes, because a toothbrush cannot reach these surfaces.", "Frequent sugary snacks and drinks keep teeth under acid attack for longer. A few planned sweet moments are kinder to your teeth than constant grazing.", "Replace your toothbrush when the bristles splay, and visit your dentist at the intervals they recommend for you."],
      ar: ["نظّف أسنانك مرتين يوميًا لمدة دقيقتين تقريبًا بمعجون يحتوي على الفلورايد، بفرشاة ناعمة وضغط خفيف.", "نظّف بين الأسنان مرة يوميًا بالخيط أو الفرش البينية، لأن فرشاة الأسنان لا تصل إلى هذه الأسطح.", "تُبقي الوجبات والمشروبات السكرية المتكررة الأسنان تحت هجوم الحمض مدة أطول. فترات قليلة محددة للحلوى أرفق بأسنانك من التناول المستمر.", "استبدل فرشاتك حين تتفرّق شعيراتها، وزر طبيبك في المواعيد التي يوصي بها لك."],
    } },
  { slug: "gum-warning-signs", category: "gum-health", reviewed: false,
    title: { en: "Gum health: signs worth checking", ar: "صحة اللثة: علامات تستحق الفحص" },
    summary: { en: "What early gum problems can look like.", ar: "كيف قد تبدو مشكلات اللثة المبكرة." },
    body: {
      en: ["Healthy gums are usually firm and pale pink, and they do not bleed with gentle brushing.", "Bleeding when brushing, redness, swelling, persistent bad breath, or gums pulling away from the teeth are signs worth having examined.", "Early gum inflammation (gingivitis) is often reversible with better cleaning and professional care, while untreated disease can progress and affect the bone that supports the teeth.", "Loose teeth, pus, or ongoing pain need prompt assessment. Smoking and diabetes can influence gum health, so mention them at your visit."],
      ar: ["اللثة السليمة عادةً متماسكة بلون وردي فاتح ولا تنزف مع التفريش اللطيف.", "النزف عند التفريش، أو الاحمرار، أو التورم، أو رائحة الفم الكريهة المستمرة، أو ابتعاد اللثة عن الأسنان، كلها علامات تستحق الفحص.", "التهاب اللثة المبكر (الجينجفايتس) غالبًا ما يمكن عكسه بتنظيف أفضل ورعاية مهنية، أما المرض غير المعالَج فقد يتقدم ويؤثر في العظم الداعم للأسنان.", "تحتاج الأسنان المتحركة أو خروج صديد أو الألم المستمر إلى تقييم سريع. يؤثر التدخين والسكري في صحة اللثة، فاذكرهما في زيارتك."],
    } },
  { slug: "whitening-basics", category: "teeth-whitening", reviewed: false,
    title: { en: "Teeth whitening: what to know first", ar: "تبييض الأسنان: ما يجب معرفته أولًا" },
    summary: { en: "Who it suits, and what to expect.", ar: "لمن يناسب، وما الذي يمكن توقعه." },
    body: {
      en: ["Whitening lightens the natural colour of teeth. It does not change the colour of fillings, crowns or veneers, so these may need planning.", "Decay, gum disease or worn enamel are usually treated before whitening, and a dentist can advise which method suits you.", "Temporary sensitivity is common. Results vary between people and are not permanent.", "Over-the-counter products and unsupervised methods may harm teeth or gums, so seek professional advice first."],
      ar: ["يفتّح التبييض اللون الطبيعي للأسنان، ولا يغيّر لون الحشوات أو التيجان أو القشور، لذا قد تحتاج إلى تخطيط.", "يُعالَج التسوس أو أمراض اللثة أو تآكل المينا عادةً قبل التبييض، ويمكن للطبيب أن ينصحك بالطريقة المناسبة.", "الحساسية المؤقتة شائعة. وتختلف النتائج من شخص لآخر وليست دائمة.", "قد تضر المنتجات الجاهزة والطرق غير المُشرَف عليها بالأسنان أو اللثة، فاطلب المشورة المهنية أولًا."],
    } },
];
export const edu = {
  en: { eyebrow: "Patient Education", title: "Understand your care", lead: "Plain-language guidance on everyday oral health and common treatments.", soon: "Articles coming soon", read: "Read article", draft: "Draft — pending clinical review", back: "All articles", note: "General information only. It does not replace advice from your own dentist, and it is not a diagnosis. If you have pain, swelling or concerns, book an examination.", ask: "Book an appointment", cats: "Categories" },
  ar: { eyebrow: "توعية المرضى", title: "افهم رعايتك", lead: "إرشادات بلغة بسيطة عن صحة الفم اليومية والعلاجات الشائعة.", soon: "المقالات قريبًا", read: "اقرأ المقال", draft: "نص مبدئي — بانتظار المراجعة السريرية", back: "كل المقالات", note: "معلومات عامة فقط، ولا تغني عن نصيحة طبيبك الخاص ولا تُعدّ تشخيصًا. إن كانت لديك آلام أو تورم أو مخاوف فاحجز فحصًا.", ask: "احجز موعدًا", cats: "الفئات" },
} as const;
export const testi = {
  en: { eyebrow: "Patient Testimonials", title: "Patient stories", empty: "Patient stories will appear here.", lead: "Only genuine testimonials are published, each with the patient's written approval.", tpl: "Card layout (template)", name: "Name or initials", treat: "Treatment", quote: "Approved patient words appear here.", consent: "Written consent required", cta: "Book an appointment", note: "Testimonials reflect individual experiences and are not a guarantee of results." },
  ar: { eyebrow: "آراء المرضى", title: "قصص المرضى", empty: "ستظهر قصص المرضى هنا.", lead: "لا تُنشر إلا الآراء الحقيقية، وبموافقة كتابية من المريض.", tpl: "تصميم البطاقة (نموذج)", name: "الاسم أو الأحرف الأولى", treat: "العلاج", quote: "تظهر هنا كلمات المريض المعتمدة.", consent: "الموافقة الكتابية مطلوبة", cta: "احجز موعدًا", note: "تعبّر الآراء عن تجارب فردية ولا تمثل ضمانًا للنتائج." },
} as const;
export type Testimonial = { id: string; initials: string; treatment: L<string>; quote: L<string>; consent: boolean };
/** Add REAL testimonials here only after written patient approval. Shown only if consent === true. */
export const testimonials: Testimonial[] = [];
