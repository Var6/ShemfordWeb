"use client";

import { usePageContent } from "@/lib/content/client";
import Message from "./mobile";

export default function MessageLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { t } = usePageContent("message");

  return (
    <section className="w-full min-h-screen flex flex-col">
      {/* ── Hero ── */}
      <div className="w-full bg-linear-to-r from-orange-600 to-amber-500 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-orange-100 mb-3">
            From the Leadership
          </p>
          <h1 className="text-4xl md:text-5xl font-bold">
            {t("mobileTitle", "Messages")}
          </h1>
        </div>
      </div>

      {/* Phones get the card grid + modal (mobile.tsx); tablets and up get the
          tabbed page. Both are picked by CSS breakpoints so the server render
          and the first paint already show the right one. */}
      <div className="md:hidden flex flex-col items-center px-4 mt-5 pb-10">
        <div className="w-full max-w-md text-center">
          <Message />
        </div>
      </div>
      <div className="hidden md:flex flex-col items-center grow px-8 mt-5 pb-10">
        <div className="w-full text-center">{children}</div>
      </div>
    </section>
  );
}
