"use client";

import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import { Input, Textarea } from "@heroui/input";
import { Button } from "@heroui/button";
import {
  Mail,
  MapPin,
  Phone,
  CheckCircle,
  AlertCircle,
  Send,
  ArrowUpRight,
} from "lucide-react";

import { WhatsApp } from "@/components/icons/social";
import { usePageContent } from "@/lib/content/client";
import { sendEnquiry } from "@/lib/enquiry";
import { whatsappLink } from "@/lib/whatsapp";

interface ContactFormProps {
  title?: string;
  subtitle?: string;
  formType?: "contact" | "admission" | "inquiry";
}

/** One row of the contact-information panel: icon tile + label + lines. */
function InfoItem({
  icon,
  label,
  tone = "orange",
  children,
}: {
  icon: React.ReactNode;
  label: string;
  tone?: "orange" | "green";
  children: React.ReactNode;
}) {
  const tile =
    tone === "green"
      ? "bg-green-100 text-green-600 dark:bg-green-900/25 dark:text-green-400"
      : "bg-orange-100 text-orange-600 dark:bg-orange-900/25 dark:text-orange-400";

  return (
    <li className="flex items-start gap-4">
      <div className={`w-11 h-11 shrink-0 rounded-xl flex items-center justify-center ${tile}`}>
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-gray-500 dark:text-gray-400 mb-1">
          {label}
        </p>
        <div className="flex flex-col gap-0.5 text-[15px] leading-relaxed text-gray-800 dark:text-gray-200">
          {children}
        </div>
      </div>
    </li>
  );
}

const linkClass =
  "wrap-anywhere hover:text-orange-600 dark:hover:text-orange-400 transition-colors";

/** Renders an address with a soft break before the "@" so a long one wraps there, not mid-word. */
function BreakableEmail({ email }: { email: string }) {
  const at = email.indexOf("@");
  if (at <= 0) return <>{email}</>;

  return (
    <>
      {email.slice(0, at)}
      <wbr />
      {email.slice(at)}
    </>
  );
}

export default function ContactForm({
  title = "Contact Us",
  subtitle = "Get in touch with Shemford Futuristic School",
  formType = "contact",
}: ContactFormProps) {
  const { t } = usePageContent("site");
  const formRef = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const phones = [
    { display: t("phone"), href: t("phoneHref") || t("phone") },
    { display: t("phone2"), href: t("phone2Href") || t("phone2") },
  ].filter((p) => p.display);
  const emails = [t("admissionsEmail"), t("email")].filter(Boolean);
  const address = t("address");
  const mapLink = t("mapLink");
  const whatsapp = whatsappLink(t("whatsapp"), t("whatsappMessage"));
  const primaryTel = phones[0] ? `tel:${phones[0].href.replace(/\s/g, "")}` : "";

  const isAdmission = formType === "admission";

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // Admission form: straight into the admissions panel first; email only if that is down.
      if (isAdmission && formRef.current) {
        const fd = new FormData(formRef.current);
        const sent = await sendEnquiry({
          parent: String(fd.get("user_name") || ""),
          student: String(fd.get("subject") || ""),
          phone: String(fd.get("user_phone") || ""),
          cls: String(fd.get("student_class") || ""),
          email: String(fd.get("user_email") || ""),
          message: String(fd.get("message") || ""),
          website: String(fd.get("website") || ""),
        });
        if (sent.invalid) throw new Error(sent.invalid);
        if (sent.ok) {
          setSubmitted(true);
          formRef.current.reset();
          setTimeout(() => setSubmitted(false), 5000);
          return;
        }
      }
      if (!process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY) {
        throw new Error("EmailJS public key not configured");
      }

      emailjs.init({ publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY });

      const response = await emailjs.sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "",
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "",
        formRef.current!,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
      );

      if (response.status === 200) {
        setSubmitted(true);
        formRef.current?.reset();
        setError("");
        setTimeout(() => setSubmitted(false), 5000);
      }
    } catch (err: any) {
      setError(err.message || "Failed to send message. Please try again later.");
      console.error("EmailJS error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="w-full py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ── Header ── */}
        <div className="text-center mb-12 md:mb-14">
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-orange-600">
            {isAdmission ? "Admissions" : "Contact us"}
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mt-3 mb-4">
            {title}
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
            {subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-10 items-start">
          {/* ── Contact information ── */}
          <aside
            className="lg:col-span-2 rounded-2xl border border-orange-100 dark:border-orange-900/30
              bg-orange-50/60 dark:bg-gray-900 p-6 sm:p-8"
          >
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">
              Contact information
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 mb-7">
              Reach us on any channel below. We reply within 24 business hours.
            </p>

            <ul className="space-y-6">
              {phones.length > 0 && (
                <InfoItem icon={<Phone className="w-5 h-5" />} label="Call us">
                  {phones.map((p) => (
                    <a key={p.display} href={`tel:${p.href.replace(/\s/g, "")}`} className={linkClass}>
                      {p.display}
                    </a>
                  ))}
                </InfoItem>
              )}

              {whatsapp && (
                <InfoItem icon={<WhatsApp className="w-5 h-5" />} label="WhatsApp" tone="green">
                  <a
                    href={whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-green-700 dark:text-green-400 hover:underline"
                  >
                    Chat on WhatsApp <ArrowUpRight className="w-4 h-4" />
                  </a>
                </InfoItem>
              )}

              {emails.length > 0 && (
                <InfoItem icon={<Mail className="w-5 h-5" />} label="Email us">
                  {emails.map((email) => (
                    <a key={email} href={`mailto:${email}`} className={linkClass}>
                      <BreakableEmail email={email} />
                    </a>
                  ))}
                </InfoItem>
              )}

              {address && (
                <InfoItem icon={<MapPin className="w-5 h-5" />} label="Visit us">
                  <span className="whitespace-pre-line">{address}</span>
                  {mapLink && (
                    <a
                      href={mapLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-medium text-orange-600 dark:text-orange-400 hover:underline mt-1"
                    >
                      Get directions <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}
                </InfoItem>
              )}
            </ul>
          </aside>

          {/* ── Form ── */}
          <div
            className="lg:col-span-3 rounded-2xl border border-gray-200 dark:border-gray-800
              bg-white dark:bg-gray-900 shadow-sm p-6 sm:p-8"
          >
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">
              {isAdmission ? "Request admission details" : "Send us a message"}
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 mb-6">
              Fill in the form and our team will get back to you.
            </p>

            {submitted && (
              <div
                role="status"
                className="mb-6 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl flex items-start gap-3"
              >
                <CheckCircle className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                <p className="text-sm text-green-700 dark:text-green-300">
                  Thank you! Your message has been sent successfully. We&apos;ll get back to you soon.
                </p>
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl flex items-start gap-3"
              >
                <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                <p className="text-sm text-red-700 dark:text-red-300">{error}</p>
              </div>
            )}

            <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  name="user_name"
                  label="Full Name"
                  placeholder="Your full name"
                  isRequired
                  className="w-full"
                />
                <Input
                  name="user_email"
                  type="email"
                  label="Email Address"
                  placeholder="your.email@example.com"
                  isRequired
                  className="w-full"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  name="user_phone"
                  type="tel"
                  label="Phone Number"
                  placeholder="+91 XXXXXXXXXX"
                  isRequired={isAdmission}
                  className="w-full"
                />
                {isAdmission ? (
                  <Input
                    name="student_class"
                    label="Class/Grade"
                    placeholder="e.g., Class 5, Class 10"
                    className="w-full"
                  />
                ) : (
                  <Input
                    name="subject"
                    label="Subject"
                    placeholder="What is your message about?"
                    isRequired
                    className="w-full"
                  />
                )}
              </div>

              {isAdmission && (
                <Input
                  name="subject"
                  label="Child's Name"
                  placeholder="Child's full name"
                  isRequired
                  className="w-full"
                />
              )}

              {/* Hidden from people; bots fill it in and are ignored. */}
              <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

              <Textarea
                name="message"
                label="Message"
                placeholder="Tell us more about your inquiry..."
                minRows={5}
                isRequired
                className="w-full"
              />

              <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 pt-2">
                <Button
                  type="submit"
                  size="lg"
                  isLoading={loading}
                  startContent={!loading && <Send className="w-4 h-4" />}
                  className="w-full sm:w-auto rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-semibold px-7 transition-colors"
                >
                  {loading ? "Sending..." : "Send Message"}
                </Button>

                {whatsapp && (
                  <a
                    href={whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex h-12 items-center justify-center gap-2 rounded-xl
                      bg-[#25D366] hover:bg-[#1ebe5a] px-6 text-white font-semibold transition-colors"
                  >
                    <WhatsApp className="w-5 h-5" /> WhatsApp
                  </a>
                )}

                {primaryTel && (
                  <a
                    href={primaryTel}
                    className="w-full sm:w-auto inline-flex h-12 items-center justify-center gap-2 rounded-xl
                      border-2 border-gray-200 dark:border-gray-700 px-6 font-semibold
                      text-gray-700 dark:text-gray-200 hover:border-orange-400 hover:text-orange-600
                      dark:hover:text-orange-400 transition-colors"
                  >
                    <Phone className="w-4 h-4" /> Call
                  </a>
                )}
              </div>

              <p className="text-xs text-gray-500 dark:text-gray-400">
                We typically respond within 24 business hours. For urgent matters, please call or WhatsApp us.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
