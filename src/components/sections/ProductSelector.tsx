"use client";

import Image from "next/image";
import { ArrowDownLeft, Check } from "lucide-react";
import type {
  PackageId,
  PricingSummary,
  ProductColor,
  ProductColorId,
  ProductPackage,
} from "@/types/product";
import { productConfig } from "@/config/product";
import { siteConfig } from "@/config/site";
import { calculatePricingSummary, formatPrice } from "@/lib/pricing";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface ProductSelectorProps {
  selectedColor: ProductColor;
  selectedPackage: ProductPackage;
  pricing: PricingSummary;
  onSelectColor: (colorId: ProductColorId) => void;
  onSelectPackage: (packageId: PackageId) => void;
}

export function ProductSelector({
  selectedColor,
  selectedPackage,
  pricing,
  onSelectColor,
  onSelectPackage,
}: ProductSelectorProps) {
  return (
    <section id="selector" className="bg-canvas py-14 sm:py-20">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="خصّص طلبك"
          title="اختر اللون والباقة المناسبة ليك"
          subtitle="كل تغيير هنا بيتحدث تلقائيًا في السعر وملخص الطلب بالأسفل."
        />

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* صورة المعاينة التفاعلية */}
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <div className="relative aspect-square w-full overflow-hidden rounded-3xl border border-line bg-midnight p-6">
              {pricing.discountPercent > 0 ? (
                <span className="absolute right-4 top-4 z-10 rounded-full bg-amber-offer px-3 py-1 text-xs font-bold text-midnight tabular-nums">
                  وفّر {pricing.discountPercent}%
                </span>
              ) : null}

              <Image
                key={selectedColor.id}
                src={selectedColor.image}
                alt={selectedColor.alt}
                fill
                sizes="(max-width: 1024px) 92vw, 440px"
                className="animate-product-fade object-contain p-5"
              />

              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-xl border border-white/10 bg-navy-surface/90 px-4 py-2.5 text-white backdrop-blur-sm">
                <div className="flex items-center gap-2">
                  <span
                    className="h-4 w-4 rounded-full border border-white/40"
                    style={{ backgroundColor: selectedColor.hex }}
                    aria-hidden="true"
                  />
                  <span className="text-xs font-semibold sm:text-sm">
                    {selectedColor.nameAr}
                  </span>
                </div>
                <span className="text-xs text-muted-dark">
                  {selectedColor.nameEn}
                </span>
              </div>
            </div>
          </div>

          {/* خيارات اللون والباقة */}
          <div className="space-y-8 lg:col-span-7">
            {/* أولًا: اختيار اللون */}
            <div className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-bold text-brand sm:text-lg">
                  1. اختر اللون
                </h3>
                <span className="rounded-lg bg-canvas px-2.5 py-1 text-xs font-semibold text-cyan-deep">
                  {selectedColor.nameAr}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-3">
                {productConfig.colors.map((color) => {
                  const isActive = color.id === selectedColor.id;
                  return (
                    <button
                      key={color.id}
                      type="button"
                      onClick={() => onSelectColor(color.id)}
                      aria-pressed={isActive}
                      className={`group flex flex-col items-center gap-2.5 rounded-2xl border-2 px-3 py-4 text-center transition-all ${
                        isActive
                          ? "border-cyan-deep bg-sky-50"
                          : "border-line bg-surface hover:border-slate-300"
                      }`}
                    >
                      <span
                        className={`relative flex h-10 w-10 items-center justify-center rounded-full border shadow-sm transition-transform ${
                          isActive
                            ? "scale-105 border-cyan-deep"
                            : "border-slate-300 group-hover:scale-105"
                        }`}
                        style={{ backgroundColor: color.hex }}
                      >
                        {isActive ? (
                          <Check
                            className={`h-5 w-5 ${
                              color.id === "silver" ? "text-brand" : "text-white"
                            }`}
                            aria-hidden="true"
                          />
                        ) : null}
                      </span>

                      <span className="text-xs font-bold text-brand sm:text-sm">
                        {color.nameAr}
                      </span>
                      <span className="text-[11px] text-muted">
                        {color.nameEn}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* ثانيًا: اختيار الباقة */}
            <div className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
              <h3 className="text-base font-bold text-brand sm:text-lg">
                2. اختر الباقة
              </h3>

              <div className="mt-4 space-y-3">
                {productConfig.packages.map((pkg) => {
                  const isActive = pkg.id === selectedPackage.id;
                  const pkgPricing = calculatePricingSummary(pkg);

                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => onSelectPackage(pkg.id)}
                      aria-pressed={isActive}
                      className={`relative flex w-full flex-col gap-3 rounded-2xl border-2 p-4 text-start transition-all sm:flex-row sm:items-center sm:justify-between sm:p-5 ${
                        isActive
                          ? "border-cyan-deep bg-sky-50"
                          : "border-line bg-surface hover:border-slate-300"
                      }`}
                    >
                      {pkg.badge ? (
                        <span className="absolute -top-3 left-4 rounded-full bg-amber-offer px-3 py-0.5 text-[11px] font-bold text-midnight">
                          {pkg.badge}
                        </span>
                      ) : null}

                      <div className="flex items-start gap-3">
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
                            isActive
                              ? "border-cyan-deep bg-cyan-deep text-white"
                              : "border-slate-300 bg-white"
                          }`}
                        >
                          {isActive ? (
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : null}
                        </span>

                        <div>
                          <span className="block text-sm font-bold text-brand sm:text-base">
                            {pkg.title}
                          </span>
                          <span className="mt-0.5 block text-xs text-muted sm:text-sm">
                            {pkg.subtitle}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-baseline justify-between gap-3 border-t border-line/70 pt-3 sm:flex-col sm:items-end sm:border-0 sm:pt-0">
                        <span className="text-lg font-bold text-brand tabular-nums sm:text-xl">
                          {formatPrice(pkgPricing.price, siteConfig.currencyLabel)}
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-muted line-through tabular-nums">
                            {formatPrice(
                              pkgPricing.originalPrice,
                              siteConfig.currencyLabel,
                            )}
                          </span>
                          {pkgPricing.discountPercent > 0 ? (
                            <span className="rounded bg-amber-offer/15 px-1.5 py-0.5 text-[11px] font-bold text-amber-700 tabular-nums">
                              -{pkgPricing.discountPercent}%
                            </span>
                          ) : null}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* ملخص سريع وزر انتقال مباشر للنموذج */}
              <div className="mt-5 flex flex-col items-stretch justify-between gap-4 rounded-xl bg-canvas p-4 sm:flex-row sm:items-center">
                <div>
                  <p className="text-xs text-muted">
                    اختيارك الحالي: {selectedColor.nameAr} • {selectedPackage.title}
                  </p>
                  <p className="mt-0.5 text-lg font-bold text-brand tabular-nums">
                    {formatPrice(pricing.price, siteConfig.currencyLabel)}
                    {pricing.discountAmount > 0 ? (
                      <span className="mr-2 text-xs font-semibold text-cyan-deep">
                        (توفير{" "}
                        {formatPrice(
                          pricing.discountAmount,
                          siteConfig.currencyLabel,
                        )}
                        )
                      </span>
                    ) : null}
                  </p>
                </div>

                <a
                  href="#order-form"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-navy-surface"
                >
                  <span>أكمل بيانات الطلب</span>
                  <ArrowDownLeft className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}