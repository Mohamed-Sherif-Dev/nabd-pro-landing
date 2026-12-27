import { siteConfig } from "@/config/site";

interface BrandLogoProps {
  variant?: "dark" | "light";
}

export function BrandLogo({ variant = "dark" }: BrandLogoProps) {
  const isDarkSurface = variant === "dark";

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width="34"
        height="34"
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="64"
          height="64"
          rx="16"
          fill={isDarkSurface ? "#131C31" : "#0F172A"}
          stroke={isDarkSurface ? "rgba(6, 182, 212, 0.35)" : "none"}
          strokeWidth={isDarkSurface ? "2" : "0"}
        />
        <rect x="19" y="24" width="6" height="16" rx="3" fill="#FFFFFF" />
        <rect x="29" y="15" width="6" height="34" rx="3" fill="#06B6D4" />
        <rect x="39" y="22" width="6" height="20" rx="3" fill="#FFFFFF" />
      </svg>

      <span className="inline-flex items-center gap-1.5">
        <span
          className={`text-lg font-bold tracking-tight ${
            isDarkSurface ? "text-white" : "text-brand"
          }`}
        >
          {siteConfig.brandNameAr}
        </span>
        <span
          className={`rounded-md px-1.5 py-0.5 text-[11px] font-semibold tracking-wider ${
            isDarkSurface
              ? "bg-cyan-electric/15 text-cyan-electric"
              : "bg-brand text-white"
          }`}
        >
          {siteConfig.brandNameEn}
        </span>
      </span>
    </span>
  );
}