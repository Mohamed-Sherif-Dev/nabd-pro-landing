"use client";

import { MessageCircle } from "lucide-react";
import type { ProductColor, ProductPackage } from "@/types/product";
import { productConfig } from "@/config/product";
import { siteConfig } from "@/config/site";
import { buildInquiryWhatsAppUrl } from "@/lib/whatsapp";

interface WhatsAppFloatProps {
  selectedColor: ProductColor;
  selectedPackage: ProductPackage;
}

export function WhatsAppFloat({
  selectedColor,
  selectedPackage,
}: WhatsAppFloatProps) {
  const whatsappUrl = buildInquiryWhatsAppUrl({
    sellerWhatsAppNumber: siteConfig.sellerWhatsAppNumber,
    productName: `${productConfig.nameAr} (${productConfig.nameEn})`,
    color: selectedColor,
    pkg: selectedPackage,
    currencyLabel: siteConfig.currencyLabel,
  });

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="تواصل معنا عبر واتساب بخصوص المنتج"
      className="fixed bottom-24 left-4 z-30 inline-flex h-13 w-13 items-center justify-center rounded-full bg-whatsapp text-white shadow-lg transition-transform hover:scale-105 hover:bg-whatsapp-hover md:bottom-6 md:left-6 md:h-auto md:w-auto md:gap-2 md:rounded-full md:px-4 md:py-3"
    >
      <MessageCircle className="h-6 w-6 shrink-0" aria-hidden="true" />
      <span className="hidden text-sm font-semibold md:inline">
        تواصل واتساب
      </span>
    </a>
  );
}