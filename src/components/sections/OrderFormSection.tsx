"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import type {
  OrderFormErrors,
  OrderFormValues,
  PackageId,
  PricingSummary,
  ProductColor,
  ProductPackage,
} from "@/types/product";
import { EGYPT_GOVERNORATES } from "@/config/governorates";
import { productConfig } from "@/config/product";
import { siteConfig } from "@/config/site";
import { trackInitiateCheckout, trackWhatsAppLead } from "@/lib/analytics";
import { formatPrice } from "@/lib/pricing";
import { hasFormErrors, validateOrderForm } from "@/lib/validation";
import { buildInquiryWhatsAppUrl, buildOrderWhatsAppUrl } from "@/lib/whatsapp";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface OrderFormSectionProps {
  selectedColor: ProductColor;
  selectedPackage: ProductPackage;
  pricing: PricingSummary;
  onSelectPackage: (packageId: PackageId) => void;
}

const INITIAL_VALUES: OrderFormValues = {
  fullName: "",
  phone: "",
  governorate: "",
  address: "",
};

export function OrderFormSection({
  selectedColor,
  selectedPackage,
  pricing,
  onSelectPackage,
}: OrderFormSectionProps) {
  const [values, setValues] = useState<OrderFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<OrderFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [lastOrderUrl, setLastOrderUrl] = useState<string | null>(null);

  const inquiryUrl = buildInquiryWhatsAppUrl({
    sellerWhatsAppNumber: siteConfig.sellerWhatsAppNumber,
    productName: `${productConfig.nameAr} (${productConfig.nameEn})`,
    color: selectedColor,
    pkg: selectedPackage,
    currencyLabel: siteConfig.currencyLabel,
  });

  const handleFieldChange = (field: keyof OrderFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));

    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationErrors = validateOrderForm(values);
    if (hasFormErrors(validationErrors)) {
      setErrors(validationErrors);
      setLastOrderUrl(null);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    const productFullName = `${productConfig.nameAr} (${productConfig.nameEn})`;
    trackInitiateCheckout(productFullName, pricing.price, pricing.quantity);

    const orderUrl = buildOrderWhatsAppUrl({
      sellerWhatsAppNumber: siteConfig.sellerWhatsAppNumber,
      productName: productFullName,
      color: selectedColor,
      pkg: selectedPackage,
      pricing,
      currencyLabel: siteConfig.currencyLabel,
      form: values,
    });

    setLastOrderUrl(orderUrl);
    trackWhatsAppLead(productFullName, pricing.price, pricing.quantity);

    window.setTimeout(() => {
      window.open(orderUrl, "_blank", "noopener,noreferrer");
      setIsSubmitting(false);
    }, 220);
  };

  return (
    <section id="order-form" className="bg-canvas py-14 sm:py-20">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="الخطوة الأخيرة"
          title="املأ بياناتك لتأكيد الطلب عبر واتساب"
          subtitle="لا يوجد دفع إلكتروني مطلوب الآن — جهّز رسالة طلبك وأرسلها على واتساب لتأكيد التوصيل."
        />

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
          {/* ملخص الطلب الديناميكي */}
          <aside className="rounded-3xl border border-line bg-surface p-5 sm:p-6 lg:sticky lg:top-24 lg:order-2 lg:col-span-5">
            <h3 className="text-base font-bold text-brand sm:text-lg">
              ملخص طلبك
            </h3>

            <div className="mt-4 flex items-center gap-4 rounded-2xl bg-canvas p-3.5">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-midnight p-2">
                <Image
                  src={selectedColor.image}
                  alt={selectedColor.alt}
                  fill
                  sizes="80px"
                  className="object-contain p-1.5"
                />
              </div>

              <div className="min-w-0">
                <p className="text-sm font-bold text-brand">
                  {productConfig.nameAr} — {productConfig.nameEn}
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-muted">
                  <span
                    className="h-3 w-3 rounded-full border border-slate-300"
                    style={{ backgroundColor: selectedColor.hex }}
                    aria-hidden="true"
                  />
                  <span>اللون: {selectedColor.nameAr}</span>
                </p>
                <p className="mt-0.5 text-xs font-medium text-cyan-deep">
                  {selectedPackage.title} ({pricing.quantity}{" "}
                  {pricing.quantity === 1 ? "قطعة" : "قطع"})
                </p>
              </div>
            </div>

            <dl className="mt-5 space-y-2.5 border-t border-line pt-4 text-sm">
              <div className="flex items-center justify-between text-muted">
                <dt>السعر قبل الخصم</dt>
                <dd className="line-through tabular-nums">
                  {formatPrice(pricing.originalPrice, siteConfig.currencyLabel)}
                </dd>
              </div>

              {pricing.discountAmount > 0 ? (
                <div className="flex items-center justify-between text-cyan-deep">
                  <dt>التوفير ({pricing.discountPercent}%)</dt>
                  <dd className="font-semibold tabular-nums">
                    - {formatPrice(pricing.discountAmount, siteConfig.currencyLabel)}
                  </dd>
                </div>
              ) : null}

              <div className="flex items-center justify-between border-t border-line pt-3 text-base font-bold text-brand">
                <dt>الإجمالي</dt>
                <dd className="text-xl tabular-nums">
                  {formatPrice(pricing.price, siteConfig.currencyLabel)}
                </dd>
              </div>
            </dl>

            <p className="mt-4 flex items-center gap-2 rounded-xl bg-canvas px-3.5 py-2.5 text-xs text-muted">
              <ShieldCheck
                className="h-4 w-4 shrink-0 text-cyan-deep"
                aria-hidden="true"
              />
              <span>{productConfig.warrantyNote}</span>
            </p>

            {/* زر واتساب مباشر للاستفسار قبل الطلب */}
            <a
              href={inquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border border-whatsapp/30 bg-green-50 px-4 py-2.5 text-sm font-semibold text-whatsapp transition-colors hover:bg-green-100"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>عندك سؤال؟ تواصل معنا على واتساب</span>
            </a>
          </aside>

          {/* نموذج البيانات */}
          <div className="rounded-3xl border border-line bg-surface p-5 sm:p-8 lg:order-1 lg:col-span-7">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* الاسم بالكامل */}
              <div>
                <label
                  htmlFor="fullName"
                  className="mb-1.5 block text-sm font-semibold text-brand"
                >
                  الاسم بالكامل
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  placeholder="مثال: أحمد محمد علي"
                  value={values.fullName}
                  onChange={(e) => handleFieldChange("fullName", e.target.value)}
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={errors.fullName ? "fullName-error" : undefined}
                  className={`min-h-[48px] w-full rounded-xl border px-4 py-3 text-sm text-brand placeholder:text-slate-400 transition-colors ${
                    errors.fullName
                      ? "border-red-500 bg-red-50/40"
                      : "border-line bg-canvas focus:border-cyan-deep focus:bg-white"
                  }`}
                />
                {errors.fullName ? (
                  <p
                    id="fullName-error"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.fullName}</span>
                  </p>
                ) : null}
              </div>

              {/* رقم الموبايل */}
              <div>
                <label
                  htmlFor="phone"
                  className="mb-1.5 block text-sm font-semibold text-brand"
                >
                  رقم الموبايل (مصر)
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  dir="ltr"
                  autoComplete="tel"
                  placeholder="01XXXXXXXXX"
                  value={values.phone}
                  onChange={(e) => handleFieldChange("phone", e.target.value)}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? "phone-error" : undefined}
                  className={`min-h-[48px] w-full rounded-xl border px-4 py-3 text-end text-sm text-brand tabular-nums placeholder:text-end placeholder:text-slate-400 transition-colors ${
                    errors.phone
                      ? "border-red-500 bg-red-50/40"
                      : "border-line bg-canvas focus:border-cyan-deep focus:bg-white"
                  }`}
                />
                {errors.phone ? (
                  <p
                    id="phone-error"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.phone}</span>
                  </p>
                ) : null}
              </div>

              {/* المحافظة والباقة */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="governorate"
                    className="mb-1.5 block text-sm font-semibold text-brand"
                  >
                    المحافظة
                  </label>
                  <select
                    id="governorate"
                    name="governorate"
                    value={values.governorate}
                    onChange={(e) =>
                      handleFieldChange("governorate", e.target.value)
                    }
                    aria-invalid={Boolean(errors.governorate)}
                    aria-describedby={
                      errors.governorate ? "governorate-error" : undefined
                    }
                    className={`min-h-[48px] w-full rounded-xl border px-4 py-3 text-sm text-brand transition-colors ${
                      errors.governorate
                        ? "border-red-500 bg-red-50/40"
                        : "border-line bg-canvas focus:border-cyan-deep focus:bg-white"
                    }`}
                  >
                    <option value="">اختر المحافظة</option>
                    {EGYPT_GOVERNORATES.map((gov) => (
                      <option key={gov} value={gov}>
                        {gov}
                      </option>
                    ))}
                  </select>
                  {errors.governorate ? (
                    <p
                      id="governorate-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
                    >
                      <AlertCircle
                        className="h-3.5 w-3.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{errors.governorate}</span>
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="packageId"
                    className="mb-1.5 block text-sm font-semibold text-brand"
                  >
                    الباقة / الكمية
                  </label>
                  <select
                    id="packageId"
                    name="packageId"
                    value={selectedPackage.id}
                    onChange={(e) =>
                      onSelectPackage(e.target.value as PackageId)
                    }
                    className="min-h-[48px] w-full rounded-xl border border-line bg-canvas px-4 py-3 text-sm text-brand transition-colors focus:border-cyan-deep focus:bg-white"
                  >
                    {productConfig.packages.map((pkg) => (
                      <option key={pkg.id} value={pkg.id}>
                        {pkg.title} —{" "}
                        {formatPrice(pkg.price, siteConfig.currencyLabel)}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* العنوان بالتفصيل */}
              <div>
                <label
                  htmlFor="address"
                  className="mb-1.5 block text-sm font-semibold text-brand"
                >
                  العنوان بالتفصيل
                </label>
                <textarea
                  id="address"
                  name="address"
                  rows={3}
                  autoComplete="street-address"
                  placeholder="الحي / المنطقة، اسم الشارع، رقم العقار، الدور أو أقرب علامة مميزة"
                  value={values.address}
                  onChange={(e) => handleFieldChange("address", e.target.value)}
                  aria-invalid={Boolean(errors.address)}
                  aria-describedby={errors.address ? "address-error" : undefined}
                  className={`w-full rounded-xl border px-4 py-3 text-sm leading-relaxed text-brand placeholder:text-slate-400 transition-colors ${
                    errors.address
                      ? "border-red-500 bg-red-50/40"
                      : "border-line bg-canvas focus:border-cyan-deep focus:bg-white"
                  }`}
                />
                {errors.address ? (
                  <p
                    id="address-error"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.address}</span>
                  </p>
                ) : null}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex min-h-[54px] w-full items-center justify-center gap-2 rounded-xl bg-whatsapp px-6 py-3.5 text-base font-bold text-white transition-colors hover:bg-whatsapp-hover disabled:cursor-not-allowed disabled:opacity-75"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                    <span>جاري تجهيز رسالة واتساب...</span>
                  </>
                ) : (
                  <>
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    <span>تأكيد الطلب عبر واتساب</span>
                  </>
                )}
              </button>

              <p className="text-center text-xs leading-relaxed text-muted">
                بالضغط على تأكيد الطلب، تُفتح محادثة واتساب برسالة مرتبة بكل
                التفاصيل. (النسخة الأولى تعتمد على واتساب مباشرة دون تسجيل في
                قاعدة بيانات).
              </p>

              {/* رسالة تأكيد ورابط احتياطي لو المتصفح منع فتح تبويب جديد */}
              {lastOrderUrl ? (
                <div
                  role="status"
                  className="rounded-2xl border border-green-200 bg-green-50 p-4 text-sm text-green-900"
                >
                  <p className="flex items-start gap-2 font-semibold">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-whatsapp"
                      aria-hidden="true"
                    />
                    <span>
                      تم تجهيز رسالة طلبك بنجاح. أرسل الرسالة في واتساب ليتم
                      التواصل معك وتأكيد الشحن.
                    </span>
                  </p>
                  <a
                    href={lastOrderUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-whatsapp underline underline-offset-4 hover:text-whatsapp-hover"
                  >
                    إذا لم يُفتح واتساب تلقائيًا، اضغط هنا
                  </a>
                </div>
              ) : null}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}