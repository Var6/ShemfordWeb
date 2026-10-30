import { Metadata } from "next";
import { MapPin, ArrowUpRight } from "lucide-react";

import ContactForm from "@/components/forms/ContactForm";
import { getPageContent } from "@/lib/content/server";

export const metadata: Metadata = {
  title: "Contact Us - Admission Inquiry",
  description:
    "Get in touch with Shemford Futuristic School in Jaganpur, Patna, Bihar. Inquire about admissions, facilities, and programs.",
  keywords:
    "contact school, admission inquiry, Shemford school Patna, Jaganpur",
  openGraph: {
    title: "Contact Shemford Futuristic School",
    description: "Inquire about admissions and school programs",
    url: "https://shemfordpatna.com/contact",
    type: "website",
  },
};

export default async function ContactPage() {
  const { t } = await getPageContent("contact");
  const site = await getPageContent("site");
  const mapEmbed = site.t("mapEmbed");
  const mapLink = site.t("mapLink");
  const address = site.t("address");

  return (
    <div className="min-h-screen py-10">
      <ContactForm subtitle={t("subtitle")} title={t("title")} />

      {/* ── Find us ── */}
      {mapEmbed && (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-10">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-orange-600">
                Find us
              </span>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mt-2">
                Visit our campus
              </h2>
              {address && (
                <p className="flex items-start gap-2 text-gray-600 dark:text-gray-400 mt-2 max-w-xl">
                  <MapPin className="w-4 h-4 text-orange-500 shrink-0 mt-1" />
                  <span>{address}</span>
                </p>
              )}
            </div>
            {mapLink && (
              <a
                href={mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-xl border-2
                  border-gray-200 dark:border-gray-700 px-5 h-11 text-sm font-semibold
                  text-gray-700 dark:text-gray-200 hover:border-orange-400 hover:text-orange-600
                  dark:hover:text-orange-400 transition-colors"
              >
                Get directions <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
          </div>

          <div className="rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800 shadow-sm">
            <iframe
              title="Map to Shemford Futuristic School"
              src={mapEmbed}
              className="block w-full h-72 md:h-96"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </section>
      )}
    </div>
  );
}
