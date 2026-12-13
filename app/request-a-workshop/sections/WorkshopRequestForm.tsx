"use client";

import { useState, useRef, useEffect } from "react";
import emailjs from "@emailjs/browser";
import toast from "react-hot-toast";
import {
  Send,
  Building2,
  UserRound,
  CalendarDays,
  CheckCircle2,
} from "lucide-react";

const inputClass =
  "w-full rounded-xl border border-white/[0.08] bg-[#0D1728] px-4 py-2.5 md:py-3 text-[13px] text-white outline-none transition placeholder:text-slate-500 focus:border-sky-400";

const EMAILJS_SERVICE_ID = "service_wjsae4f";
const EMAILJS_TEMPLATE_ID = "template_7ptyco7";
const EMAILJS_PUBLIC_KEY = "RFBdb_zjc-Nx9AL3f";

export default function WorkshopRequestForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  
  // Date input handling
  const dateInputRef = useRef<HTMLInputElement>(null);
  const [dateValue, setDateValue] = useState("");
  
  // 🚨 FIX: Next.js error se bachne ke liye minDate ko state me rakha hai
  const [minDate, setMinDate] = useState("");

  // Component mount hone ke baad hi date calculate hogi (client-side only)
  useEffect(() => {
    const today = new Date().toISOString().split("T")[0];
    setMinDate(today);
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (loading) return;

    const form = e.currentTarget;
    const formData = new FormData(form);

    const templateParams = {
      institution: formData.get("institution"),
      institutionType: formData.get("institutionType"),
      city: formData.get("city"),
      website: formData.get("website") || "Not provided",
      contactName: formData.get("contactName"),
      designation: formData.get("designation"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      topic: formData.get("topic"),
      format: formData.get("format"),
      participants: formData.get("participants") || "Not specified",
      preferredDate: dateValue || "Flexible",
      requirements: formData.get("requirements") || "No additional requirements",
    };

    try {
      setLoading(true);
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams,
        EMAILJS_PUBLIC_KEY
      );
      toast.success("Workshop enquiry sent successfully!");
      setSubmitted(true);
      setDateValue("");
      form.reset();
    } catch (error) {
      console.error("EmailJS submission error:", error);
      toast.error("Unable to send your enquiry. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section
      id="workshop-request"
      className="relative isolate overflow-hidden bg-[#0D1728] px-5 py-16 sm:px-8 sm:py-24 lg:px-10"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[400px] w-full max-w-[800px] -translate-x-1/2 rounded-full bg-sky-500/[0.03] blur-[120px]" />

      <div className="mx-auto max-w-[1000px]">
        {/* HEADER */}
        <div className="mb-8 md:mb-10 text-center">
          <h2 className="mb-2 text-left text-[22px] font-semibold leading-snug tracking-wide text-white sm:text-[26px] md:text-[32px]">
            Let's Plan Your Next Workshop
          </h2>
          <p className="w-full max-w-[650px] text-left text-[12px] font-light leading-relaxed tracking-wide text-slate-300 md:text-[13px]">
            Share a few details about your institution and learning requirements.
            Our team will connect with you to discuss the possibilities.
          </p>
        </div>

        {submitted ? (
          <div
            role="status"
            className="rounded-2xl border border-emerald-400/20 bg-emerald-400/5 p-10 text-center"
          >
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-400/10 text-emerald-400">
              <CheckCircle2 size={32} />
            </div>
            <h3 className="text-lg md:text-xl font-semibold text-emerald-300">
              Enquiry Submitted Successfully!
            </h3>
            <p className="mx-auto mt-2 max-w-md text-[12px] md:text-[13.5px] text-slate-400">
              Thank you for reaching out! Our team will connect with you soon.
            </p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="mt-6 rounded-xl border border-white/10 px-5 py-2.5 text-[13px] text-slate-300 transition hover:border-sky-400/40 hover:text-sky-300 cursor-pointer"
            >
              Submit Another Enquiry
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-white/[0.08] bg-[#121E30] p-6 shadow-2xl sm:p-10"
          >
            {/* INSTITUTION */}
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-400/10 text-sky-400">
                <Building2 size={20} />
              </div>
              <div>
                <h3 className="text-[14px] md:text-[16px] font-semibold text-white">
                  Institution Details
                </h3>
                <p className="text-[12px] text-slate-500">
                  Tell us about your organisation
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <input
                required
                name="institution"
                aria-label="Institution Name"
                placeholder="Institution / Organisation Name *"
                className={inputClass}
              />
              <select
                required
                name="institutionType"
                aria-label="Institution Type"
                defaultValue=""
                className={`${inputClass} text-slate-400`}
              >
                <option value="" disabled>
                  Select Institution Type *
                </option>
                <option>School</option>
                <option>College / University</option>
                <option>Training Institute</option>
                <option>Organisation</option>
                <option>Other</option>
              </select>
              <input
                required
                name="city"
                aria-label="City"
                placeholder="City *"
                className={inputClass}
              />
              <input
                name="website"
                type="url"
                aria-label="Website"
                placeholder="Website (Optional)"
                className={inputClass}
              />
            </div>

            <div className="my-8 border-t border-white/[0.06]" />

            {/* CONTACT */}
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/10 text-amber-400">
                <UserRound size={20} />
              </div>
              <div>
                <h3 className="text-[14px] md:text-[16px] font-semibold text-white">
                  Contact Information
                </h3>
                <p className="text-[12px] text-slate-500">
                  Who should we get in touch with?
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <input
                required
                name="contactName"
                aria-label="Contact Person"
                placeholder="Contact Person *"
                className={inputClass}
              />
              <input
                required
                name="designation"
                aria-label="Designation"
                placeholder="Designation (e.g. Faculty, Coordinator) *"
                className={inputClass}
              />
              <input
                required
                type="email"
                name="email"
                aria-label="Email Address"
                placeholder="Email Address *"
                className={inputClass}
              />
              <input
                required
                type="tel"
                name="phone"
                pattern="[0-9+\-\s()]{10,}"
                aria-label="Phone Number"
                placeholder="Phone Number *"
                className={inputClass}
              />
            </div>

            <div className="my-8 border-t border-white/[0.06]" />

            {/* WORKSHOP REQUIREMENTS */}
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-400/10 text-violet-400">
                <CalendarDays size={20} />
              </div>
              <div>
                <h3 className="text-[14px] md:text-[16px] font-semibold text-white">
                  Workshop Requirements
                </h3>
                <p className="text-[12px] text-slate-500">
                  Help us understand the session you have in mind
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <select
                required
                name="topic"
                aria-label="Workshop Topic"
                defaultValue=""
                className={`${inputClass} text-slate-400`}
              >
                <option value="" disabled>
                  Workshop Topic *
                </option>
                <option>Artificial Intelligence</option>
                <option>Generative AI</option>
                <option>Web Development</option>
                <option>Cybersecurity</option>
                <option>Data Science</option>
                <option>Emerging Technologies</option>
                <option>Technology Awareness</option>
                <option>Customised Workshop</option>
              </select>
              <select
                required
                name="format"
                aria-label="Preferred Format"
                defaultValue=""
                className={`${inputClass} text-slate-400`}
              >
                <option value="" disabled>
                  Preferred Format *
                </option>
                <option>On-campus / In-person</option>
                <option>Online</option>
                <option>Hybrid</option>
                <option>Open to discussion</option>
              </select>
              <select
                name="participants"
                aria-label="Expected Participants"
                defaultValue=""
                className={`${inputClass} text-slate-400`}
              >
                <option value="">Expected Participants (Optional)</option>
                <option>Under 30</option>
                <option>30–60</option>
                <option>60–100</option>
                <option>100–200</option>
                <option>200+</option>
              </select>

              {/* 🚨 CUSTOM DATE INPUT (Fixed Error) */}
              <div className="relative w-full">
                <input
                  ref={dateInputRef}
                  type="date"
                  name="preferredDate"
                  min={minDate} // State se value aa rahi hai
                  onChange={(e) => setDateValue(e.target.value)}
                  className="absolute inset-0 h-full w-full opacity-0 cursor-pointer z-10"
                  aria-label="Preferred Date"
                />
                <div
                  className={`${inputClass} flex items-center justify-between cursor-pointer ${
                    dateValue ? "text-white" : "text-slate-500"
                  }`}
                >
                  <span>{dateValue ? dateValue : "Preferred Date (Optional)"}</span>
                  <CalendarDays size={16} className="text-slate-500" />
                </div>
              </div>

              <textarea
                name="requirements"
                rows={4}
                aria-label="Additional Requirements"
                placeholder="Additional Requirements (Optional)"
                className={`${inputClass} resize-none sm:col-span-2`}
              />
            </div>

            {/* SUBMIT */}
            <div className="mt-8">
              <button
                type="submit"
                disabled={loading}
                className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-6 py-3 text-center text-[13px] text-[#0D1728] hover:bg-amber-600 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Sending Enquiry..." : "Submit Workshop Request"}
                {!loading && <Send className="h-4 w-4 transition-transform" />}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}