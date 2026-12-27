import type { ProductConfig } from "@/types/product";

export const productConfig: ProductConfig = {
  id: "nabd-pro-earbuds",
  nameAr: "نَبْض برو",
  nameEn: "Nabd Pro",
  tagline: "صوتك.. على مزاجك.",
  heroHeadline: "صوت نقي وراحة يومية.. من غير دوشة الأسلاك",
  heroDescription:
    "سماعات لاسلكية بتصميم مريح للأذن وعلبة شحن أنيقة تكفي يومك في المواصلات والشغل والتمرين.",
  defaultColorId: "black",
  defaultPackageId: "single",

  colors: [
    {
      id: "black",
      nameAr: "أسود مطفي",
      nameEn: "Black",
      hex: "#111827",
      image: "/images/product-black.jpg",
      alt: "سماعات نَبْض برو باللون الأسود المطفي مع علبة الشحن",
    },
    {
      id: "silver",
      nameAr: "فضي معدني",
      nameEn: "Silver",
      hex: "#CBD5E1",
      image: "/images/product-silver.jpg",
      alt: "سماعات نَبْض برو باللون الفضي المعدني مع علبة الشحن",
    },
    {
      id: "navy",
      nameAr: "كحلي داكن",
      nameEn: "Navy Blue",
      hex: "#1E3A5F",
      image: "/images/product-navy.jpg",
      alt: "سماعات نَبْض برو باللون الكحلي الداكن مع علبة الشحن",
    },
  ],

  packages: [
    {
      id: "single",
      title: "قطعة واحدة",
      subtitle: "مناسبة للاستخدام الشخصي اليومي",
      quantity: 1,
      price: 1199,
      originalPrice: 1699,
    },
    {
      id: "duo",
      title: "قطعتان (عرض التوفير)",
      subtitle: "سعر أفضل للقطعة الواحدة — لك ولشخص قريب",
      quantity: 2,
      price: 2099,
      originalPrice: 3398,
      badge: "الأكثر توفيرًا",
      isPopular: true,
    },
  ],

  trustItems: [
    {
      id: "inspect",
      title: "معاينة قبل الاستلام",
      description: "افحص المنتج وتأكد من اللون والمطابقة عند الاستلام.",
      icon: "shield-check",
    },
    {
      id: "shipping",
      title: "شحن سريع لجميع المحافظات",
      description: "توصيل منظم حتى باب المنزل حسب محافظتك.",
      icon: "truck",
    },
    {
      id: "exchange",
      title: "ضمان استبدال",
      description: "استبدال سهل في حال وجود عيب صناعة (قابل للتعديل حسب سياسة المتجر).",
      icon: "refresh-cw",
    },
  ],

  benefits: [
    {
      id: "sound",
      title: "صوت واضح ومتوازن",
      description:
        "تجربة استماع نقية للمكالمات والموسيقى مع توازن مريح بين الصوت العالي والبيس.",
      icon: "volume-2",
    },
    {
      id: "battery",
      title: "بطارية تكفي يومك",
      description:
        "استخدام ممتد مع علبة الشحن المحمولة لتظل متواصلًا دون قلق من نفاد البطارية.",
      icon: "battery-charging",
    },
    {
      id: "water-resistance",
      title: "مقاومة للمياه اليومية",
      description:
        "مصممة لتحمل الرذاذ الخفيف والتعرق وفق المواصفات الفعلية للنسخة المعتمدة.",
      icon: "droplets",
    },
    {
      id: "comfort",
      title: "تصميم مريح وخامات متينة",
      description:
        "وزن خفيف وثبات مريح في الأذن لساعات طويلة، مع تشطيب أنيق لعلبة الشحن.",
      icon: "feather",
    },
  ],

  showcase: [
    {
      id: "case-detail",
      title: "خامات وتشطيب متقن",
      caption: "علبة شحن مدمجة وسهلة الحمل داخل الجيب مع منفذ شحن عملي.",
      image: "/images/showcase-case.jpg",
      alt: "لقطة تفصيلية لعلبة شحن سماعات نَبْض برو",
    },
    {
      id: "ergonomic-fit",
      title: "تصميم ثابت ومريح",
      caption: "شكل انسيابي يناسب الاستخدام اليومي في المكالمات والتنقل.",
      image: "/images/showcase-fit.jpg",
      alt: "سماعتا نَبْض برو خارج العلبة لتوضيح التصميم المريح للأذن",
    },
    {
      id: "daily-lifestyle",
      title: "جاهزة لكل لحظات يومك",
      caption: "من المكتب للمواصلات إلى التمرين الخفيف بدون أسلاك متشابكة.",
      image: "/images/showcase-lifestyle.jpg",
      alt: "استخدام سماعات نَبْض برو في الروتين اليومي",
    },
  ],

  orderSteps: [
    {
      step: 1,
      title: "اختر اللون والباقة",
      description: "حدد اللون المفضل واختَر قطعة واحدة أو عرض القطعتين.",
    },
    {
      step: 2,
      title: "أدخل بيانات التوصيل",
      description: "املأ الاسم ورقم الموبايل والمحافظة والعنوان بالتفصيل.",
    },
    {
      step: 3,
      title: "أكد طلبك عبر واتساب",
      description: "تفتح رسالة مرتبة بكل تفاصيل طلبك لتأكيده والتواصل معك فورًا.",
    },
  ],

  reviews: [
    {
      id: "rev-1",
      name: "أحمد محمود",
      city: "القاهرة",
      rating: 5,
      comment:
        "الصوت في المكالمات واضح جدًا والعلبة شيك وخامتها محترمة، واللي طمني أكتر إني عاينتها قبل الاستلام.",
      purchasedVariant: "أسود مطفي — قطعة واحدة",
      dateLabel: "مراجعة تجريبية (Demo)",
      isDemo: true,
    },
    {
      id: "rev-2",
      name: "سارة خالد",
      city: "الإسكندرية",
      rating: 5,
      comment:
        "طلبت باقة القطعتين ليّ ولأختي، اللون الكحلي والفضي الاتنين شكلهم أجمل من الصور والتوصيل كان منظم.",
      purchasedVariant: "فضي معدني — قطعتان",
      dateLabel: "مراجعة تجريبية (Demo)",
      isDemo: true,
    },
    {
      id: "rev-3",
      name: "كريم حسن",
      city: "الجيزة",
      rating: 4,
      comment:
        "مريحة في الأذن ومش بتوقع مع المشي، وسعرها ممتاز مقابل الجودة. أنصح بيها للاستخدام اليومي.",
      purchasedVariant: "كحلي داكن — قطعة واحدة",
      dateLabel: "مراجعة تجريبية (Demo)",
      isDemo: true,
    },
  ],

  faqs: [
    {
      id: "faq-shipping",
      question: "ما هي مدة الشحن والتوصيل؟",
      answer:
        "يتم الشحن لجميع محافظات مصر خلال 2 إلى 4 أيام عمل حسب المحافظة. وتختلف تكلفة ومدة الشحن الدقيقة حسب سياسة المتجر وشركة التوصيل.",
    },
    {
      id: "faq-inspect",
      question: "هل يمكن معاينة المنتج قبل الاستلام؟",
      answer:
        "نعم، يمكنك معاينة المنتج والتأكد من مطابقة اللون والمحتويات مع المندوب قبل إتمام الدفع عند الاستلام.",
    },
    {
      id: "faq-exchange",
      question: "ما هي سياسة الاستبدال والضمان؟",
      answer:
        "يتوفر استبدال في حال وجود عيب صناعة وفق المدة والشروط التي يعتمدها المتجر. يمكنك تعديل نص السياسة بسهولة من ملف الإعدادات.",
    },
    {
      id: "faq-confirm",
      question: "كيف يتم تأكيد الطلب؟",
      answer:
        "بعد ملء البيانات والضغط على زر تأكيد الطلب، تُنشأ رسالة جاهزة بكل التفاصيل وتفتح لك مباشرة على واتساب لإرسالها وتأكيد الموعد مع فريق المتجر.",
    },
  ],

  shippingNote: "شحن لجميع المحافظات (2 – 4 أيام عمل وفق سياسة المتجر)",
  warrantyNote: "معاينة قبل الاستلام • سياسة استبدال قابلة للتعديل",
};