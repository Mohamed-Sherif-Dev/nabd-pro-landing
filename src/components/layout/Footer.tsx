import { MessageCircle } from "lucide-react";
import { productConfig } from "@/config/product";
import { siteConfig } from "@/config/site";
import { buildDeveloperWhatsAppUrl } from "@/lib/whatsapp";
import { BrandLogo } from "@/components/ui/BrandLogo";

export function Footer() {
  const developerWhatsAppUrl = buildDeveloperWhatsAppUrl({
    developerWhatsAppNumber: siteConfig.developerWhatsAppNumber,
    developerName: siteConfig.developerName,
    demoName: `${productConfig.nameAr} (${productConfig.nameEn})`,
  });

  return (
    <footer className="border-t border-white/10 bg-midnight pb-24 pt-12 text-white md:pb-12">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-center">
          <div>
            <BrandLogo variant="dark" />
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-dark">
              {productConfig.tagline} {productConfig.shippingNote}.
            </p>
          </div>

          <a
            href="#order-form"
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-white/15 bg-navy-surface px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-cyan-electric/50 hover:text-cyan-electric"
          >
            العودة لنموذج الطلب
          </a>
        </div>

        <div className="mt-8 rounded-2xl border border-white/10 bg-navy-surface/70 p-5 sm:p-6">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
            <div className="space-y-1.5">
              <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
                {siteConfig.developerFooterText}
              </p>
              <p className="text-sm font-semibold text-cyan-electric">
                تنفيذ: {siteConfig.developerName}.
              </p>
            </div>

            <a
              href={developerWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-whatsapp px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-whatsapp-hover md:w-auto"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>اطلب صفحتك عبر واتساب</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}