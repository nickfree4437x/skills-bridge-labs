import { aiFaqs } from "../data/aiDomain";
import { Plus, Minus } from "lucide-react";

export default function AIFAQSection() {
  return (
    <section className="relative overflow-hidden bg-[#132238] py-10 text-white sm:py-16">
      {/* Background Glow */}
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[400px] w-full max-w-[800px] -translate-x-1/2 rounded-full bg-sky-500/[0.03] blur-[120px]" />

      {/* Main Container - Width thodi kam ki hai (900px) taaki text lamba na ho */}
      <div className="relative mx-auto w-full max-w-[900px] px-5 sm:px-8">
        
        {/* ─── CENTERED HEADER ─── */}
        <div className="mb-6 w-full sm:mb-8">
          <h2 className="mb-2 text-left text-[22px] font-semibold leading-snug tracking-wide text-white sm:text-[26px] md:text-[32px]">
            Frequently Asked Questions.
          </h2>

          <p className="w-full max-w-xl text-left text-[12px] font-light leading-relaxed tracking-wide text-slate-300 md:text-[13.5px]">
            Find answers to common questions about Artificial Intelligence and our learning sessions.
          </p>
        </div>

        {/* ─── WIDE ACCORDION LIST ─── */}
        <div className="flex flex-col gap-3">
          {aiFaqs.map((faq) => (
            <details 
              key={faq.question} 
              className="group overflow-hidden rounded-xl border border-white/[0.06] bg-[#132238] transition-all duration-300 open:border-sky-400/30 open:bg-[#152438] hover:border-white/[0.1]"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-4 sm:p-5 outline-none marker:content-none">
                {/* Question */}
                <span className="text-[14px] sm:text-[15px] font-semibold text-slate-200 transition-colors group-hover:text-white group-open:text-sky-300">
                  {faq.question}
                </span>

                {/* Plus/Minus Icon */}
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.02] text-slate-400 transition-all duration-300 group-hover:border-sky-400/30 group-hover:text-sky-400 group-open:border-sky-400/50 group-open:bg-sky-400/10 group-open:text-sky-400">
                  <Plus size={16} className="group-open:hidden" />
                  <Minus size={16} className="hidden group-open:block" />
                </div>
              </summary>
              
              {/* Answer */}
              <div className="px-5 pb-5 sm:px-6 sm:pb-6">
                <p className="text-[12px] md:text-[13.5px] leading-relaxed text-slate-400 sm:text-[15px] border-t border-white/[0.06] pt-4 mt-1">
                  {faq.answer}
                </p>
              </div>
            </details>
          ))}
        </div>

      </div>
    </section>
  );
}