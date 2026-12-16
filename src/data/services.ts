import type { FaqItem, ServiceItem } from '../types';

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'domestic-recruitment',
    slug: 'domestic-recruitment',
    icon: 'home',
    title: {
      ar: 'استقدام العمالة المنزلية',
      en: 'Domestic Workers Recruitment',
    },
    shortDescription: {
      ar: 'نوفر خيارات متنوعة من العاملات المنزليات لمساعدتك في التنظيف والترتيب والمهام اليومية بكفاءة وخصوصية.',
      en: 'Diverse options of domestic helpers to assist with daily housekeeping, organization, and home routines with care.',
    },
    details: {
      ar: 'نساعد العائلات في دبي والإمارات على اختيار العاملة المنزلية المناسبة لطبيعة المنزل وحجمه والمتطلبات اليومية، مع توضيح كافة خطوات الاستقدام والإجراءات بوضوح تام منذ التواصل الأول وحتى إتمام الطلب.',
      en: 'We help families in Dubai and across the UAE choose a domestic worker suited to their home size and daily needs, guiding you clearly through every step from initial inquiry to completion.',
    },
    highlights: [
      { ar: 'استعراض ملفات متعددة قبل الاختيار', en: 'Multiple profiles to review before choosing' },
      { ar: 'متابعة واضحة لحالة الطلب', en: 'Clear follow-up on request status' },
      { ar: 'تواصل مباشر مع فريق خدمة العملاء', en: 'Direct communication with customer care' },
    ],
  },
  {
    id: 'nannies',
    slug: 'nannies',
    icon: 'baby',
    title: {
      ar: 'المربيات',
      en: 'Nannies',
    },
    shortDescription: {
      ar: 'مربيات ذوات خبرة في رعاية الأطفال وتنظيم أوقاتهم اليومية ومتابعة الأنشطة المنزلية والتعليمية المناسبة.',
      en: 'Experienced nannies attentive to children’s daily routines, meals, hygiene, and age-appropriate activities.',
    },
    details: {
      ar: 'ندرك أهمية اختيار الشخص المناسب لرعاية أطفالك. نعرض عليك خيارات لمربيات يمتلكن مهارات عملية في العناية اليومية بالأطفال والتواصل الهادئ مع العائلة والالتزام بروتين المنزل.',
      en: 'We understand how important choosing the right caregiver is. We present nanny options with practical childcare skills, calm communication, and consistency with your family routine.',
    },
    highlights: [
      { ar: 'رعاية يومية شاملة للأطفال', en: 'Attentive daily childcare support' },
      { ar: 'تنظيم مواعيد النوم والوجبات', en: 'Meal and sleep routine organization' },
      { ar: 'دعم الأنشطة المنزلية والترتيب', en: 'Support with home activities and tidiness' },
    ],
  },
  {
    id: 'babysitters',
    slug: 'babysitters',
    icon: 'heart',
    title: {
      ar: 'جليسات الأطفال',
      en: 'Babysitters',
    },
    shortDescription: {
      ar: 'خيارات مناسبة للأسر التي تحتاج إلى مساندة موثوقة في متابعة الأطفال أثناء أوقات العمل أو الانشغال اليومي.',
      en: 'Reliable support options for families needing attentive supervision for children during busy schedules.',
    },
    details: {
      ar: 'سواء كنت تبحث عن مساندة في رعاية الرضّع أو الأطفال الأكبر سناً، نساعدك في التعرف على الخيارات المتاحة ومراجعة المهارات واللغات المناسبة للتفاهم مع أطفالك.',
      en: 'Whether you need attentive care for infants or older children, we help you review available profiles, skills, and spoken languages that fit your household.',
    },
    highlights: [
      { ar: 'إشراف هادئ ومنتظم على الأطفال', en: 'Calm and attentive child supervision' },
      { ar: 'مرونة في اختيار اللغات المناسبة', en: 'Language compatibility options' },
      { ar: 'التزام بمعايير السلامة المنزلية', en: 'Awareness of home safety practices' },
    ],
  },
  {
    id: 'cooks',
    slug: 'cooks',
    icon: 'chef',
    title: {
      ar: 'الطاهيات',
      en: 'Cooks & Kitchen Helpers',
    },
    shortDescription: {
      ar: 'طاهيات ومساعدات مطبخ يتمتعن بمهارات إعداد الوجبات المنزلية اليومية والالتزام بالنظافة وتنظيم المطبخ.',
      en: 'Skilled home cooks and kitchen helpers experienced in preparing daily family meals and maintaining clean kitchens.',
    },
    details: {
      ar: 'نساعدك في الوصول إلى خيارات متخصصة في تحضير الوجبات العائلية المتنوعة، من المأكولات العربية والخليجية إلى الأطباق العالمية البسيطة، مع الحرص على النظافة وترتيب المطبخ.',
      en: 'We connect you with profiles experienced in preparing everyday family dishes, from Arabic and Gulf cuisine to international home cooking, with strong kitchen hygiene.',
    },
    highlights: [
      { ar: 'تحضير الوجبات اليومية للعائلة', en: 'Daily family meal preparation' },
      { ar: 'النظافة والالتزام بترتيب المطبخ', en: 'Cleanliness and kitchen organization' },
      { ar: 'تنوع في مهارات الطهي المنزلي', en: 'Diverse home-cooking capabilities' },
    ],
  },
  {
    id: 'home-care',
    slug: 'home-care',
    icon: 'sparkles',
    title: {
      ar: 'خدمات الرعاية المنزلية',
      en: 'Home Care Services',
    },
    shortDescription: {
      ar: 'دعم منزلي شامل يشمل المساعدة اليومية، ترتيب الغرف، الغسيل والكي، ومساندة احتياجات أفراد الأسرة.',
      en: 'Comprehensive household assistance covering daily upkeep, laundry, ironing, and attentive support for family members.',
    },
    details: {
      ar: 'خدمات موجهة للعائلات الباحثة عن بيئة منزلية مريحة ومنظمة طوال الأسبوع. نحرص على توضيح مهارات كل ملف قبل الاختيار لضمان توافق الخبرة مع احتياجات بيتك.',
      en: 'Designed for households seeking a calm, well-kept home throughout the week. We clarify each profile’s skills upfront to match experience with your home priorities.',
    },
    highlights: [
      { ar: 'تنظيف وترتيب شامل للمنزل', en: 'Full household tidying and upkeep' },
      { ar: 'العناية بالغسيل والكي', en: 'Laundry and ironing care' },
      { ar: 'مساندة لطيفة لكبار السن عند الحاجة', en: 'Gentle everyday assistance for elders when needed' },
    ],
  },
  {
    id: 'elder-care',
    slug: 'elder-care',
    icon: 'heart',
    title: {
      ar: 'مساعدة كبار السن',
      en: 'Senior Support',
    },
    shortDescription: {
      ar: 'رعاية يومية هادئة ومساندة في الحركة والوجبات والترتيب لكبار السن داخل بيئة المنزل.',
      en: 'Calm daily assistance with routines, meals, and comfort for senior family members at home.',
    },
    details: {
      ar: 'نوفر خيارات مساندة لكبار السن تركز على الصبر، والاهتمام بالراحة اليومية، ومساعدة الأسرة في تنظيم الوجبات والبيئة المنزلية الهادئة.',
      en: 'We offer senior support profiles focused on patience, daily comfort, meal assistance, and maintaining a calm home environment.',
    },
    highlights: [
      { ar: 'مرافقة ومساندة يومية بلطف واهتمام', en: 'Gentle, attentive daily companionship' },
      { ar: 'تنظيم الوجبات والمهام المنزلية البسيطة', en: 'Meal preparation and light home upkeep' },
      { ar: 'التواصل الهادئ مع أفراد الأسرة', en: 'Calm communication with family members' },
    ],
  },
];

export const FAQ_DATA: FaqItem[] = [
  {
    id: 'faq-1',
    question: {
      ar: 'كيف يمكنني الاستفسار عن عاملة معينة من قائمة العاملات؟',
      en: 'How can I inquire about a specific worker from the directory?',
    },
    answer: {
      ar: 'يمكنك تصفح صفحة العاملات واستخدام الفلاتر للعثور على الخيار المناسب، ثم الضغط على زر "واتساب" ليفتح لك محادثة جاهزة تتضمن الرقم التعريفي للعاملة مباشرة.',
      en: 'Browse the Workers page and use the filters to narrow down options, then click "Inquire via WhatsApp" to open a pre-filled chat containing the worker’s reference ID.',
    },
  },
  {
    id: 'faq-2',
    question: {
      ar: 'هل أحتاج إلى إنشاء حساب لتصفح العاملات؟',
      en: 'Do I need to create an account to browse worker profiles?',
    },
    answer: {
      ar: 'لا، جميع الزوار يمكنهم تصفح صفحة العاملات واستخدام البحث والتصفية والاطلاع على تفاصيل كل ملف دون الحاجة إلى تسجيل حساب.',
      en: 'No. All visitors can browse the workers directory, use search and filters, and view individual profile details without registering an account.',
    },
  },
  {
    id: 'faq-3',
    question: {
      ar: 'هل الملفات المعروضة حالياً في الموقع متاحة فوراً؟',
      en: 'Are the profiles currently shown on the website immediately available?',
    },
    answer: {
      ar: 'تُحدّث قائمة الملفات المنشورة باستمرار، ويُعدّ الملف متاحاً فعلياً فقط بعد تأكيد فريق خدمة العملاء. تواصل معنا مباشرة عبر الهاتف أو واتساب لاستلام أحدث قائمة بالعاملات المتاحات وترشيح الأنسب لعائلتك.',
      en: 'The published roster is updated continuously, and a profile is considered available only after our customer care team confirms it. Contact us directly by phone or WhatsApp for the latest list of available workers and a tailored shortlist for your family.',
    },
  },
  {
    id: 'faq-4',
    question: {
      ar: 'أين يقع مكتب تدبير إيزي؟',
      en: 'Where is Tadbeer Easy located?',
    },
    answer: {
      ar: 'يقع المكتب في دبي – القرهود – الإمارات العربية المتحدة. يمكنك التواصل معنا عبر رقم الهاتف أو واتساب لتنسيق الزيارة أو الاستفسار عن الخدمات.',
      en: 'Our office is located in Al Garhoud, Dubai, United Arab Emirates. Please reach out by phone or WhatsApp to coordinate a visit or inquire about services.',
    },
  },
  {
    id: 'faq-5',
    question: {
      ar: 'ما هي اللغات المتوفرة في الموقع وخدمة العملاء؟',
      en: 'Which languages are supported on the website and by customer care?',
    },
    answer: {
      ar: 'الموقع متوفر بالكامل باللغتين العربية والإنجليزية مع دعم كامل لاتجاه النص RTL وLTR، ويمكنك التبديل بينهما في أي وقت من الشريط العلوي.',
      en: 'The website is fully available in both Arabic and English with full RTL and LTR layout support. You can switch languages anytime from the top header.',
    },
  },
  {
    id: 'faq-6',
    question: {
      ar: 'كيف تتم متابعة طلب الاستقدام بعد التواصل؟',
      en: 'How is a recruitment request followed up after contacting you?',
    },
    answer: {
      ar: 'عند تواصلك عبر واتساب أو نموذج الطلب، يراجع فريق خدمة العملاء متطلبات عائلتك (نوع الخدمة، اللغات، الخبرة المطلوبة) ويوافيك بالخيارات المناسبة والخطوات التالية بوضوح.',
      en: 'Once you reach out via WhatsApp or the request form, our customer care team reviews your family’s needs (service type, languages, experience) and shares suitable options and next steps.',
    },
  },
];
