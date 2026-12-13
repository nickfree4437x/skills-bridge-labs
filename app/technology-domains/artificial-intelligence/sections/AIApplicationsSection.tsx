import { aiApplications } from "../data/aiDomain";

export default function AIApplicationsSection() {
  return (
    <section className="relative overflow-hidden bg-[#0D1728] py-12 text-white sm:py-16">
      {/* Background Glow */}
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[400px] w-full max-w-[800px] -translate-x-1/2 rounded-full bg-sky-500/[0.03] blur-[120px]" />

      {/* 🚨 Width badha kar max-w-[1280px] kiya hai taaki baaki sections se match kare */}
      <div className="relative mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10">
        
        {/* Header Section */}
        <div className="mb-8 w-full max-w-3xl md:mb-10">
          <h2 className="mb-3 text-left text-[22px] font-semibold leading-snug tracking-wide text-white sm:text-[26px] md:text-[32px]">
            AI in the Real World
          </h2>

          <p className="mt-0 w-full max-w-[650px] text-left text-[12px] font-light leading-relaxed tracking-wide text-slate-300 md:text-[13.5px]">
            AI is not limited to research labs. It is already being applied in many areas of everyday life. Explore how intelligent systems are shaping different industries.
          </p>
        </div>

        {/* Minimalist Elegant List */}
        <div className="flex flex-col border-t border-white/[0.08]">
          {aiApplications.map(({ title, description, icon: Icon }) => (
            <div
              key={title}
              className="group relative flex flex-col lg:flex-row lg:items-center justify-between gap-4 lg:gap-8 border-b border-white/[0.08] py-8 transition-colors hover:bg-white/[0.02] px-2 sm:px-6"
            >
              {/* Left Side: Icon & Title (30% width) */}
              <div className="flex items-center gap-5 sm:gap-6 lg:w-[30%] shrink-0">
                <span className="flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-xl bg-white/[0.04] text-slate-400 transition-colors duration-300 group-hover:bg-sky-400/10 group-hover:text-sky-400">
                  <Icon size={24} strokeWidth={1.5} />
                </span>
                <h3 className="text-[16px] font-semibold text-slate-200 transition-colors duration-300 group-hover:text-white sm:text-[18px]">
                  {title}
                </h3>
              </div>

              {/* Middle Side: Description (60% width) */}
              <div className="lg:w-[60%] pl-[68px] sm:pl-[80px] lg:pl-0">
                <p className="text-[12px] sm:text-[13.5px] font-light leading-relaxed text-slate-400 transition-colors duration-300 group-hover:text-slate-300">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}