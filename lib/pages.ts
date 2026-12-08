import type { Locale } from "./i18n";
type L<T> = Record<Locale, T>;
/** DRAFT service copy: general, no guarantees. Needs clinical review by Dr. Hassan before launch. */
export const groups: { id: string; title: L<string>; slugs: string[] }[] = [
  { id: "restorative", title: { en: "Preventive & Restorative", ar: "الوقاية والترميم" }, slugs: ["general-dentistry", "dental-fillings", "root-canal-treatment"] },
  { id: "aesthetic", title: { en: "Aesthetic", ar: "التجميل" }, slugs: ["cosmetic-dentistry", "teeth-whitening"] },
  { id: "prosthetic", title: { en: "Prosthetic", ar: "التركيبات" }, slugs: ["dental-prosthetics"] },
];
export const detail: Record<string, L<{ intro: string; benefits: string[]; consider: string[] }>> = {
  "general-dentistry": {
    en: { intro: "Regular examinations and preventive care help detect problems early and keep treatment simpler.", benefits: ["Early detection of decay and gum problems", "A clear plan for ongoing care"], consider: ["Home care and regular visits remain essential", "Findings may lead to further treatment, which is discussed with you first"] },
    ar: { intro: "تساعد الفحوصات المنتظمة والرعاية الوقائية على اكتشاف المشكلات مبكرًا وتبسيط العلاج.", benefits: ["اكتشاف مبكر للتسوس ومشكلات اللثة", "خطة واضحة للرعاية المستمرة"], consider: ["تبقى العناية المنزلية والزيارات الدورية أساسية", "قد تستدعي النتائج علاجًا إضافيًا يُناقش معك أولًا"] },
  },
  "cosmetic-dentistry": {
    en: { intro: "Cosmetic treatments aim to improve the appearance of teeth while respecting their health and your facial proportions.", benefits: ["Planned around your goals and features", "Options range from minimal to more comprehensive"], consider: ["Not every treatment suits every case", "Some options are irreversible, which is discussed beforehand"] },
    ar: { intro: "تهدف العلاجات التجميلية إلى تحسين مظهر الأسنان مع مراعاة صحتها ونِسب الوجه.", benefits: ["تخطيط يراعي أهدافك وملامحك", "خيارات تتراوح بين البسيط والأشمل"], consider: ["ليس كل علاج مناسبًا لكل حالة", "بعض الخيارات لا رجعة فيها، ويُشرح ذلك مسبقًا"] },
  },
  "dental-fillings": {
    en: { intro: "Fillings restore a tooth damaged by decay or wear so it can function and look natural again.", benefits: ["Can stop decay progressing in the treated area", "Tooth-coloured materials may be used where suitable"], consider: ["Large cavities may need a crown or another restoration", "Fillings may need repair or replacement over time"] },
    ar: { intro: "تعيد الحشوة بناء السن المتضرر من التسوس أو التآكل ليعمل ويبدو طبيعيًا من جديد.", benefits: ["قد توقف تقدم التسوس في المنطقة المعالَجة", "يمكن استخدام مواد بلون السن عند ملاءمتها"], consider: ["قد تحتاج التجاويف الكبيرة إلى تاج أو ترميم آخر", "قد تحتاج الحشوات إلى إصلاح أو استبدال مع الوقت"] },
  },
  "root-canal-treatment": {
    en: { intro: "Root canal treatment removes infected or damaged tissue from inside a tooth so the tooth may be kept rather than extracted.", benefits: ["May relieve pain caused by infection", "Helps preserve the natural tooth where possible"], consider: ["A restoration, often a crown, is usually needed afterwards", "Suitability is assessed clinically and with radiographs"] },
    ar: { intro: "يزيل علاج قناة الجذر النسيج المصاب أو التالف من داخل السن، وقد يتيح الاحتفاظ به بدل خلعه.", benefits: ["قد يخفف الألم الناتج عن العدوى", "يساعد على الحفاظ على السن الطبيعي متى أمكن"], consider: ["يلزم عادة ترميم بعده، وغالبًا تاج", "تُقيَّم الملاءمة سريريًا وبالأشعة"] },
  },
  "dental-prosthetics": {
    en: { intro: "Dental prosthetics replace missing teeth or rebuild damaged ones, restoring chewing, speech and appearance.", benefits: ["Restores function and appearance", "Options chosen to suit the number of teeth and your bite"], consider: ["Requires careful planning of the bite and tooth preparation", "Needs good oral hygiene and regular reviews"] },
    ar: { intro: "تعوّض التركيبات السنية الأسنان المفقودة أو تعيد بناء التالفة، فتستعيد المضغ والنطق والمظهر.", benefits: ["تستعيد الوظيفة والمظهر", "تُختار الحلول بحسب عدد الأسنان وإطباقك"], consider: ["تتطلب تخطيطًا دقيقًا للإطباق وتحضير الأسنان", "تحتاج إلى نظافة فم جيدة ومتابعة دورية"] },
  },
  "teeth-whitening": {
    en: { intro: "Professional whitening lightens natural tooth colour under supervision.", benefits: ["A controlled, supervised process", "Can be combined with wider cosmetic planning"], consider: ["Results vary and are not permanent", "Existing restorations do not whiten, and sensitivity can occur"] },
    ar: { intro: "يفتّح التبييض الاحترافي لون الأسنان الطبيعي تحت إشراف الطبيب.", benefits: ["عملية مضبوطة تحت إشراف", "يمكن دمجه مع خطة تجميلية أشمل"], consider: ["تختلف النتائج وليست دائمة", "لا تتبيّض الترميمات الموجودة، وقد تحدث حساسية"] },
  },
};
export const svcUi = {
  en: { eyebrow: "Dental Services", title: "Services", lead: "Six areas of care, each explained in plain language. Suitability is always decided after an examination.", benefits: "Patient benefits", consider: "Relevant considerations", img: "Supporting image — pending", all: "All services", ask: "Ask about this service", note: "General information only. It does not replace a clinical assessment, and outcomes vary between individuals." },
  ar: { eyebrow: "خدمات الأسنان", title: "الخدمات", lead: "ستة مجالات للرعاية، كل منها موضّح بلغة بسيطة. تُحدَّد الملاءمة دائمًا بعد الفحص.", benefits: "فوائد للمريض", consider: "اعتبارات مهمة", img: "صورة داعمة — قيد التأكيد", all: "كل الخدمات", ask: "استفسر عن هذه الخدمة", note: "معلومات عامة فقط، ولا تغني عن التقييم السريري. وتختلف النتائج من شخص لآخر." },
} as const;
export const about = {
  en: {
    eyebrow: "About", title: "Dr. Hassan Mansy",
    bio: "Dr. Hassan Mansy is a dentist based in Port Said, Egypt, and a Prosthodontics Master's Candidate. His work centres on precision, aesthetics and natural-looking results.",
    eduTitle: "Education & training", eduRows: ["Bachelor's degree in Dentistry", "Master's programme in Prosthodontics (in progress)", "Further training and courses"], eduNote: "Institution and dates pending",
    intTitle: "Professional interests", ints: ["Prosthodontics", "Aesthetic and restorative dentistry"],
    philTitle: "Clinical philosophy", phil: "Good dentistry respects both how teeth work and how they look. Treatment is planned around the individual, explained clearly, and carried out with attention to detail.",
    careTitle: "Approach to patient care", care: ["Listen first, then examine", "Explain options, considerations and limits", "Plan treatment together", "Set honest expectations"],
    valTitle: "Professional values", draft: "Draft copy — pending approval", ask: "Book an appointment",
  },
  ar: {
    eyebrow: "عن الدكتور", title: "د. حسن منسي",
    bio: "د. حسن منسي طبيب أسنان في بورسعيد، مصر، وطالب ماجستير في التركيبات السنية. يتمحور عمله حول الدقة والجمالية والنتائج الطبيعية.",
    eduTitle: "التعليم والتدريب", eduRows: ["بكالوريوس طب وجراحة الفم والأسنان", "برنامج الماجستير في التركيبات السنية (قيد الدراسة)", "دورات وتدريب إضافي"], eduNote: "الجهة والتواريخ قيد التأكيد",
    intTitle: "الاهتمامات المهنية", ints: ["التركيبات السنية", "طب الأسنان التجميلي والترميمي"],
    philTitle: "الفلسفة العلاجية", phil: "طب الأسنان الجيد يحترم وظيفة الأسنان ومظهرها معًا. يُخطَّط العلاج بحسب كل شخص، ويُشرح بوضوح، وينفَّذ بعناية بالتفاصيل.",
    careTitle: "أسلوب رعاية المريض", care: ["الإصغاء أولًا ثم الفحص", "شرح الخيارات والاعتبارات والحدود", "التخطيط للعلاج معًا", "توقعات صادقة"],
    valTitle: "القيم المهنية", draft: "نص مبدئي — بانتظار الموافقة", ask: "احجز موعدًا",
  },
} as const;
