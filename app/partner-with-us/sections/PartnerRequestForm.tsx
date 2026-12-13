"use client";

import { useState } from "react";
import emailjs from "@emailjs/browser";
import toast from "react-hot-toast";
import { Send, CheckCircle2, Building2, UserRound, Lightbulb } from "lucide-react";

const inputClass =
  "w-full rounded-xl border border-white/[0.08] bg-[#0D1728] px-4 py-2.5 md:py-3 text-[13px] text-white outline-none transition placeholder:text-slate-500 focus:border-sky-400";

const SERVICE_ID = "service_wjsae4f";
const TEMPLATE_ID = "YOUR_CONTACT_TEMPLATE_ID";
const PUBLIC_KEY = "RFBdb_zjc-Nx9AL3f";

export default function PartnerRequestForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (loading) return;

    const form = e.currentTarget;
    const formData = new FormData(form);

    const templateParams = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      designation: formData.get("designation") || "Not provided",
      organisation: formData.get("organisation"),
      organisationType: formData.get("organisationType"),
      location: formData.get("location"),
      website: formData.get("website") || "Not provided",
      partnershipInterest: formData.get("partnershipInterest"),
      interestArea: formData.get("interestArea") || "Not specified",
      message: formData.get("message"),
    };

    setLoading(true);

    try {
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY);
      toast.success("Partnership enquiry sent successfully!");
      form.reset();
      setSubmitted(true);
    } catch (error) {
      console.error("EmailJS partnership submission error:", error);
      toast.error("Unable to send enquiry. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section
      id="partnership-enquiry"
      className="relative isolate overflow-hidden bg-[#0D1728] px-5 py-16 sm:px-8 sm:py-24 lg:px-10"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[400px] w-full max-w-[800px] -translate-x-1/2 rounded-full bg-sky-500/[0.03] blur-[120px]" />

      <div className="mx-auto max-w-[1000px]">
        {/* HEADER */}
        <div className="mb-8 md:mb-10 text-center">
          <h2 className="mb-2 text-left text-[22px] font-semibold leading-snug tracking-wide text-white sm:text-[26px] md:text-[32px]">
            Let’s Build Something Great Together
          </h2>
          <p className="w-full max-w-[650px] text-left text-[12px] font-light leading-relaxed tracking-wide text-slate-300 md:text-[13px]">
            Tell us about yourself and your collaboration idea. We'd love to understand how we can work together.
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
            <p className="mx-auto mt-3 max-w-md text-[12px] md:text-[13.5px] text-slate-400">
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
            {/* SECTION 1: YOUR DETAILS */}
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-400/10 text-sky-400">
                <UserRound size={20} />
              </div>
              <div>
                <h3 className="text-[14px] md:text-[16px] font-semibold text-white">
                  Your Details
                </h3>
                <p className="text-[12px] text-slate-500">
                  Let us know who we'll be connecting with
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <input
                required
                name="name"
                aria-label="Full Name"
                placeholder="Full Name *"
                className={inputClass}
              />
              <input
                required
                type="email"
                name="email"
                aria-label="Work Email"
                placeholder="Work Email *"
                className={inputClass}
              />
              <input
                required
                type="tel"
                name="phone"
                pattern="[0-9+\-\s()]{10,}"
                aria-label="Contact Number"
                placeholder="Contact Number *"
                className={inputClass}
              />
              <input
                name="designation"
                aria-label="Designation"
                placeholder="Designation (Optional)"
                className={inputClass}
              />
            </div>

            <div className="my-8 border-t border-white/[0.06]" />

            {/* SECTION 2: ORGANISATION DETAILS */}
            <div className="mb-8 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/10 text-amber-400">
                <Building2 size={20} />
              </div>
              <div>
                <h3 className="text-[16px] font-bold text-white">
                  Organisation Details
                </h3>
                <p className="text-[12px] text-slate-500">
                  Tell us about your organisation or initiative
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <input
                required
                name="organisation"
                aria-label="Organisation Name"
                placeholder="Organisation Name *"
                className={inputClass}
              />
              <select
                required
                name="organisationType"
                aria-label="Organisation Type"
                defaultValue=""
                className={`${inputClass} text-slate-400`}
              >
                <option value="" disabled>
                  Select Organisation Type *
                </option>
                <option>School / College / University</option>
                <option>Training Institute</option>
                <option>Technology Company</option>
                <option>NGO / Community</option>
                <option>Government Organisation</option>
                <option>Independent Educator</option>
                <option>Other</option>
              </select>
              <input
                required
                name="location"
                aria-label="City or Location"
                placeholder="City / Location *"
                className={inputClass}
              />
              <input
                type="url"
                name="website"
                aria-label="Website"
                placeholder="Website (Optional)"
                className={inputClass}
              />
            </div>

            <div className="my-8 border-t border-white/[0.06]" />

            {/* SECTION 3: PARTNERSHIP IDEA */}
            <div className="mb-8 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-400/10 text-violet-400">
                <Lightbulb size={20} />
              </div>
              <div>
                <h3 className="text-[16px] font-bold text-white">
                  Your Partnership Idea
                </h3>
                <p className="text-[12px] text-slate-500">
                  What kind of collaboration are you interested in?
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <select
                required
                name="partnershipInterest"
                aria-label="Partnership Interest"
                defaultValue=""
                className={`${inputClass} text-slate-400`}
              >
                <option value="" disabled>
                  Partnership Interest *
                </option>
                <option>Educational Partnership</option>
                <option>Workshop Collaboration</option>
                <option>Technology Partnership</option>
                <option>Community Outreach</option>
                <option>Content / Knowledge Partnership</option>
                <option>Event Collaboration</option>
                <option>Other</option>
              </select>
              <select
                name="interestArea"
                aria-label="Area of Interest"
                defaultValue=""
                className={`${inputClass} text-slate-400`}
              >
                <option value="">Area of Interest (Optional)</option>
                <option>Artificial Intelligence</option>
                <option>Technology Education</option>
                <option>Software Development</option>
                <option>Cybersecurity</option>
                <option>Data Science</option>
                <option>Multiple Areas</option>
                <option>Other</option>
              </select>
              <textarea
                required
                name="message"
                rows={4}
                aria-label="Tell Us About Your Idea"
                placeholder="Tell Us About Your Idea * (Goals, expectations, etc.)"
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
                {loading ? "Sending Enquiry..." : "Submit Partnership Enquiry"}
                {!loading && (
                  <Send className="h-4 w-4 transition-transform" />
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}