import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  BrainCircuit,
  Lightbulb,
  ShieldCheck,
} from "lucide-react";

const aiHeroData = {
  eyebrow: "Artificial Intelligence & Machine Learning",
  title: "Understand AI. Explore Its Possibilities.",
  description:
    `Discover how Artificial Intelligence and Machine Learning work, explore their real-world applications 
    and understand their impact. Through interactive demonstrations and hands-on learning, students gain 
    practical insights into AI technologies and future possibilities.`,
  image: "/images/ai-hero-bg.png",
  primaryCta: "Explore AI Workshops",
  secondaryCta: "Request a Workshop",
};

const learningHighlights = [
  {
    icon: Lightbulb,
    label: "AI Awareness",
  },
  {
    icon: BrainCircuit,
    label: "Interactive Learning",
  },
  {
    icon: ShieldCheck,
    label: "Responsible AI",
  },
];

type Props = {
  data?: typeof aiHeroData;
};

export default function AIHeroSection({ data = aiHeroData }: Props) {
  return (
    <section
      aria-labelledby="ai-hero-heading"
      className="relative isolate flex min-h-[650px] items-center overflow-hidden bg-[#101B2D] text-white sm:min-h-[700px] lg:min-h-[750px]"
    >
      {/* Background Image with subtle scale effect */}
      <div aria-hidden="true" className="absolute inset-0 -z-20">
        <Image
          src={data.image}
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center opacity-80"
        />
      </div>

      {/* Dark Gradients for perfect text readability */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-[#101B2D] via-[#101B2D]/95 to-[#101B2D]/40"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-[#101B2D] via-transparent to-[#101B2D]/50"
      />

      {/* Main Content Container */}
      <div className="mx-auto w-full max-w-[1288px] px-5 py-24 sm:px-8 sm:py-28 lg:px-10 lg:py-32">
        <div className="max-w-3xl">
          
          {/* Eyebrow Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-sky-400/20 bg-sky-400/[0.08] px-4 py-2 text-[9px] md:text-[10px] uppercase tracking-[0.16em] text-sky-300 backdrop-blur-md transition-colors">
            {data.eyebrow}
          </div>

          {/* Main Heading */}
          <h1
            id="ai-hero-heading"
            className="font-semibold text-[25px] leading-[1.16] tracking-[-0.02em] text-white min-[400px]:text-[30px] sm:text-[36px] md:text-[42px] lg:text-[48px]"
          >
             Artificial Intelligence
            <span className="mt-1.5 block text-sky-400">
              Simplified for Everyone.
            </span>
          </h1>

          {/* Description Text */}
          <p className="mt-6 max-w-[550px] text-[12px] sm:text-[13px] md:text-[13.5px] font-light leading-relaxed text-slate-200/90">
            {data.description}
          </p>

          {/* CTA Buttons */}
          <div className="mt-9 flex flex-col gap-3.5 min-[480px]:flex-row">
            
            {/* Primary Button */}
            <Link
              href="#ai-workshop"
              className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#F59E0B] px-7 py-3 text-[12px] md:text-[13px] text-[#101B2D] shadow-sm transition-all duration-300 hover:bg-[#FBBF24] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 focus-visible:ring-offset-4 focus-visible:ring-offset-[#101B2D] hover:shadow-amber-400/20"
            >
              {data.primaryCta}
              <ArrowRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>

            {/* Secondary Button */}
            <Link
              href="/request-a-workshop"
              className="inline-flex min-h-12 items-center justify-center rounded-lg border border-white/20 bg-white/[0.04] px-7 py-3 text-[12px] md:text-[13px] text-white backdrop-blur-md transition-all duration-300 hover:border-white/40 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-4 focus-visible:ring-offset-[#101B2D]"
            >
              {data.secondaryCta}
            </Link>
          </div>

          {/* Learning Highlights (Features) */}
          <div className="mt-12 grid max-w-[650px] grid-cols-2 gap-x-6 gap-y-4 border-t border-white/10 pt-7 min-[480px]:grid-cols-3 sm:mt-14">
            {learningHighlights.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="group flex min-w-0 items-center gap-3"
                >
                  {/* Icon Box */}
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-sky-400/20 bg-sky-400/10 transition-colors">
                    <Icon
                      size={10}
                      className="text-sky-400"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  </div>

                  {/* Text */}
                  <span className="text-[12px] leading-tight text-slate-300 transition-colors sm:text-[13px]">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}