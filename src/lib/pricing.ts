import type { PricingSummary, ProductPackage } from "@/types/product";

export function calculatePricingSummary(pkg: ProductPackage): PricingSummary {
  const safeOriginal = Math.max(pkg.originalPrice, pkg.price);
  const discountAmount = Math.max(safeOriginal - pkg.price, 0);
  const discountPercent =
    safeOriginal > 0 ? Math.round((discountAmount / safeOriginal) * 100) : 0;

  return {
    price: pkg.price,
    originalPrice: safeOriginal,
    discountAmount,
    discountPercent,
    quantity: pkg.quantity,
  };
}

export function formatPrice(amount: number, currencyLabel: string): string {
  const formatted = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0,
  }).format(amount);

  return `${formatted} ${currencyLabel}`;
}