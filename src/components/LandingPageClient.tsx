"use client";

import { useEffect, useMemo, useState } from "react";
import type { PackageId, ProductColorId } from "@/types/product";
import { productConfig } from "@/config/product";
import { trackSelectVariant, trackViewContent } from "@/lib/analytics";
import { calculatePricingSummary } from "@/lib/pricing";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { OfferBar } from "@/components/layout/OfferBar";
import { StickyMobileBar } from "@/components/layout/StickyMobileBar";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { BenefitsSection } from "@/components/sections/BenefitsSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { HowToOrder } from "@/components/sections/HowToOrder";
import { OrderFormSection } from "@/components/sections/OrderFormSection";
import { ProductSelector } from "@/components/sections/ProductSelector";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { ShowcaseGallery } from "@/components/sections/ShowcaseGallery";
import { TrustBar } from "@/components/sections/TrustBar";

export function LandingPageClient() {
  const [selectedColorId, setSelectedColorId] = useState<ProductColorId>(
    productConfig.defaultColorId,
  );
  const [selectedPackageId, setSelectedPackageId] = useState<PackageId>(
    productConfig.defaultPackageId,
  );

  const selectedColor = useMemo(() => {
    return (
      productConfig.colors.find((color) => color.id === selectedColorId) ??
      productConfig.colors[0]
    );
  }, [selectedColorId]);

  const selectedPackage = useMemo(() => {
    return (
      productConfig.packages.find((pkg) => pkg.id === selectedPackageId) ??
      productConfig.packages[0]
    );
  }, [selectedPackageId]);

  const pricing = useMemo(
    () => calculatePricingSummary(selectedPackage),
    [selectedPackage],
  );

  useEffect(() => {
    trackViewContent(
      `${productConfig.nameAr} (${productConfig.nameEn})`,
      pricing.price,
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSelectColor = (colorId: ProductColorId) => {
    setSelectedColorId(colorId);
    const matchedColor = productConfig.colors.find((c) => c.id === colorId);
    if (matchedColor) {
      trackSelectVariant(
        productConfig.nameEn,
        `${matchedColor.nameEn} - ${selectedPackage.id}`,
        pricing.price,
      );
    }
  };

  const handleSelectPackage = (packageId: PackageId) => {
    setSelectedPackageId(packageId);
    const matchedPkg = productConfig.packages.find((p) => p.id === packageId);
    if (matchedPkg) {
      trackSelectVariant(
        productConfig.nameEn,
        `${selectedColor.nameEn} - ${matchedPkg.id}`,
        matchedPkg.price,
      );
    }
  };

  return (
    <>
      <OfferBar />
      <Header />

      <main>
        <HeroSection
          selectedColor={selectedColor}
          onSelectColor={handleSelectColor}
          pricing={pricing}
        />

        <TrustBar />

        <ProductSelector
          selectedColor={selectedColor}
          selectedPackage={selectedPackage}
          pricing={pricing}
          onSelectColor={handleSelectColor}
          onSelectPackage={handleSelectPackage}
        />

        <BenefitsSection />

        <ShowcaseGallery />

        <HowToOrder />

        <ReviewsSection />

        <FaqSection />

        <OrderFormSection
          selectedColor={selectedColor}
          selectedPackage={selectedPackage}
          pricing={pricing}
          onSelectPackage={handleSelectPackage}
        />
      </main>

      <Footer />

      <WhatsAppFloat
        selectedColor={selectedColor}
        selectedPackage={selectedPackage}
      />

      <StickyMobileBar selectedColor={selectedColor} pricing={pricing} />
    </>
  );
}