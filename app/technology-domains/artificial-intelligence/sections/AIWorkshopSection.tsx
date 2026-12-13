import { aiWorkshopExperiences } from "../data/aiDomain";
import Image from "next/image";

export default function AIWorkshopSection() {
  return (
    <section id="ai-workshop" className="relative overflow-hidden bg-[#0D1728] py-16 text-white sm:py-20">
      {/* Background Glow */}
      <div aria-hidden="true" className="pointer-events-none absolute right-0 top-1/4 -z-10 h-[500px] w-[500px] rounded-full bg-sky-500/[0.04] blur-[120px]" />

      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          
          {/* ─── LEFT SIDE: Image & Floating Badge ─── */}
          <div className="relative">
            {/* Main Image Container */}
            <div className="relative overflow-hidden rounded-lg border border-white/[0.08] bg-[#121E30] shadow-sm shadow-black/40 group">
              <Image
                  src="https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?auto=format&fit=crop&w=1200&q=85"
                  alt="Students collaborating during a learning workshop"
                  width={1200}
                  height={900}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-105"
                />
              {/* Image Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D1728]/80 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>

          {/* ─── RIGHT SIDE: Text & 2x2 Feature Grid ─── */}
          <div className="pt-8 lg:pt-0">
            
            <h2 className="text-[22px] sm:text-[26px] md:text-[32px] font-semibold tracking-wide mb-2 leading-snug text-white">
              Experience AI Beyond the Classroom.
            </h2>
            
            <p className="text-[12px] md:text-[13.5px] font-light leading-relaxed tracking-wide max-w-[650px] text-slate-300">
              Our interactive AI sessions introduce students to emerging technologies through live demonstrations, guided activities and practical exploration.
            </p>

            {/* 2x2 Feature Grid */}
            <div className="mt-6 md:mt-8 grid gap-6 sm:grid-cols-2">
              {aiWorkshopExperiences.map(({ title, description, icon: Icon }, index) => (
                <div key={title} className="group flex flex-col gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/20 bg-sky-400/10 text-sky-400 transition-all">
                    <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-[13px] md:text-[14px] font-semibold text-white transition-colors">
                      {title}
                    </h3>
                    <p className="mt-1 text-[12px] md:text-[13.5px] leading-relaxed text-slate-400">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}