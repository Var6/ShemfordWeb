/**
 * Build a WhatsApp click-to-chat link (https://wa.me/<number>?text=...).
 *
 * `wa.me` wants the number in international format with no "+", spaces or
 * dashes, so a human-formatted admin value like "+91 94312 01060" is
 * normalised here. Returns "" when no number is configured so callers can
 * hide the button.
 */
export function whatsappLink(number: string, message?: string): string {
  const digits = (number || "").replace(/\D/g, "");

  if (!digits) return "";

  const text = (message || "").trim();

  return `https://wa.me/${digits}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}
