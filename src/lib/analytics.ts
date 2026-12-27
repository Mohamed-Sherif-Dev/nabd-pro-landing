type AnalyticsPrimitive = string | number | boolean;
type AnalyticsPayload = Record<string, AnalyticsPrimitive>;

type FbqFunction = (
  command: "track" | "trackCustom",
  eventName: string,
  params?: AnalyticsPayload,
) => void;

type GtagFunction = (
  command: "event",
  eventName: string,
  params?: AnalyticsPayload,
) => void;

interface AnalyticsWindow extends Window {
  fbq?: FbqFunction;
  gtag?: GtagFunction;
}

function getAnalyticsWindow(): AnalyticsWindow | null {
  if (typeof window === "undefined") {
    return null;
  }

  return window as AnalyticsWindow;
}

export function trackViewContent(productName: string, value: number): void {
  const win = getAnalyticsWindow();
  if (!win) return;

  win.fbq?.("track", "ViewContent", {
    content_name: productName,
    currency: "EGP",
    value,
  });

  win.gtag?.("event", "view_item", {
    item_name: productName,
    currency: "EGP",
    value,
  });
}

export function trackSelectVariant(
  productName: string,
  variantLabel: string,
  value: number,
): void {
  const win = getAnalyticsWindow();
  if (!win) return;

  win.fbq?.("trackCustom", "SelectVariant", {
    content_name: productName,
    variant: variantLabel,
    value,
    currency: "EGP",
  });

  win.gtag?.("event", "select_item", {
    item_name: productName,
    item_variant: variantLabel,
    value,
    currency: "EGP",
  });
}

export function trackInitiateCheckout(
  productName: string,
  value: number,
  quantity: number,
): void {
  const win = getAnalyticsWindow();
  if (!win) return;

  win.fbq?.("track", "InitiateCheckout", {
    content_name: productName,
    value,
    num_items: quantity,
    currency: "EGP",
  });

  win.gtag?.("event", "begin_checkout", {
    item_name: productName,
    value,
    quantity,
    currency: "EGP",
  });
}

export function trackWhatsAppLead(
  productName: string,
  value: number,
  quantity: number,
): void {
  const win = getAnalyticsWindow();
  if (!win) return;

  win.fbq?.("track", "Lead", {
    content_name: productName,
    value,
    num_items: quantity,
    currency: "EGP",
  });

  win.gtag?.("event", "generate_lead", {
    item_name: productName,
    value,
    quantity,
    currency: "EGP",
  });
}