"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { productConfig } from "@/config/product";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(
    productConfig.faqs[0]?.id ?? null,
  );

  const handleToggle = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section id="faq" className="border-y border-line bg-surface py-14 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="الأسئلة الشائعة"
          title="كل اللي محتاج تعرفه قبل ما تطلب"
        />

        <div className="mt-10 space-y-3">
          {productConfig.faqs.map((faq) => {
            const isOpen = openId === faq.id;
            const panelId = `faq-panel-${faq.id}`;
            const buttonId = `faq-button-${faq.id}`;

            return (
              <div
                key={faq.id}
                className={`overflow-hidden rounded-2xl border transition-colors ${
                  isOpen ? "border-cyan-deep/50 bg-sky-50/40" : "border-line bg-canvas"
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => handleToggle(faq.id)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-start text-sm font-bold text-brand sm:text-base"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-cyan-deep transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={isOpen ? "block" : "hidden"}
                >
                  <p className="border-t border-line/60 px-5 pb-5 pt-3 text-sm leading-relaxed text-muted">
                    {faq.answer}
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