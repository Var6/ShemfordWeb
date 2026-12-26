"use client";

import { useState, useEffect, useRef } from "react";
import { X } from "lucide-react";
import emailjs from "@emailjs/browser";

import { sendEnquiry } from "@/lib/enquiry";

let modalShownOnce = false;

export default function AdmissionModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [problem, setProblem] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    // Show modal once on first page visit
    if (!modalShownOnce) {
      const timer = setTimeout(() => {
        setIsOpen(true);
        modalShownOnce = true;
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    try {
      // First choice: straight into the admissions panel. If that is down, email as before.
      const fd = new FormData(formRef.current!);
      const sent = await sendEnquiry({
        parent: String(fd.get("user_name") || ""),
        student: String(fd.get("child_name") || ""),
        phone: String(fd.get("user_phone") || ""),
        cls: String(fd.get("student_class") || ""),
        website: String(fd.get("website") || ""),
      });
      if (sent.invalid) {
        setProblem(sent.invalid);
        return;
      }
      if (sent.ok) {
        setProblem("");
        setSubmitted(true);
        formRef.current?.reset();
        setTimeout(() => {
          setIsOpen(false);
          setSubmitted(false);
        }, 2000);
        return;
      }
      if (!process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY) {
        throw new Error("EmailJS not configured");
      }

      emailjs.init({ publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY });

      // The email template still reads the child's name from user_email.
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "",
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "",
        {
          user_name: String(fd.get("user_name") || ""),
          user_email: String(fd.get("child_name") || ""),
          student_class: String(fd.get("student_class") || ""),
          user_phone: String(fd.get("user_phone") || ""),
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
      );

      setSubmitted(true);
      formRef.current?.reset();
      setTimeout(() => {
        setIsOpen(false);
        setSubmitted(false);
      }, 2000);
    } catch (err) {
      console.error("Submission error:", err);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-9998"
        onClick={() => setIsOpen(false)}
      />

      {/* Modal */}
      {/* pointer-events-none so the transparent area does not swallow clicks;
          the card re-enables them, and the backdrop below stays clickable. */}
      <div className="fixed inset-0 z-9999 flex items-end justify-end p-4 pointer-events-none">
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl max-h-90 max-w-sm w-full pointer-events-auto">
          {/* Header */}
          <div className="bg-linear-to-r from-[#FF705B] to-[#FFB457] p-6 flex justify-between items-center rounded-t-2xl">
            <div>
              <h2 className="text-2xl font-bold text-white">🎓 Admissions Open</h2>
              <p className="text-orange-100 text-sm">Secure Your Seat at Shemford</p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white hover:bg-orange-600 p-2 rounded-lg transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Content */}
          <div className="p-3">
            {!submitted ? (
              <>
                <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm">
                  Let's connect! Over call
                </p>

                <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
                  <input
                    type="text"
                    name="user_name"
                    placeholder="Parent or Guardian Name"
                    required
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-[#FF705B] text-sm"
                  />

                  <input
                    type="text"
                    name="child_name"
                    placeholder="Child's Name"
                    required
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#FF705B] text-sm"
                  />
                   <input
                    type="text"
                    name="student_class"
                    placeholder="Child's Age / Desired Class"
                    required
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#FF705B] text-sm"
                  />
                  <input
                    type="tel"
                    name="user_phone"
                    placeholder="Contact Number"
                    required
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#FF705B] text-sm"
                  />
                  {/* Hidden from people; bots fill it in and are ignored. */}
                  <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
                  {problem && <p role="alert" className="text-xs text-red-600">{problem}</p>}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-linear-to-r from-[#FF705B] to-[#FFB457] text-white font-semibold py-2 rounded-lg hover:from-[#FF705B] hover:to-[#FFA540] disabled:opacity-60 transition"
                  >
                    {loading ? "Submitting..." : "Request Admission Details"}
                  </button>

                  <p className="text-center text-xs text-gray-500 dark:text-gray-400">
                    We'll send you our prospectus and admission guidelines
                  </p>
                </form>
              </>
            ) : (
              <div className="text-center py-8">
                <div className="text-4xl mb-4">✅</div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                  Thank You for Your Interest!
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  Our admissions team will contact you soon with complete details about joining Shemford Futuristic School.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
