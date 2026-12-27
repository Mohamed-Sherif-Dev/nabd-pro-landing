import type { OrderFormErrors, OrderFormValues } from "@/types/product";

const ARABIC_DIGITS_MAP: Record<string, string> = {
  "٠": "0",
  "١": "1",
  "٢": "2",
  "٣": "3",
  "٤": "4",
  "٥": "5",
  "٦": "6",
  "٧": "7",
  "٨": "8",
  "٩": "9",
};

const EGYPT_PHONE_REGEX = /^01[0125]\d{8}$/;

export function normalizeEgyptianPhone(input: string): string {
  const converted = input.replace(/[٠-٩]/g, (digit) => ARABIC_DIGITS_MAP[digit] ?? digit);
  const digitsOnly = converted.replace(/\D/g, "");

  if (digitsOnly.startsWith("0020") && digitsOnly.length === 14) {
    return `0${digitsOnly.slice(4)}`;
  }

  if (digitsOnly.startsWith("20") && digitsOnly.length === 12) {
    return `0${digitsOnly.slice(2)}`;
  }

  return digitsOnly;
}

export function isValidEgyptianPhone(input: string): boolean {
  return EGYPT_PHONE_REGEX.test(normalizeEgyptianPhone(input));
}

export function validateOrderForm(values: OrderFormValues): OrderFormErrors {
  const errors: OrderFormErrors = {};

  const trimmedName = values.fullName.trim();
  if (trimmedName.length < 3) {
    errors.fullName = "يرجى إدخال الاسم بالكامل (3 أحرف على الأقل).";
  } else if (trimmedName.split(/\s+/).length < 2) {
    errors.fullName = "يفضّل إدخال الاسم الثنائي لتسهيل التواصل والتسليم.";
  }

  const trimmedPhone = values.phone.trim();
  if (!trimmedPhone) {
    errors.phone = "يرجى إدخال رقم الموبايل.";
  } else if (!isValidEgyptianPhone(trimmedPhone)) {
    errors.phone =
      "يرجى إدخال رقم موبايل مصري صحيح (11 رقمًا يبدأ بـ 010 أو 011 أو 012 أو 015).";
  }

  if (!values.governorate.trim()) {
    errors.governorate = "يرجى اختيار المحافظة من القائمة.";
  }

  const trimmedAddress = values.address.trim();
  if (trimmedAddress.length < 10) {
    errors.address = "يرجى كتابة العنوان بالتفصيل (المنطقة، الشارع، رقم العقار أو علامة مميزة).";
  }

  return errors;
}

export function hasFormErrors(errors: OrderFormErrors): boolean {
  return Object.keys(errors).length > 0;
}