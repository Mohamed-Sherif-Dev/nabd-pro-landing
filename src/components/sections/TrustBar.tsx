import { RefreshCw, ShieldCheck, Truck, type LucideIcon } from "lucide-react";
import type { TrustIconName } from "@/types/product";
import { productConfig } from "@/config/product";

const TRUST_ICON_MAP: Record<TrustIconName, LucideIcon> = {
  "shield-check": ShieldCheck,
  truck: Truck,
  "refresh-cw": RefreshCw,
};

export function TrustBar() {
  return (
    <section aria-label="مميزات الثقة والطلب" className="border-b border-line bg-surface">
      <div className="mx-auto max-w-[1160px] px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-5 md:grid-cols-3 md:gap-6">
          {productConfig.trustItems.map((item) => {
            const Icon = TRUST_ICON_MAP[item.icon];
            return (
              <div
                key={item.id}
                className="flex items-start gap-3.5 rounded-2xl border border-line bg-canvas p-4 md:border-0 md:bg-transparent md:p-0"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-deep/10 text-cyan-deep">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>

                <div>
                  <h3 className="text-sm font-bold text-brand sm:text-base">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted sm:text-sm">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}