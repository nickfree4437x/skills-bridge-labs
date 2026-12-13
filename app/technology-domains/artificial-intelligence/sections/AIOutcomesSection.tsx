import { aiOutcomes } from "../data/aiDomain";

export default function AIOutcomesSection() {
  return (
    <section className="relative overflow-hidden bg-[#0D1728] py-8 text-white sm:py-12">
      {/* Soft Background Glow */}
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[500px] w-full max-w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-500/[0.02] blur-[120px]" />

      <div className="relative mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10">
        
        {/* ─── CLEAN HEADER ─── */}
        <div className="mb-8 w-full max-w-3xl md:mb-10">
          <h2 className="mb-2 text-left text-[22px] font-semibold leading-snug tracking-wide text-white sm:text-[26px] md:text-[32px]">
            What Will You Discover?
          </h2>

          <p className="w-full max-w-[650px] text-left text-[12px] font-light leading-relaxed tracking-wide text-slate-300 md:text-[13.5px]">
            Participants can build a clearer understanding of AI concepts and discover ways to explore these technologies responsibly.
          </p>
        </div>

        {/* ─── MINIMALIST GRID (Full Width) ─── */}
        {/* 🚨 Yahan se max-w-4xl hata diya hai taaki grid pura 1280px cover kare */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {aiOutcomes.map((outcome, index) => (
            <div 
              key={outcome} 
              className="group relative flex items-start gap-4 rounded-xl border border-white/[0.05] bg-[#121E30] p-5 sm:p-6 transition-all duration-300 hover:border-sky-400/30 hover:bg-[#152438]"
            >
              {/* Minimal Number Badge */}
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/[0.03] text-[12px] text-slate-500 transition-colors duration-300 group-hover:bg-sky-400/10 group-hover:text-sky-400">
                {String(index + 1).padStart(2, '0')}
              </div>

              {/* Text Content */}
              <div className="flex flex-col pt-2 pr-4">
                <p className="text-[12px] sm:text-[13.5px] leading-relaxed text-slate-300 transition-colors duration-300 group-hover:text-white">
                  {outcome}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}