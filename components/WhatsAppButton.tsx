"use client";

import { WhatsApp } from "@/components/icons/social";
import { usePageContent } from "@/lib/content/client";
import { whatsappLink } from "@/lib/whatsapp";

/**
 * Floating "Chat on WhatsApp" button. Opens a chat with the school's
 * WhatsApp number (admin-editable under Site → Contact details).
 *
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
      className="fixed bottom-6 left-6 z-40 group flex items-center gap-2.5
        h-14 pl-0 pr-0 sm:pr-5 rounded-full
        bg-[#25D366] text-white shadow-lg shadow-green-900/20
        hover:bg-[#1ebe5a] hover:shadow-xl hover:scale-105
        focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-green-300
        transition-all duration-200"
    >
      <span className="flex h-14 w-14 shrink-0 items-center justify-center">
        <WhatsApp className="h-7 w-7" />
      </span>
      <span className="hidden sm:block text-sm font-semibold whitespace-nowrap pr-1">
        Chat on WhatsApp
      </span>
    </a>
  );
}
