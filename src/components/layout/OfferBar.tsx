import { Clock } from "lucide-react";
import { siteConfig } from "@/config/site";
import { CountdownTimer } from "@/components/ui/CountdownTimer";

export function OfferBar() {
  return (
    <div className="border-b border-white/10 bg-midnight text-white">
      <div className="mx-auto flex max-w-[1160px] flex-wrap items-center justify-center gap-x-4 gap-y-2 px-4 py-2 sm:justify-between sm:px-6 lg:px-8">
        <p className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-200 sm:text-sm">
          <Clock className="h-4 w-4 shrink-0 text-amber-offer" aria-hidden="true" />
          <span>{siteConfig.offerLabel}</span>
        </p>

        <CountdownTimer
          targetIso={siteConfig.offerEndsAtIso}
          expiredLabel={siteConfig.offerExpiredLabel}
          compact
        />
      </div>
    </div>
  );
}