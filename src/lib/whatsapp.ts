import type {
  OrderFormValues,
  PricingSummary,
  ProductColor,
  ProductPackage,
} from "@/types/product";
import { formatPrice } from "./pricing";
import { normalizeEgyptianPhone } from "./validation";

function sanitizeWhatsAppNumber(rawNumber: string): string {
  return rawNumber.replace(/\D/g, "");
}

function createWhatsAppUrl(phoneNumber: string, message: string): string {
  const cleanNumber = sanitizeWhatsAppNumber(phoneNumber);
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

interface OrderWhatsAppParams {
  sellerWhatsAppNumber: string;
  productName: string;
  color: ProductColor;
  pkg: ProductPackage;
  pricing: PricingSummary;
  currencyLabel: string;
  form: OrderFormValues;
}

export function buildOrderWhatsAppUrl({
  sellerWhatsAppNumber,
  productName,
  color,
  pkg,
  pricing,
  currencyLabel,
  form,
}: OrderWhatsAppParams): string {
  const normalizedPhone = normalizeEgyptianPhone(form.phone);
  const lines = [
    "مرحباً، أريد تأكيد طلب جديد:",
    "",
    `المنتج: ${productName}`,
    `اللون: ${color.nameAr} (${color.nameEn})`,
    `الباقة: ${pkg.title}`,
    `الكمية: ${pricing.quantity}`,
    `السعر الإجمالي: ${formatPrice(pricing.price, currencyLabel)}`,
    pricing.discountAmount > 0
      ? `قيمة التوفير: ${formatPrice(pricing.discountAmount, currencyLabel)} (${pricing.discountPercent}%)`
      : null,
    "",
    "بيانات التوصيل:",
    `الاسم: ${form.fullName.trim()}`,
    `رقم الموبايل: ${normalizedPhone}`,
    `المحافظة: ${form.governorate.trim()}`,
    `العنوان: ${form.address.trim()}`,
    "",
    "أنتظر تواصلكم لتأكيد موعد الشحن.",
  ].filter((line): line is string => line !== null);

  return createWhatsAppUrl(sellerWhatsAppNumber, lines.join("\n"));
}

interface InquiryWhatsAppParams {
  sellerWhatsAppNumber: string;
  productName: string;
  color: ProductColor;
  pkg: ProductPackage;
  currencyLabel: string;
}

export function buildInquiryWhatsAppUrl({
  sellerWhatsAppNumber,
  productName,
  color,
  pkg,
  currencyLabel,
}: InquiryWhatsAppParams): string {
  const message = [
    `مرحباً، عندي استفسار بخصوص ${productName}`,
    `اللون المختار: ${color.nameAr} (${color.nameEn})`,
    `الباقة: ${pkg.title} - ${formatPrice(pkg.price, currencyLabel)}`,
    "ممكن تفاصيل أكتر عن الشحن والتوفر؟",
  ].join("\n");

  return createWhatsAppUrl(sellerWhatsAppNumber, message);
}

interface DeveloperWhatsAppParams {
  developerWhatsAppNumber: string;
  developerName: string;
  demoName: string;
}

export function buildDeveloperWhatsAppUrl({
  developerWhatsAppNumber,
  developerName,
  demoName,
}: DeveloperWhatsAppParams): string {
  const message = [
    `مرحباً ${developerName}،`,
    `شفت النموذج التجريبي لصفحة البيع (${demoName}) وحابب أعرف تفاصيل وتكلفة تنفيذ صفحة بيع باسم متجري ومنتجاتي.`,
  ].join("\n");

  return createWhatsAppUrl(developerWhatsAppNumber, message);
}