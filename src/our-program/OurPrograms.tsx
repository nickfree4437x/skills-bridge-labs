
import Link from "next/link";
import {
  ArrowRight,
  BrainCircuit,
  Building2,
  Compass,
  Lightbulb,
  Laptop,
  Presentation,
} from "lucide-react";

const programs = [
  {
    title: "Technology Awareness Programs",
    description:
      "Introduce learners to modern technology concepts, their practical applications and the opportunities shaping the digital world.",
    topics: ["Technology Concepts", "Digital Awareness", "Real-World Applications"],
    icon: Lightbulb,
    slug: "technology-awareness",
  },
  {
    title: "AI Awareness & Practical Sessions",
    description:
      "Explore artificial intelligence, understand its applications and get introduced to AI tools and responsible usage.",
    topics: ["AI Fundamentals", "AI Tools", "Responsible AI"],
    icon: BrainCircuit,
    slug: "ai-awareness",
  },
  {
    title: "Technology Workshops",
    description:
      "Focused learning sessions that introduce selected technology topics through explanations, demonstrations and interaction.",
    topics: ["Topic-Based Sessions", "Live Demonstrations", "Interactive Learning"],
    icon: Presentation,
    slug: "technology-workshops",
  },
  {
    title: "Hands-on Training Programs",
    description:
      "Structured learning experiences with guided exercises and practical activities to strengthen technology understanding.",
    topics: ["Guided Exercises", "Practical Activities", "Skill Development"],
    icon: Laptop,
    slug: "hands-on-training",
  },
  {
    title: "Career & Technology Guidance",
    description:
      "Help learners understand technology career pathways, emerging roles and the skills involved in different technology fields.",
    topics: ["Career Pathways", "Technology Roles", "Learning Roadmaps"],
    icon: Compass,
    slug: "career-technology-guidance",
  },
  {
    title: "Customised Institutional Programs",
    description:
      "Learning programs planned around an institution's audience, objectives, selected topics and available time.",
    topics: ["School Programs", "College Sessions", "Customised Learning"],
    icon: Building2,
    slug: "institutional-programs",
  },
];

export default function OurPrograms() {
  return (
    <section
      id="programs"
      className="relative isolate overflow-hidden bg-[#101B2D] py-12 text-white sm:py-12"
    >
      {/* Background Effects */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 -z-10 h-96 w-96 rounded-full bg-sky-500/[0.04] blur-[120px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-96 w-96 rounded-full bg-amber-400/[0.03] blur-[120px]"
      />

      <div className="relative mx-auto w-full max-w-[1288px] px-5 sm:px-8 lg:px-10">
        {/* Section Heading */}
        <div className="mb-4 w-full max-w-3xl md:mb-6">
          <h2 className="mb-2 text-left text-[22px] font-semibold leading-snug tracking-wide text-white sm:text-[26px] md:text-[32px]">
            Explore Our Learning Programs
          </h2>

          <p className="w-full max-w-[650px] text-left text-[12px] font-light leading-relaxed tracking-wide text-slate-300 md:text-[13px]">
            Explore diverse learning formats designed to build practical
            technology skills and digital awareness.
          </p>
        </div>

        {/* Editorial Split List */}
        <div className="flex flex-col border-t border-white/[0.08]">
          {programs.map((program) => {
            const Icon = program.icon;

            return (
              <article
                key={program.title}
                className="group relative flex flex-col gap-6 border-b border-white/[0.08] px-4 py-8 transition-colors hover:bg-white/[0.02] sm:px-6 sm:py-10 md:flex-row md:gap-12"
              >
                {/* Hover Indicator */}
                <div
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 top-0 w-0.5 bg-sky-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />

                {/* Left Side: Icon & Program Title */}
                <div className="flex flex-row items-center gap-4 md:w-[40%]">
                  <div
                    aria-hidden="true"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sky-400/10 bg-sky-400/[0.05] text-sky-400 transition-colors duration-300 group-hover:border-sky-400/30 group-hover:bg-sky-400/[0.08]"
                  >
                    <Icon size={20} strokeWidth={1.6} />
                  </div>

                  <h3 className="text-[15px] md:text-[20px] font-semibold leading-snug text-white transition-colors duration-300 group-hover:text-sky-100">
                    {program.title}
                  </h3>
                </div>

                {/* Right Side: Description & Topics */}
                <div className="flex flex-col gap-5 md:w-[60%]">
                  <p className="text-[12px] md:text-[13px] font-light leading-relaxed text-slate-300">
                    {program.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-2">
                    {program.topics.map((topic) => (
                      <span
                        key={topic}
                        className="rounded-md border border-white/[0.05] bg-white/[0.02] px-2.5 py-1.5 text-[10px] text-slate-400 transition-colors group-hover:border-sky-400/20 group-hover:text-sky-200"
                      >
                        {topic}
                      </span>
                    ))}

                    {/* <Link
                      href={`/contact-us?program=${program.slug}`}
                      aria-label={`Discuss ${program.title}`}
                      className="ml-auto inline-flex items-center gap-1 text-[11.5px] md:text-[12px] hover:underline text-sky-400 transition-all duration-300 hover:text-sky-300 group-hover:gap-2"
                    >
                      Explore
                      <ArrowUpRight size={14} />
                    </Link> */}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom CTA Panel */}
        <div className="relative mt-8 md:mt-12 overflow-hidden rounded-xl border border-white/[0.08] bg-gradient-to-r from-[#121E30] to-[#152438] p-8 shadow-2xl sm:mt-16 sm:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-sky-400/[0.08] blur-3xl"
          />

          <div className="relative flex flex-col items-center justify-between gap-5 text-center md:flex-row md:text-left">
            <div className="max-w-2xl">

              <h3 className="text-[14px] sm:text-[18px] font-semibold text-white">
                Looking for a Learning Program for Your Institution?
              </h3>
            </div>

            <Link
              href="/partner-with-us"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 py-2.5 text-[12px] text-[#101B2D] hover:bg-amber-300 sm:px-8 sm:text-[13.5px]"
            >
              Discuss a Program
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Accent */}
      <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#38BDF8]/40 to-transparent" />
    </section>
  );
}
