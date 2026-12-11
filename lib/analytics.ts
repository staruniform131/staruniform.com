/**
 * Conversion tracking helpers — fire the same event to Meta Pixel and Google
 * (GA4 + Google Ads via gtag). Safe to call when either tag is missing.
 */

type Fbq = (...args: unknown[]) => void;
type Gtag = (...args: unknown[]) => void;

declare global {
  interface Window {
    fbq?: Fbq;
    gtag?: Gtag;
  }
}

/** Meta Pixel (dataset) ID, set as NEXT_PUBLIC_META_PIXEL_ID in Vercel. */
export const META_PIXEL_ID = (process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "").trim();

export type ContactChannel = "whatsapp" | "phone" | "email";

/** Visitor tapped WhatsApp, call or email — the main enquiry paths. */
export function trackContact(channel: ContactChannel, placement: string) {
  try {
    window.fbq?.("track", "Contact", { content_category: channel, content_name: placement });
    window.gtag?.("event", `click_${channel}`, { placement });
  } catch {
    /* never block navigation on analytics */
  }
}

/** A quote / custom-order form was submitted successfully. */
export function trackLead(source: string) {
  try {
    window.fbq?.("track", "Lead", { content_name: source });
    window.gtag?.("event", "generate_lead", { source });
  } catch {
    /* ignore */
  }
}

/**
 * Opens a WhatsApp chat from a button (not a link) and records it as a
 * Contact, so buttons count the same as WhatsApp links.
 */
export function openWhatsApp(href: string, placement: string) {
  trackContact("whatsapp", placement);
  window.open(href, "_blank", "noopener,noreferrer");
}
