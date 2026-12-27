export type ProductColorId = "black" | "silver" | "navy";

export type PackageId = "single" | "duo";

export type TrustIconName = "shield-check" | "truck" | "refresh-cw";

export type BenefitIconName =
  | "volume-2"
  | "battery-charging"
  | "droplets"
  | "feather";

export interface ProductColor {
  id: ProductColorId;
  nameAr: string;
  nameEn: string;
  hex: string;
  image: string;
  alt: string;
}

export interface ProductPackage {
  id: PackageId;
  title: string;
  subtitle: string;
  quantity: number;
  price: number;
  originalPrice: number;
  badge?: string;
  isPopular?: boolean;
}

export interface TrustItem {
  id: string;
  title: string;
  description: string;
  icon: TrustIconName;
}

export interface BenefitItem {
  id: string;
  title: string;
  description: string;
  icon: BenefitIconName;
}

export interface ShowcaseItem {
  id: string;
  title: string;
  caption: string;
  image: string;
  alt: string;
}

export interface OrderStep {
  step: number;
  title: string;
  description: string;
}

export interface ReviewItem {
  id: string;
  name: string;
  city: string;
  rating: 1 | 2 | 3 | 4 | 5;
  comment: string;
  purchasedVariant: string;
  dateLabel: string;
  isDemo: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ProductConfig {
  id: string;
  nameAr: string;
  nameEn: string;
  tagline: string;
  heroHeadline: string;
  heroDescription: string;
  defaultColorId: ProductColorId;
  defaultPackageId: PackageId;
  colors: readonly ProductColor[];
  packages: readonly ProductPackage[];
  trustItems: readonly TrustItem[];
  benefits: readonly BenefitItem[];
  showcase: readonly ShowcaseItem[];
  orderSteps: readonly OrderStep[];
  reviews: readonly ReviewItem[];
  faqs: readonly FaqItem[];
  shippingNote: string;
  warrantyNote: string;
}

export interface AnalyticsConfig {
  metaPixelId: string | null;
  gaMeasurementId: string | null;
}

export interface SiteConfig {
  brandNameAr: string;
  brandNameEn: string;
  currencyLabel: string;
  locale: string;
  siteUrl: string;
  sellerWhatsAppNumber: string;
  developerName: string;
  developerWhatsAppNumber: string;
  developerFooterText: string;
  offerEndsAtIso: string;
  offerLabel: string;
  offerExpiredLabel: string;
  analytics: AnalyticsConfig;
}

export interface OrderFormValues {
  fullName: string;
  phone: string;
  governorate: string;
  address: string;
}

export interface OrderFormErrors {
  fullName?: string;
  phone?: string;
  governorate?: string;
  address?: string;
}

export interface PricingSummary {
  price: number;
  originalPrice: number;
  discountAmount: number;
  discountPercent: number;
  quantity: number;
}