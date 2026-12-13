
import {
  GraduationCap,
  Lightbulb,
  Laptop,
} from "lucide-react";

const learningAreas = [
  {
    number: "01",
    icon: Lightbulb,
    title: "Technology Awareness",
    description:
      "Discover emerging technologies, understand their potential and explore how they are shaping the world.",
    color: "text-[#38BDF8]",
    background: "bg-[#38BDF8]/10",
    border: "border-[#38BDF8]/20",
  },
  {
    number: "02",
    icon: Laptop,
    title: "Practical Learning",
    description:
      "Turn concepts into experiences through interactive sessions, demonstrations and hands-on activities.",
    color: "text-[#F59E0B]",
    background: "bg-[#F59E0B]/10",
    border: "border-[#F59E0B]/20",
  },
  {
    number: "03",
    icon: GraduationCap,
    title: "Skill Development",
    description:
      "Build technology knowledge, strengthen practical understanding and prepare for future opportunities.",
    color: "text-emerald-400",
    background: "bg-emerald-400/10",
    border: "border-emerald-400/20",
  },
];

export default function BrandIntroduction() {
  return (
    <section
      id="about-us"
      className="relative isolate overflow-hidden bg-[#101B2D] py-4 text-white sm:py-20 lg:py-24"
    >
      {/* Background Effects */}
      <div className="pointer-events-none absolute -left-40 top-0 -z-10 h-[400px] w-[400px] rounded-full bg-[#38BDF8]/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-[400px] w-[400px] rounded-full bg-[#F59E0B]/10 blur-[120px]" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-10">

        {/* LEFT CONTENT - ABOUT SKILLS BRIDGE LABS */}
        <div className="w-full px-5 py-10 text-center sm:px-8 sm:py-12 lg:px-10 lg:py-6">

          <h2 className="mt-5 text-[22px] font-semibold leading-snug tracking-wide text-white sm:text-[26px] md:text-[32px]">
            Bridging Education with Technology
          </h2>

          <p className="mx-auto mt-4 text-[12px] font-light leading-relaxed tracking-wide text-slate-300 md:text-[13px]">
            Skills Bridge Labs empowers students and educational institutions
            to explore emerging technologies, understand their real-world
            applications, and discover new possibilities for learning and growth.
          </p>

          <div className="mt-6">
            <h3 className="text-[14px] font-medium text-sky-300 sm:text-[16px]">
              Explore Emerging Technologies
            </h3>

            <p className="mx-auto mt-2 max-w-3xl text-[12px] font-light leading-relaxed tracking-wide text-slate-300 md:text-[13px]">
              Discover artificial intelligence, software development and
              emerging technologies that are shaping the future of education,
              industries and everyday life.
            </p>
          </div>

          <div className="mt-7">
            <h3 className="text-[14px] font-medium text-amber-300 sm:text-[16px]">
              Learn Through Experience
            </h3>

            <p className="mx-auto mt-2 max-w-3xl text-[12px] font-light leading-relaxed tracking-wide text-slate-300 md:text-[13px]">
              Experience interactive awareness sessions, engaging demonstrations
              and hands-on workshops that make technology easier to understand
              and explore.
            </p>
          </div>

          <div className="mt-7">
            <h3 className="text-[14px] font-medium text-emerald-300 sm:text-[16px]">
              Build Skills for Tomorrow
            </h3>

            <p className="mx-auto mt-2 max-w-3xl text-[12px] font-light leading-relaxed tracking-wide text-slate-300 md:text-[13px]">
              Strengthen practical understanding, encourage curiosity and help
              learners develop confidence to explore opportunities in an
              increasingly technology-driven world.
            </p>
          </div>

        </div>

        {/* RIGHT CONTENT - LEARNING APPROACH */}
        <div className="relative w-full">

          <div className="relative overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#1B3049] to-[#142238] p-5 pt-7 shadow-sm shadow-black/20 sm:p-6 sm:pt-8 lg:p-7 lg:pt-8">

            {/* Top Accent */}
            <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-[#38BDF8] via-[#38BDF8]/40 to-[#F59E0B]" />

            {/* Card Header */}
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-3">
              <div>
                <h3 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
                  How We Help You Grow.
                </h3>
                <p className="text-[11.5px] font-light leading-relaxed text-slate-400 sm:text-[13px]">
                  Three key areas that shape our learning experiences.
                </p>
              </div>

              <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#38BDF8]/20 bg-[#38BDF8]/10 text-[#38BDF8] sm:flex">
                <GraduationCap size={26} strokeWidth={1.6} />
              </div>
            </div>

            {/* Learning Areas */}
            <div className="mt-5 space-y-3">
              {learningAreas.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.number}
                    className="group relative flex items-start gap-3 overflow-hidden rounded-xl border border-white/[0.07] bg-[#101B2D]/55 p-3.5 transition-all duration-300 hover:border-white/15 hover:bg-[#101B2D]/90 sm:gap-4 sm:p-4"
                  >
                    <span className="absolute inset-y-0 left-0 w-0.5 origin-top scale-y-0 bg-gradient-to-b from-[#38BDF8] to-[#F59E0B] transition-transform duration-300 group-hover:scale-y-100" />

                    {/* Icon */}
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${item.border} ${item.background} ${item.color} transition-transform duration-300 sm:h-11 sm:w-11`}
                    >
                      <Icon size={21} strokeWidth={1.8} />
                    </div>

                    {/* Content */}
                    <div className="min-w-0 flex-1">
                      <h4 className="text-sm font-semibold text-white sm:text-base">
                        {item.title}
                      </h4>
                      <p className="mt-0.5 text-[11px] leading-relaxed text-slate-400 sm:text-[13px] sm:leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Message */}
            <div className="mt-4 flex items-center gap-3 border-t border-white/10 pt-3 md:mt-5 md:pt-5">
              {/* <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#38BDF8]/10">
                <Sparkles size={14} className="text-[#38BDF8]" />
              </div> */}
              <p className="text-[11.5px] font-light leading-relaxed text-slate-300 sm:text-[13.5px]">
                Building understanding through awareness, experience and learning.
              </p>
            </div>

          </div>
        </div>

      </div>

      {/* Bottom Accent */}
      <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#38BDF8]/40 to-transparent" />
    </section>
  );
}
