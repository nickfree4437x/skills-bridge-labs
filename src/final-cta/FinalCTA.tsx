import Link from "next/link";
import { ArrowRight, Handshake } from "lucide-react";

export default function FinalCTA() {
  return (
    <section className="relative isolate overflow-hidden bg-[#0D1728] py-16 sm:py-24">
      {/* Background Glows */}
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[600px] w-full max-w-[1000px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-500/[0.08] blur-[120px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-10 -z-10 h-96 w-96 rounded-full bg-amber-400/[0.05] blur-[120px]" />

      {/* Faint Grid Pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.03]"
        style={{
          backgroundImage: "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative mx-auto w-full max-w-[1000px] px-5 sm:px-8 lg:px-10">
        
        {/* ─── GRAND CTA BANNER ─── */}
        <div className="relative overflow-hidden rounded-[2rem] border border-white/[0.08] bg-gradient-to-b from-[#1B2D43] to-[#121E30] px-6 py-16 text-center shadow-2xl sm:px-12 sm:py-20">
          
          {/* Inner Top Border Highlight */}
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/50 to-transparent" />

          <h2 className="mx-auto max-w-3xl text-[22px] sm:text-[26px] md:text-[32px] font-semibold tracking-wide mb-2 leading-snug text-white">
            Let's Build the <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-500">
              Future Together.
            </span>
          </h2>

          {/* Buttons */}
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Link 
              href="/request-a-workshop" 
              className="group inline-flex min-h-[45px] items-center justify-center gap-2 rounded-xl bg-amber-500 px-8 py-2 md:py-2.5 text-[12px] md:text-[13.5px] text-[#111827] transition-all duration-300 hover:bg-amber-400 hover:shadow-sm focus-visible:outline-none"
            >
              Request a Workshop
              <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            
            <Link 
              href="/partner-with-us" 
              className="group inline-flex min-h-[45px] items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-8 py-2 md:py-2.5 text-[12px] md:text-[13.5px] text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/[0.08] hover:border-white/30 focus-visible:outline-none"
            >
              <Handshake size={18} className="text-amber-400 transition-transfor" />
              Partner With Us
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}