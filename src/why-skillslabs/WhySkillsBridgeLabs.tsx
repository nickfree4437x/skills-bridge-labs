import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpenCheck,
  Lightbulb,
  MessageCircleMore,
  SlidersHorizontal,
  Sparkles,
  GraduationCap,
} from "lucide-react";

const reasons = [
  {
    title: "Practical Learning",
    description:
      "Go beyond concepts through demonstrations, guided exercises and practical activities that help learners understand how technology works.",
    icon: Lightbulb,
    accent: "sky",
  },
  {
    title: "Relevant Content",
    description:
      "Explore carefully selected technology topics that connect with learners' interests, learning levels and the changing digital landscape.",
    icon: BookOpenCheck,
    accent: "amber",
  },
  {
    title: "Interactive Sessions",
    description:
      "Encourage curiosity through discussions, demonstrations, questions and engaging learning activities.",
    icon: MessageCircleMore,
    accent: "violet",
  },
  {
    title: "Customised Delivery",
    description:
      "Plan learning sessions around an institution's audience, objectives, selected topics and available time.",
    icon: SlidersHorizontal,
    accent: "emerald",
  },
];

const accentStyles = {
  sky: {
    icon: "text-sky-400",
    iconBg: "bg-sky-400/10 border-sky-400/20",
    line: "bg-sky-400",
    hover: "group-hover:border-sky-400/40",
    label: "text-sky-400",
    hoverTitle: "group-hover:text-sky-300",
  },
  amber: {
    icon: "text-amber-400",
    iconBg: "bg-amber-400/10 border-amber-400/20",
    line: "bg-amber-400",
    hover: "group-hover:border-amber-400/40",
    label: "text-amber-400",
    hoverTitle: "group-hover:text-amber-300",
  },
  violet: {
    icon: "text-violet-400",
    iconBg: "bg-violet-400/10 border-violet-400/20",
    line: "bg-violet-400",
    hover: "group-hover:border-violet-400/40",
    label: "text-violet-400",
    hoverTitle: "group-hover:text-violet-300",
  },
  emerald: {
    icon: "text-emerald-400",
    iconBg: "bg-emerald-400/10 border-emerald-400/20",
    line: "bg-emerald-400",
    hover: "group-hover:border-emerald-400/40",
    label: "text-emerald-400",
    hoverTitle: "group-hover:text-emerald-300",
  },
};

export default function WhySkillsBridgeLabs() {
  return (
    <section
      id="why-skills-bridge-labs"
      className="relative isolate overflow-hidden bg-[#101B2D] py-16 text-white sm:py-24"
    >
      {/* Background Effects */}
      <div className="pointer-events-none absolute -left-40 top-10 -z-10 h-96 w-96 rounded-full bg-sky-500/[0.04] blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-96 w-96 rounded-full bg-amber-400/[0.03] blur-[120px]" />

      <div className="relative mx-auto max-w-[1288px] px-5 sm:px-8 lg:px-10">
        
        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-20 items-start">
          
          {/* ─── LEFT SIDE: Sticky Heading & Philosophy ─── */}
          <div className="lg:sticky lg:top-32">

            <h2 className="text-[22px] sm:text-[26px] md:text-[32px] font-semibold tracking-wide mb-2 leading-snug text-white">
              Why Choose Skills Bridge Labs <br className="hidden sm:block" />
               for Technology Learning?

            </h2>

            <p className="text-[12px] md:text-[13px] font-light leading-relaxed tracking-wide max-w-[580px] mx-auto text-slate-300">
              We believe that truly understanding technology is about more than just learning definitions 
              it's about exploring how it works in the real world. That's why we focus on making technology 
              education accessible to everyone, combining carefully selected content with practical, 
              interactive experiences. Our approach helps learners connect ideas to real-world applications, 
              building a deeper and more lasting understanding.
            </p>

            {/* Bottom Philosophy Card (Moved from bottom to left) */}
            <div className="mt-10 rounded-xl border border-white/[0.06] bg-[#121E30] p-6 sm:p-8">
              <h3 className="text-[16px] font-bold leading-snug text-white sm:text-[24px]">
                Learning That Goes Beyond the Basics.
              </h3>
              <p className="mt-3 text-[12px] md:text-[13px] font-light leading-relaxed text-slate-400">
                Our approach encourages curiosity and critical thinking, helping learners actively 
                discover technology, ask the right questions, and build a lasting understanding through 
                practical exploration.
              </p>
              <Link
                href="/about-us"
                className="mt-6 inline-flex items-center gap-2 text-[12px] md:text-[13px] text-white transition-all duration-300 hover:underline hover:text-sky-300"
              >
                Know Our Approach
                <ArrowRight size={16} className="text-sky-400" />
              </Link>
            </div>
          </div>

          {/* ─── RIGHT SIDE: Clean Reasons List ─── */}
          <div className="flex flex-col border-t border-white/[0.08]">
            {reasons.map((reason) => {
              const Icon = reason.icon;
              const style = accentStyles[reason.accent as keyof typeof accentStyles];

              return (
                <article
                  key={reason.title}
                  className="group relative flex flex-col sm:flex-row gap-6 sm:gap-8 border-b border-white/[0.08] py-8 transition-colors hover:bg-white/[0.02] px-2 sm:px-6 cursor-default"
                >
                  {/* Hover Left Indicator */}
                  <div className={`absolute bottom-0 left-0 top-0 w-0.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${style.line}`} />

                  {/* Icon & Number */}
                  <div className="flex sm:flex-col items-center sm:items-start gap-4 sm:w-[100px] shrink-0">
                    <div className={`flex h-11 w-11 items-center justify-center rounded-xl border transition-colors duration-300 ${style.iconBg} ${style.icon}`}>
                      <Icon size={20} strokeWidth={1.8} />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className={`mt-0 md:mt-2 text-[16px] md:text-[18px] font-semibold text-white transition-colors duration-300 ${style.hoverTitle}`}>
                      {reason.title}
                    </h3>
                    <p className="mt-1 text-[12px] md:text-[13px] font-light leading-relaxed text-slate-400">
                      {reason.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

        </div>

      </div>

      {/* Bottom Accent */}
      <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#38BDF8]/40 to-transparent" />
    </section>
  );
}