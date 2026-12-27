import { ArrowDownLeft } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-midnight/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1160px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          aria-label="العودة لأعلى الصفحة"
          className="rounded-lg focus-visible:outline-cyan-electric"
        >
          <BrandLogo variant="dark" />
        </a>

        <a
          href="#order-form"
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-cyan-electric px-4 py-2 text-sm font-semibold text-midnight transition-colors hover:bg-cyan-300"
        >
          <span>اطلب الآن</span>
          <ArrowDownLeft className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </header>
  );
}