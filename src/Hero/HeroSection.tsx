
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";

const learningHighlights = [
  "Technology Awareness",
  "Practical Learning",
  "Skill Development",
  "Digital Confidence",
];

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-[#101B2D] text-white"
    >
      {/* Background Effects */}
      <div className="pointer-events-none absolute -left-40 top-0 -z-10 h-[400px] w-[400px] rounded-full bg-[#38BDF8]/10 blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-[400px] w-[400px] rounded-full bg-[#F59E0B]/10 blur-[120px]" />

      <div className="mx-auto grid min-h-[640px] max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-2 lg:gap-10 lg:px-10 lg:py-20">

        {/* LEFT CONTENT */}
        <div className="relative z-10 max-w-2xl">

          {/* Main Heading */}
          <h1 className="font-semibold text-[25px] leading-[1.16] tracking-[-0.02em] text-white min-[400px]:text-[30px] sm:text-[36px] md:text-[42px] lg:text-[48px]">
            Empowering
            <span className="text-[#38BDF8]"> Education</span>
            <span className="mt-1 block">
              Through <span className="text-[#F59E0B]">Technology</span>
            </span>
          </h1>

          {/* Description */}
          <p className="mt-4 max-w-xl mx-auto text-[12.5px] leading-[1.5] text-white/90 min-[400px]:text-[13px] sm:mx-0 font-light sm:mt-4 sm:max-w-lg sm:text-[13px] sm:leading-[1.5] md:text-[13.5px]">
            We empower students and educational institutions to explore emerging technologies through 
            engaging awareness sessions, interactive workshops, and hands on learning experiences, 
            making technology easier to understand while encouraging curiosity and building practical 
            skills for a technology-driven future.
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/#programs"
              className="group inline-flex items-center justify-center gap-2 rounded-lg bg-[#F59E0B] px-7 py-3 md:py-3.5 text-[13px] md:text-[13.5px] text-[#101B2D] transition-all duration-300 hover:bg-[#FBBF24] hover:shadow-sm hover:shadow-amber-400/20"
            >
              Explore Our Programs

              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>

            <Link
              href="/partner-with-us"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] px-7 py-3 md:py-3.5 text-[13px] md:text-[13.5px] text-white transition-all duration-300 hover:border-[#38BDF8]/50 hover:bg-[#38BDF8]/10"
            >
              Partner With Us

              <ArrowRight
                size={18}
                className="text-[#38BDF8]"
              />
            </Link>
          </div>

          {/* Learning Highlights */}
          <div className="mt-6 md:mt-10 grid grid-cols-2 gap-x-4 gap-y-4 border-t border-white/10 pt-6 sm:flex sm:flex-wrap sm:gap-x-6 sm:gap-y-4">
            {learningHighlights.map((item, index) => (
              <div
                key={item}
                className={`flex items-center gap-2 font-light text-[12px] min-[400px]:text-[13px] md:text-[13.5px] text-slate-300 ${
                  index === 3 ? "sm:hidden" : ""
                }`}
              >
                <span
                  className={`h-2 w-2 shrink-0 rounded-full ${
                    index === 0
                      ? "bg-[#38BDF8]"
                      : index === 1
                        ? "bg-[#F59E0B]"
                        : index === 2
                          ? "bg-emerald-400"
                          : "bg-violet-400"
                  }`}
                />

                {item}
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT HERO IMAGE */}
        <div className="relative mx-auto w-full max-w-[600px]">

          {/* Image Background Glow */}
          <div className="pointer-events-none absolute inset-0 rounded-full bg-[#38BDF8]/10 blur-[100px]" />

          <Image
            src="/images/hero-technology1.png"
            alt="Student exploring artificial intelligence and emerging technologies"
            width={1536}
            height={1024}
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="relative z-10 h-auto w-full object-contain"
          />
        </div>

      </div>

      {/* Bottom Accent */}
      <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#38BDF8]/40 to-transparent" />
    </section>
  );
}
