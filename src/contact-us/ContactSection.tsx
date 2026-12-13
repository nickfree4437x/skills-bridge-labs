
"use client";

import { useState } from "react";
import emailjs from "@emailjs/browser";
import {
  Building2,
  Mail,
  MessageSquare,
  Send,
  Sparkles,
} from "lucide-react";

const enquiryTypes = [
  "Workshop Request",
  "Institutional Collaboration",
  "Technology Training",
  "General Enquiry",
  "Other",
];

// EmailJS Configuration
const SERVICE_ID = "service_wjsae4f";
const TEMPLATE_ID = "YOUR_CONTACT_TEMPLATE_ID";
const PUBLIC_KEY = "RFBdb_zjc-Nx9AL3f";

export default function ContactSection() {
  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isSubmitting) return;

    const form = event.currentTarget;
    const formData = new FormData(form);

    const templateParams = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      institution: formData.get("institution") || "Not provided",
      enquiryType: formData.get("enquiryType"),
      message: formData.get("message"),
    };

    setIsSubmitting(true);
    setStatus("");

    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        templateParams,
        PUBLIC_KEY
      );

      setStatus(
        "Thank you for reaching out! Your enquiry has been sent successfully. Our team will connect with you soon."
      );

      form.reset();
    } catch (error) {
      console.error("Contact form EmailJS error:", error);

      setStatus(
        "We couldn't send your enquiry right now. Please try again in a moment."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section
      id="contact-us"
      className="relative isolate overflow-hidden bg-[#101B2D] py-16 text-white sm:py-24"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[400px] w-full max-w-[800px] -translate-x-1/2 rounded-full bg-sky-500/[0.03] blur-[120px]" />

      <div className="relative mx-auto max-w-[1288px] px-5 sm:px-8 lg:px-10">
        
        {/* ─── HEADER ─── */}
        <div className="mb-8 md:mb-10 w-full max-w-3xl">
          <h2 className="mb-2 text-[22px] font-semibold leading-snug tracking-wide text-white sm:text-[26px] md:text-[32px]">
            Let's Start a Conversation.
          </h2>

          <p className="w-full max-w-[650px] text-left text-[12px] font-light leading-relaxed tracking-wide text-slate-300 md:text-[13px]">
            Have a workshop idea or institutional learning goal? Share your requirements and let’s explore the right learning experience together.
          </p>
        </div>

        {/* ─── MAIN CONTACT LAYOUT ─── */}
        <div className="grid items-start gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          
          {/* LEFT: Information Panel */}
          <div className="flex flex-col gap-8">
            <div>
              <h3 className="text-xl font-semibold leading-tight text-white sm:text-2xl">
                Have a Learning Goal in Mind?
              </h3>
              <p className="mt-4 text-[12px] font-light leading-relaxed text-slate-400 md:text-[13px]">
                Whether you represent an educational institution, are interested in technology 
                workshops, or want to explore our programs, we’d love to hear from you and help 
                you find the right learning opportunities.
              </p>
            </div>

            {/* Contact Highlights */}
            <div className="flex flex-col gap-6">
              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-sky-400/20 bg-sky-400/10 text-sky-400">
                  <Building2 size={22} />
                </div>
                <div>
                  <h4 className="text-[15px] font-semibold text-white">Institutional Enquiries</h4>
                  <p className="mt-1 text-[12px] font-light leading-relaxed text-slate-400 md:text-[13px]">
                    Discuss workshops, educational programs and institutional collaborations.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-amber-400/20 bg-amber-400/10 text-amber-400">
                  <MessageSquare size={22} />
                </div>
                <div>
                  <h4 className="text-[15px] font-semibold text-white">Program Enquiries</h4>
                  <p className="mt-1 text-[12px] font-light leading-relaxed text-slate-400 md:text-[13px]">
                    Tell us about the technology topics and learning experiences you are interested in.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-emerald-400/20 bg-emerald-400/10 text-emerald-400">
                  <Mail size={22} />
                </div>
                <div>
                  <h4 className="text-[15px] font-semibold text-white">General Enquiries</h4>
                  <p className="mt-1 text-[12px] font-light leading-relaxed text-slate-400 md:text-[13px]">
                    Have a question or a collaboration idea? Share it with our team.
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Message */}
            <div className="rounded-xl border border-white/[0.06] bg-[#121E30] p-6">
              <div className="mb-3 flex items-center gap-2 text-sky-400">
                <Sparkles size={14} />
                <span className="text-[10px] uppercase tracking-wider">Let's Connect</span>
              </div>
              <p className="text-[12px] font-light leading-relaxed text-slate-400 md:text-[13.5px]">
                Every meaningful learning experience starts with a conversation.
              </p>
            </div>
          </div>

          {/* RIGHT: Enquiry Form */}
          <div className="rounded-xl border border-white/[0.08] bg-[#121E30] p-6 shadow-2xl sm:p-8">
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-white sm:text-xl">
                Send Us an Enquiry
              </h3>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Name + Email */}
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  aria-label="Full Name"
                  name="name"
                  type="text"
                  placeholder="Full Name *"
                  required
                  className="w-full rounded-xl border border-white/[0.08] bg-[#0D1728] px-4 py-3 text-[13px] text-white outline-none transition placeholder:text-slate-500 focus:border-sky-400 "
                />
                <input
                  aria-label="Email Address"
                  name="email"
                  type="email"
                  placeholder="Email Address *"
                  required
                  className="w-full rounded-xl border border-white/[0.08] bg-[#0D1728] px-4 py-3 text-[13px] text-white outline-none transition placeholder:text-slate-500 focus:border-sky-400 "
                />
              </div>

              {/* Phone + Institution */}
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  aria-label="Phone Number"
                  name="phone"
                  type="tel"
                  placeholder="Phone Number *"
                  required
                  className="w-full rounded-xl border border-white/[0.08] bg-[#0D1728] px-4 py-3 text-[13px] text-white outline-none transition placeholder:text-slate-500 focus:border-sky-400 "
                />
                <input
                  aria-label="Institution or Organisation"
                  name="institution"
                  type="text"
                  placeholder="Institution / Organisation"
                  className="w-full rounded-xl border border-white/[0.08] bg-[#0D1728] px-4 py-3 text-[13px] text-white outline-none transition placeholder:text-slate-500 focus:border-sky-400 "
                />
              </div>

              {/* Enquiry Type */}
              <select
                aria-label="Enquiry Type"
                name="enquiryType"
                required
                defaultValue=""
                className="w-full rounded-xl border border-white/[0.08] bg-[#0D1728] px-4 py-3 text-[13px] text-slate-400 outline-none transition focus:border-sky-400 "
              >
                <option value="" disabled>Select Enquiry Type *</option>
                {enquiryTypes.map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>

              {/* Message */}
              <textarea
                aria-label="Your Message"
                name="message"
                rows={4}
                required
                placeholder="Your Message *"
                className="w-full resize-none rounded-xl border border-white/[0.08] bg-[#0D1728] px-4 py-3 text-[13px] leading-relaxed text-white outline-none transition placeholder:text-slate-500 focus:border-sky-400 "
              />

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                aria-busy={isSubmitting}
                className="group flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 py-3 text-[13px] text-[#0D1728] transition-all duration-300 hover:bg-amber-300 hover:shadow-[0_0_20px_rgba(251,191,36,0.2)] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isSubmitting ? "Sending Enquiry..." : "Send Enquiry"}
                <Send
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </button>

              {/* Submission Notice */}
              {status && (
                <p
                  role="status"
                  aria-live="polite"
                  className="rounded-xl border border-amber-400/20 bg-amber-400/10 p-4 text-[13px] leading-relaxed text-amber-200"
                >
                  {status}
                </p>
              )}
            </form>
          </div>

        </div>
      </div>

      {/* Bottom Accent */}
      <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#38BDF8]/40 to-transparent" />
    </section>
  );
}
