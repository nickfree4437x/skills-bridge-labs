
"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  MessageSquarePlus,
  Target,
  CheckCircle2,
  ChevronDown,
} from "lucide-react";

import {
  technologyDomains,
  type DomainAccent,
} from "@/data/technologyDomains";

// ─── Accent Styles ─────────────────────────────────────────

const accentStyles: Record<
  DomainAccent,
  {
    icon: string;
    iconBg: string;
    activeBg: string;
    activeBorder: string;
    tag: string;
    text: string;
    glow: string;
  }
> = {
  sky: {
    icon: "text-sky-400",
    iconBg: "bg-sky-400/10",
    activeBg: "bg-sky-400/[0.08]",
    activeBorder: "border-sky-400/30",
    tag: "border-sky-400/15 bg-sky-400/[0.06] text-sky-300",
    text: "text-sky-400",
    glow: "bg-sky-400/[0.04]",
  },
  amber: {
    icon: "text-amber-400",
    iconBg: "bg-amber-400/10",
    activeBg: "bg-amber-400/[0.08]",
    activeBorder: "border-amber-400/30",
    tag: "border-amber-400/15 bg-amber-400/[0.06] text-amber-300",
    text: "text-amber-400",
    glow: "bg-amber-400/[0.04]",
  },
  emerald: {
    icon: "text-emerald-400",
    iconBg: "bg-emerald-400/10",
    activeBg: "bg-emerald-400/[0.08]",
    activeBorder: "border-emerald-400/30",
    tag: "border-emerald-400/15 bg-emerald-400/[0.06] text-emerald-300",
    text: "text-emerald-400",
    glow: "bg-emerald-400/[0.04]",
  },
  violet: {
    icon: "text-violet-400",
    iconBg: "bg-violet-400/10",
    activeBg: "bg-violet-400/[0.08]",
    activeBorder: "border-violet-400/30",
    tag: "border-violet-400/15 bg-violet-400/[0.06] text-violet-300",
    text: "text-violet-400",
    glow: "bg-violet-400/[0.04]",
  },
  blue: {
    icon: "text-blue-400",
    iconBg: "bg-blue-400/10",
    activeBg: "bg-blue-400/[0.08]",
    activeBorder: "border-blue-400/30",
    tag: "border-blue-400/15 bg-blue-400/[0.06] text-blue-300",
    text: "text-blue-400",
    glow: "bg-blue-400/[0.04]",
  },
  orange: {
    icon: "text-orange-400",
    iconBg: "bg-orange-400/10",
    activeBg: "bg-orange-400/[0.08]",
    activeBorder: "border-orange-400/30",
    tag: "border-orange-400/15 bg-orange-400/[0.06] text-orange-300",
    text: "text-orange-400",
    glow: "bg-orange-400/[0.04]",
  },
};

// ─── Main Section ──────────────────────────────────────────

export default function TechnologyDomains() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const activeDomain = technologyDomains[activeIndex];
  const activeStyle = accentStyles[activeDomain.accent];
  const ActiveIcon = activeDomain.icon;

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <section
      id="technology-domains"
      aria-labelledby="technology-domains-heading"
      className="relative isolate overflow-hidden bg-[#101B2D] py-12 text-white md:py-14"
    >
      {/* Background glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 -z-10 h-80 w-80 rounded-full bg-sky-500/[0.06] blur-[120px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-80 w-80 rounded-full bg-amber-400/[0.05] blur-[120px]"
      />

      <div className="relative mx-auto w-full max-w-[1288px] px-5 sm:px-8 lg:px-10">
        {/* Section heading */}
        <div className="mb-4 w-full max-w-3xl md:mb-6">
          <h2
            id="technology-domains-heading"
            className="mb-2 text-left text-[22px] font-semibold leading-snug tracking-wide text-white sm:text-[26px] md:text-[32px]"
          >
            Explore Emerging Technologies
          </h2>

          <p className="w-full max-w-[650px] text-left text-[12px] font-light leading-relaxed tracking-wide text-slate-300 md:text-[13px]">
            Discover emerging technologies, explore their practical applications
            and understand how innovation is creating new opportunities for the
            future.
          </p>
        </div>

        {/* Tabbed Split Layout */}
        <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#17263B]/60 backdrop-blur-sm">
          <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr]">
            {/* LEFT: Mobile Dropdown + Desktop Tabs */}
            <div className="border-b border-white/[0.08] p-4 sm:p-5 lg:border-b-0 lg:border-r">
              {/* Mobile Dropdown */}
              <div className="relative block lg:hidden" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  aria-expanded={isDropdownOpen}
                  className="flex w-full items-center justify-between rounded-xl border border-white/[0.15] bg-[#1A2B43] px-4 py-3.5 text-left text-[13px] font-medium text-white shadow-sm"
                >
                  <span className="truncate pr-4">
                    {activeDomain.number} - {activeDomain.title}
                  </span>

                  <ChevronDown
                    size={18}
                    className={`shrink-0 text-slate-400 transition-transform duration-200 ${
                      isDropdownOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isDropdownOpen && (
                  <div className="absolute left-0 top-full z-50 mt-2 w-full overflow-hidden rounded-xl border border-white/[0.1] bg-[#1A2B43] shadow-xl">
                    <div className="max-h-[260px] overflow-y-auto">
                      {technologyDomains.map((domain, index) => {
                        const isActive = index === activeIndex;

                        return (
                          <button
                            key={domain.number}
                            type="button"
                            onClick={() => {
                              setActiveIndex(index);
                              setIsDropdownOpen(false);
                            }}
                            className={`flex w-full items-center px-4 py-3 text-left text-[12px] transition-colors ${
                              isActive
                                ? "bg-[#233652] text-white"
                                : "text-slate-300 hover:bg-white/[0.04] hover:text-white"
                            }`}
                          >
                            {domain.number} - {domain.title}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Desktop Tabs */}
              <div className="hidden lg:block">
                <p className="mb-3 text-[11px] uppercase tracking-[0.14em] text-slate-300">
                  Domains
                </p>

                <div className="flex flex-col gap-1.5">
                  {technologyDomains.map((domain, index) => {
                    const Icon = domain.icon;
                    const style = accentStyles[domain.accent];
                    const isActive = index === activeIndex;

                    return (
                      <button
                        key={domain.number}
                        type="button"
                        onClick={() => setActiveIndex(index)}
                        aria-pressed={isActive}
                        className={`group flex w-full items-center gap-3 rounded-lg border px-3 py-2.5 text-left transition-all duration-200 ${
                          isActive
                            ? `${style.activeBg} ${style.activeBorder}`
                            : "border-transparent hover:bg-white/[0.03]"
                        }`}
                      >
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors ${
                            isActive ? style.iconBg : "bg-white/[0.04]"
                          }`}
                        >
                          <Icon
                            size={18}
                            strokeWidth={1.8}
                            className={isActive ? style.icon : "text-slate-400"}
                            aria-hidden="true"
                          />
                        </span>

                        <span className="min-w-0">
                          <span
                            className={`block truncate text-[12px] font-semibold transition-colors md:text-[13px] ${
                              isActive
                                ? "text-white"
                                : "text-slate-300 group-hover:text-white"
                            }`}
                          >
                            {domain.title}
                          </span>

                          <span
                            className={`mt-0.5 hidden text-[10px] font-medium uppercase tracking-wider lg:block ${
                              isActive ? style.text : "text-slate-500"
                            }`}
                          >
                            {domain.number}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* RIGHT: Active Domain Detail */}
            <div className="relative min-h-[360px] p-5 sm:p-7 lg:min-h-[420px] lg:p-9">
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute right-0 top-0 h-64 w-64 rounded-full blur-[100px] ${activeStyle.glow}`}
              />

              <div className="relative flex h-full flex-col">
                {/* Header */}
                <div className="flex items-start gap-4">
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl md:h-12 md:w-12 ${activeStyle.iconBg}`}
                  >
                    <ActiveIcon
                      size={20}
                      strokeWidth={1.8}
                      className={`md:h-6 md:w-6 ${activeStyle.icon}`}
                      aria-hidden="true"
                    />
                  </span>

                  <div className="min-w-0 flex-1">
                    <span
                      className={`text-[10px] uppercase tracking-[0.16em] ${activeStyle.text}`}
                    >
                      Domain {activeDomain.number}
                    </span>

                    <h3 className="mt-1 text-[18px] font-semibold text-white sm:text-[20px] md:text-[24px]">
                      {activeDomain.title}
                    </h3>
                  </div>
                </div>

                {/* Description */}
                <p className="mt-4 text-[12px] font-light leading-relaxed text-slate-300 md:text-[13px]">
                  {activeDomain.description}
                </p>

                {/* Highlights & Outcomes */}
                <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <h4 className="mb-3 flex items-center gap-2 text-[13px] font-semibold text-white md:text-[14px]">
                      <Target size={16} className={activeStyle.text} />
                      Key Highlights
                    </h4>

                    <ul className="space-y-2">
                      {activeDomain.highlights.map((item, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-[12px] text-slate-400 md:text-[13px]"
                        >
                          <span
                            className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${activeStyle.iconBg} ${activeStyle.text}`}
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="mb-3 flex items-center gap-2 text-[13px] font-semibold text-white md:text-[14px]">
                      <CheckCircle2 size={16} className={activeStyle.text} />
                      Learning Outcomes
                    </h4>

                    <ul className="space-y-2">
                      {activeDomain.outcomes.map((item, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-[12px] text-slate-400 md:text-[13px]"
                        >
                          <CheckCircle2
                            size={14}
                            className={`mt-0.5 shrink-0 ${activeStyle.text}`}
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Topics & CTA */}
                <div className="mt-auto pt-6">
                  <div className="mb-6 flex flex-wrap gap-2">
                    {activeDomain.topics.map((topic) => (
                      <span
                        key={topic}
                        className={`rounded-md border px-2.5 py-1.5 text-[10px] leading-tight md:text-[11px] ${activeStyle.tag}`}
                      >
                        {topic}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={`/technology-domains/${activeDomain.slug}`}
                    className={`group inline-flex items-center justify-between gap-2 rounded-full border px-5 py-2.5 text-[12px] whitespace-nowrap text-white transition-all duration-300 hover:gap-3 md:px-6 md:py-3 md:text-[13px] ${activeStyle.activeBorder} ${activeStyle.activeBg}`}
                  >
                    Explore Domain
                    <ArrowUpRight
                      size={16}
                      className={`transition-transform ${activeStyle.text}`}
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Info Banner */}
        <div className="mt-6 flex flex-col gap-5 rounded-xl border border-white/[0.08] bg-[#17263B]/70 p-4 sm:mt-8 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:p-5 md:mt-10 md:px-7 md:py-6">
          <div className="flex min-w-0 items-start gap-3 sm:gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-400/15 bg-amber-400/[0.07] sm:h-11 sm:w-11">
              <MessageSquarePlus
                size={19}
                className="text-amber-400"
                aria-hidden="true"
              />
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="text-[13px] font-semibold leading-snug text-white sm:text-[15px]">
                Is There a Technology We Missed?
              </h3>

              <p className="mt-1 max-w-3xl text-[12.5px] font-light leading-relaxed tracking-wide text-slate-400 sm:text-[13px]">
                Interested in a technology that isn&apos;t listed here?
                Let us know what you&apos;d like to explore. We&apos;d love
                to hear your suggestions.
              </p>
            </div>
          </div>

          {/* CTA: Scroll to Contact Us section on homepage */}
          <div className="shrink-0 border-t border-white/[0.07] pt-3 sm:border-0 sm:pt-0">
            <Link
              href="/#contact-us"
              className="group inline-flex min-h-11 items-center gap-2 text-[12px] text-sky-400 transition-colors duration-300 hover:text-sky-300 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-4 focus-visible:ring-offset-[#101B2D] sm:text-[13px]"
            >
              Suggest a Technology

              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#38BDF8]/40 to-transparent" />
    </section>
  );
}
