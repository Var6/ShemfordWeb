"use client";

import { WhatsApp } from "@/components/icons/social";
import { usePageContent } from "@/lib/content/client";
import { whatsappLink } from "@/lib/whatsapp";

/**
 * Floating WhatsApp button. Opens a chat with the school's WhatsApp number
 * (admin-editable under Site → Contact details).
 *
 * Icon-only at rest; the "Chat on WhatsApp" label slides out on hover.
 * Sits bottom-left so it never collides with the chatbot launcher, which
 * owns the bottom-right corner.
 */
export default function WhatsAppButton() {
  const { t } = usePageContent("site");
  const href = whatsappLink(t("whatsapp"), t("whatsappMessage"));

  if (!href) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      title="Chat on WhatsApp"
      className="fixed bottom-6 left-6 z-40 group flex items-center h-14 rounded-full
        bg-[#25D366] text-white shadow-lg shadow-green-900/20
        hover:bg-[#1ebe5a] hover:shadow-xl
        focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-green-300
        transition-colors duration-200"
    >
      <span className="flex h-14 w-14 shrink-0 items-center justify-center">
        <WhatsApp className="h-7 w-7" />
      </span>
      <span
        className="max-w-0 overflow-hidden opacity-0 whitespace-nowrap text-sm font-semibold
          transition-all duration-300 ease-out
          group-hover:max-w-48 group-hover:opacity-100 group-hover:pr-5
          group-focus-visible:max-w-48 group-focus-visible:opacity-100 group-focus-visible:pr-5"
      >
        Chat on WhatsApp
      </span>
    </a>
  );
}
