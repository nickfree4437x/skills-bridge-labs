import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { aiAudiences } from "../data/aiDomain";

export default function AIAudienceSection() {
  return (
    <section className="relative overflow-hidden bg-[#132238] py-8 text-white sm:py-10">
      {/* Background Glow */}
      <div className="mx-auto w-full max-w-[1288px] px-5 sm:px-8 lg:px-10">
        <div className="max-w-3xl mb-8 md:mb-10">
          <h2 className="text-[22px] sm:text-[26px] md:text-[32px] font-semibold tracking-wide mb-2 leading-snug text-white">
            Bringing AI Education to Every Learning Environment.
          </h2>
          <p className="text-[12px] md:text-[13.5px] font-light leading-relaxed tracking-wide max-w-[650px] text-slate-300">
            Learning experiences can be shaped around the age group, interests and objectives of each audience.
          </p>
        </div>

        {/* ─── EDITORIAL NUMBERED LAYOUT ─── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {aiAudiences.map(({ title, description, icon: Icon }) => (
            <div 
              key={title} 
              className="group relative flex flex-col border-t border-white/10 pt-8 transition-colors duration-300 hover:border-sky-400/30"
            >

              {/* Icon Box */}
              <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-xl border border-white/[0.05] bg-white/[0.02] text-sky-400 transition-all">
                <Icon size={24} strokeWidth={1.8} />
              </div>

              {/* Content */}
              <div className="relative z-10 mt-5">
                <h3 className="text-[14px] md:text-[16px] font-semibold text-white transition-colors">
                  {title}
                </h3>
                <p className="mt-2 text-[12px] md:text-[13.5px] leading-relaxed text-slate-400 mb-4">
                  {description}
                </p>
              </div>

              {/* CTA Link */}
              <Link 
                href="/contact?topic=ai-workshop" 
                className="relative z-10 mt-auto inline-flex items-center gap-2 text-[13px] hover:underline text-sky-400 transition-colors hover:text-sky-500"
              >
                Discuss a session
                <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}