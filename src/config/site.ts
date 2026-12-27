import type { SiteConfig } from "@/types/product";

export const siteConfig: SiteConfig = {
  brandNameAr: "نَبْض",
  brandNameEn: "PRO",
  currencyLabel: "ج.م",
  locale: "ar_EG",
  // عدّل الرابط بعد الرفع على Vercel ليظهر بشكل صحيح عند المشاركة
  siteUrl: "https://nabd-pro-demo.vercel.app",
  // رقم واتساب المتجر (صيغة دولية بدون + أو مسافات)
  sellerWhatsAppNumber: "201000000000",
  // بيانات توقيع مطور الصفحة في الفوتر
  developerName: "محمد شريف",
  developerWhatsAppNumber: "201000000000",
  developerFooterText:
    "ده نموذج تجريبي — تقدر تمتلك صفحة بيع باسم متجرك ومنتجاتك في وقت قياسي وبسعر مناسب.",
  // تاريخ انتهاء العرض الحقيقي (لا يعاد تشغيله عند كل زيارة)
  offerEndsAtIso: "2026-12-31T23:59:59+02:00",
  offerLabel: "خصم لفترة محدودة ينتهي خلال",
  offerExpiredLabel: "الطلب متاح الآن بالكميات المتبقية",
  // اتركها null في الوضع التجريبي، وضع الـ ID لتفعيل التتبع تلقائيًا
  analytics: {
    metaPixelId: null,
    gaMeasurementId: null,
  },
};