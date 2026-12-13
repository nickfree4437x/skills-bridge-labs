
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ShieldCheck,
  LockKeyhole,
  Eye,
} from "lucide-react";

const cyberHeroData = {
  eyebrow: "Cybersecurity",
  title: "Discover Cybersecurity",
  image:
    "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1800&q=85",
  primaryCta: "Explore Workshops",
  secondaryCta: "Request a Workshop",
};

const learningHighlights = [
  {
    icon: ShieldCheck,
    label: "Cyber Awareness",
  },
  {
    icon: LockKeyhole,
    label: "Digital Security",
  },
  {
    icon: Eye,
    label: "Online Safety",
  },
];

export default function CyberHeroSection() {
  return (
    <section
      aria-labelledby="cyber-hero-heading"
      className="relative isolate flex min-h-[650px] items-center overflow-hidden bg-[#101B2D] text-white sm:min-h-[700px] lg:min-h-[750px]"
    >
      {/* Background Image */}
      <div aria-hidden="true" className="absolute inset-0 -z-20">
        <Image
          src={cyberHeroData.image}
          alt=""
          fill
          sizes="100vw"
          priority
          className="object-cover object-center opacity-80"
        />
      </div>

      {/* Dark Gradient Overlays */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-[#101B2D] via-[#101B2D]/95 to-[#101B2D]/40"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-[#101B2D] via-transparent to-[#101B2D]/50"
      />

      {/* Main Content */}
      <div className="mx-auto w-full max-w-[1288px] px-5 py-24 sm:px-8 sm:py-28 lg:px-10 lg:py-32">
        <div className="max-w-3xl">

          {/* Eyebrow Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-sky-400/20 bg-sky-400/[0.08] px-4 py-2 text-[9px] uppercase tracking-[0.16em] text-sky-300 backdrop-blur-md transition-colors sm:text-[10px]">
            {cyberHeroData.eyebrow}
          </div>

          {/* Main Heading */}
          <h1
            id="cyber-hero-heading"
            className="font-semibold text-[25px] leading-[1.16] tracking-[-0.02em] text-white min-[400px]:text-[30px] sm:text-[36px] md:text-[42px] lg:text-[48px]"
          >
            {cyberHeroData.title}
            <span className="mt-1.5 block text-sky-400">
              Stay Protected.
            </span>
          </h1>

          {/* Description */}
          <p className="mt-6 max-w-[500px] text-[12px] font-light leading-relaxed text-slate-200/90 sm:text-[13px] md:text-[13.5px]">
            Explore cybersecurity fundamentals, online safety, digital privacy and ethical security practices 
            through interactive learning, while understanding common online threats and ways to stay protected.
          </p>

          {/* CTA Buttons */}
          <div className="mt-9 flex flex-col gap-3.5 min-[480px]:flex-row">

            {/* Primary CTA */}
            <Link
              href="#cyber-workshop"
              className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#F59E0B] px-7 py-3 text-[12px] text-[#101B2D] shadow-sm transition-all duration-300 hover:bg-[#FBBF24] hover:shadow-amber-400/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 focus-visible:ring-offset-4 focus-visible:ring-offset-[#101B2D] md:text-[13px]"
            >
              {cyberHeroData.primaryCta}

              <ArrowRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>

            {/* Secondary CTA */}
            <Link
              href="/request-a-workshop"
              className="inline-flex min-h-12 items-center justify-center rounded-lg border border-white/20 bg-white/[0.04] px-7 py-3 text-[12px] text-white backdrop-blur-md transition-all duration-300 hover:border-white/40 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-4 focus-visible:ring-offset-[#101B2D] md:text-[13px]"
            >
              {cyberHeroData.secondaryCta}
            </Link>
          </div>

          {/* Learning Highlights */}
          <div className="mt-12 grid max-w-[650px] grid-cols-2 gap-x-6 gap-y-4 border-t border-white/10 pt-7 min-[480px]:grid-cols-3 sm:mt-14">
            {learningHighlights.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="group flex min-w-0 items-center gap-3"
                >
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-sky-400/20 bg-sky-400/10 transition-colors">
                    <Icon
                      size={10}
                      className="text-sky-400"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  </div>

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
