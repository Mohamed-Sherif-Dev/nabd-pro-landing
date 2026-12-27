import {
  BatteryCharging,
  Droplets,
  Feather,
  Volume2,
  type LucideIcon,
} from "lucide-react";
import type { BenefitIconName } from "@/types/product";
import { productConfig } from "@/config/product";
import { SectionHeading } from "@/components/ui/SectionHeading";

const BENEFIT_ICON_MAP: Record<BenefitIconName, LucideIcon> = {
  "volume-2": Volume2,
  "battery-charging": BatteryCharging,
  droplets: Droplets,
  feather: Feather,
};

export function BenefitsSection() {
  return (
    <section id="benefits" className="border-y border-line bg-surface py-14 sm:py-20">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="ليه نَبْض برو؟"
          title="مصممة لتفاصيل يومك الفعلية"
          subtitle="مواصفات عملية تركز على وضوح الصوت، الراحة، والاعتمادية بدون مبالغات."
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {productConfig.benefits.map((benefit) => {
            const Icon = BENEFIT_ICON_MAP[benefit.icon];
            return (
              <article
                key={benefit.id}
                className="flex flex-col rounded-2xl border border-line bg-canvas p-5 transition-colors hover:border-cyan-deep/40 sm:p-6"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand text-cyan-electric">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>

                <h3 className="mt-4 text-base font-bold text-brand sm:text-lg">
                  {benefit.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {benefit.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}