"use client";

import { useEffect, useState } from "react";
import { ArrowDownLeft } from "lucide-react";
import type { PricingSummary, ProductColor } from "@/types/product";
import { siteConfig } from "@/config/site";
import { formatPrice } from "@/lib/pricing";

interface StickyMobileBarProps {
  selectedColor: ProductColor;
  pricing: PricingSummary;
}

export function StickyMobileBar({
  selectedColor,
  pricing,
}: StickyMobileBarProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    let isOrderFormInView = false;

    const updateVisibility = () => {
      const scrolledPastHero = window.scrollY > 420;
      setIsVisible(scrolledPastHero && !isOrderFormInView);
    };

    const orderSection = document.getElementById("order-form");
    const observer =
      orderSection !== null
        ? new IntersectionObserver(
            (entries) => {
              const entry = entries[0];
              isOrderFormInView = entry ? entry.isIntersecting : false;
              updateVisibility();
            },
            { threshold: 0.15 },
          )
        : null;

    if (orderSection && observer) {
      observer.observe(orderSection);
    }

    window.addEventListener("scroll", updateVisibility, { passive: true });
    updateVisibility();

    return () => {
      window.removeEventListener("scroll", updateVisibility);
      observer?.disconnect();
    };
  }, []);

  if (!isVisible) {
    return null;
  }

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 px-4 py-3 shadow-[0_-8px_24px_rgba(15,23,42,0.08)] backdrop-blur-md md:hidden"
      role="region"
      aria-label="شريط الطلب السريع"
    >
      <div className="mx-auto flex max-w-md items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-brand tabular-nums">
              {formatPrice(pricing.price, siteConfig.currencyLabel)}
            </span>
            {pricing.discountAmount > 0 ? (
              <span className="text-xs text-muted line-through tabular-nums">
                {formatPrice(pricing.originalPrice, siteConfig.currencyLabel)}
              </span>
            ) : null}
          </div>
          <p className="truncate text-xs text-muted">
            {selectedColor.nameAr} •{" "}
            {pricing.quantity === 1 ? "قطعة واحدة" : `${pricing.quantity} قطع`}
          </p>
        </div>

        <a
          href="#order-form"
          className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-1.5 rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-surface"
        >
          <span>اطلب الآن</span>
          <ArrowDownLeft className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}