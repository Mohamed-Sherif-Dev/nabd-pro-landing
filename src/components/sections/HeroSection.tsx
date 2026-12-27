"use client";

import Image from "next/image";
import { ArrowDownLeft, CheckCircle2, ShieldCheck } from "lucide-react";
import type {
  PricingSummary,
  ProductColor,
  ProductColorId,
} from "@/types/product";
import { productConfig } from "@/config/product";
import { siteConfig } from "@/config/site";
import { formatPrice } from "@/lib/pricing";

interface HeroSectionProps {
  selectedColor: ProductColor;
  onSelectColor: (colorId: ProductColorId) => void;
  pricing: PricingSummary;
}

export function HeroSection({
  selectedColor,
  onSelectColor,
  pricing,
}: HeroSectionProps) {
  return (
    <section id="top" className="bg-midnight text-white">
      <div className="mx-auto max-w-[1160px] px-4 pb-12 pt-8 sm:px-6 sm:pb-16 sm:pt-12 lg:px-8 lg:pb-20 lg:pt-14">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* العمود البصري (يظهر أعلى على الموبايل، ويسار على الديسكتوب في RTL) */}
          <div className="order-1 lg:order-2 lg:col-span-6">
            <div className="relative mx-auto aspect-square w-full max-w-[460px] overflow-hidden rounded-3xl border border-white/10 bg-navy-surface p-6 sm:p-8">
              {pricing.discountPercent > 0 ? (
                <span className="absolute right-4 top-4 z-10 inline-flex items-center rounded-full bg-amber-offer px-3.5 py-1.5 text-xs font-bold text-midnight tabular-nums sm:text-sm">
                  خصم {pricing.discountPercent}%
                </span>
              ) : null}

              <Image
                key={selectedColor.id}
                src={selectedColor.image}
                alt={selectedColor.alt}
                fill
                priority
                sizes="(max-width: 768px) 92vw, 460px"
                className="animate-product-fade object-contain p-4 sm:p-6"
              />
            </div>

            {/* مبدّل ألوان سريع أسفل صورة الـ Hero */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
              <span className="text-xs text-muted-dark">
                اللون:{" "}
                <strong className="font-semibold text-white">
                  {selectedColor.nameAr}
                </strong>
              </span>

              <div className="inline-flex items-center gap-2">
                {productConfig.colors.map((color) => {
                  const isActive = color.id === selectedColor.id;
                  return (
                    <button
                      key={color.id}
                      type="button"
                      onClick={() => onSelectColor(color.id)}
                      aria-label={`اختيار اللون ${color.nameAr}`}
                      aria-pressed={isActive}
                      className={`h-7 w-7 rounded-full border-2 transition-transform ${
                        isActive
                          ? "scale-110 border-cyan-electric ring-2 ring-cyan-electric/30"
                          : "border-white/25 hover:scale-105"
                      }`}
                      style={{ backgroundColor: color.hex }}
                    />
                  );
                })}
              </div>
            </div>
          </div>

          {/* عمود النصوص والسعر وزر التحويل */}
          <div className="order-2 text-center lg:order-1 lg:col-span-6 lg:text-start">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-electric/30 bg-cyan-electric/10 px-3 py-1 text-xs font-semibold text-cyan-electric">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {productConfig.nameAr} • {productConfig.nameEn}
              </span>
            </span>

            <h1 className="mt-4 text-[28px] font-bold leading-[1.2] tracking-tight text-white sm:text-4xl lg:text-[46px]">
              {productConfig.heroHeadline}
            </h1>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted-dark sm:text-base lg:mx-0">
              {productConfig.heroDescription}
            </p>

            {/* بلوك السعر */}
            <div className="mt-6 flex flex-wrap items-baseline justify-center gap-3 lg:justify-start">
              <span className="text-3xl font-bold text-white tabular-nums sm:text-4xl">
                {formatPrice(pricing.price, siteConfig.currencyLabel)}
              </span>

              {pricing.discountAmount > 0 ? (
                <>
                  <span className="text-base text-muted-dark line-through tabular-nums sm:text-lg">
                    {formatPrice(pricing.originalPrice, siteConfig.currencyLabel)}
                  </span>
                  <span className="rounded-lg bg-amber-offer/15 px-2.5 py-1 text-xs font-semibold text-amber-offer tabular-nums">
                    وفر {formatPrice(pricing.discountAmount, siteConfig.currencyLabel)}
                  </span>
                </>
              ) : null}
            </div>

            {/* أزرار الإجراء */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <a
                href="#order-form"
                className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-cyan-electric px-7 py-3.5 text-base font-bold text-midnight transition-colors hover:bg-cyan-300 sm:w-auto"
              >
                <span>اطلب الآن</span>
                <ArrowDownLeft className="h-5 w-5" aria-hidden="true" />
              </a>

              <a
                href="#selector"
                className="inline-flex min-h-[52px] w-full items-center justify-center rounded-xl border border-white/15 bg-navy-surface px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white/35 sm:w-auto"
              >
                اختر اللون والباقة
              </a>
            </div>

            {/* سطر الثقة السريع */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-slate-300 lg:justify-start">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2
                  className="h-4 w-4 text-cyan-electric"
                  aria-hidden="true"
                />
                <span>معاينة قبل الاستلام</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2
                  className="h-4 w-4 text-cyan-electric"
                  aria-hidden="true"
                />
                <span>الدفع عند الاستلام</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}