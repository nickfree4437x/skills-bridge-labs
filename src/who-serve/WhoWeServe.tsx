"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  GraduationCap,
  School,
  Building2,
  Users,
  BriefcaseBusiness,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

const audiences = [
  {
    number: "01",
    title: "Schools",
    subtitle: "BUILDING EARLY TECHNOLOGY AWARENESS",
    description:
      "Introduce students to modern technologies through age-appropriate awareness sessions and meaningful practical exposure.",
    needs: [
      "Technology Awareness",
      "Digital Exposure",
      "Introductory Learning",
    ],
    action: "Request a School Workshop",
    icon: School,
    accent: "sky",
    href: "/contact-us",
  },
  {
    number: "02",
    title: "Colleges & Universities",
    subtitle: "CONNECTING EDUCATION WITH INDUSTRY",
    description:
      "Help students explore modern technology, gain practical exposure and understand emerging career opportunities.",
    needs: [
      "Technology Workshops",
      "Practical Sessions",
      "Career Exposure",
    ],
    action: "Discuss an Institutional Program",
    icon: GraduationCap,
    accent: "amber",
    href: "/contact-us",
  },
  {
    number: "03",
    title: "Training Institutes",
    subtitle: "COMPLEMENTING EXISTING LEARNING",
    description:
      "Explore collaborative learning opportunities and specialist technology sessions that complement existing courses.",
    needs: [
      "Specialist Workshops",
      "Technology Modules",
      "Training Collaboration",
    ],
    action: "Explore Collaboration",
    icon: Building2,
    accent: "violet",
    href: "/contact-us",
  },
  {
    number: "04",
    title: "Students & Learners",
    subtitle: "EXPLORING TECHNOLOGY POSSIBILITIES",
    description:
      "Discover relevant technology topics, understand learning opportunities and explore practical ways to build knowledge.",
    needs: [
      "Technology Exploration",
      "Learning Opportunities",
      "Practical Knowledge",
    ],
    action: "Explore Programs",
    icon: Users,
    accent: "emerald",
    href: "/our-programs",
  },
  {
    number: "05",
    title: "Organisations & Professionals",
    subtitle: "UNDERSTANDING TECHNOLOGY AT WORK",
    description:
      "Explore technology awareness and practical learning sessions relevant to professional environments and evolving workplaces.",
    needs: [
      "Technology Awareness",
      "Practical Learning",
      "Customised Sessions",
    ],
    action: "Request a Customised Session",
    icon: BriefcaseBusiness,
    accent: "orange",
    href: "/contact-us",
  },
];

const accentStyles = {
  sky: {
    icon: "text-sky-400",
    iconBg: "border-sky-400/20 bg-sky-400/10",
    line: "bg-sky-400",
    activeBg: "bg-sky-400/[0.05]",
    activeBorder: "border-sky-400/30",
    tag: "border-sky-400/20 bg-sky-400/10 text-sky-300",
  },
  amber: {
    icon: "text-amber-400",
    iconBg: "border-amber-400/20 bg-amber-400/10",
    line: "bg-amber-400",
    activeBg: "bg-amber-400/[0.05]",
    activeBorder: "border-amber-400/30",
    tag: "border-amber-400/20 bg-amber-400/10 text-amber-300",
  },
  violet: {
    icon: "text-violet-400",
    iconBg: "border-violet-400/20 bg-violet-400/10",
    line: "bg-violet-400",
    activeBg: "bg-violet-400/[0.05]",
    activeBorder: "border-violet-400/30",
    tag: "border-violet-400/20 bg-violet-400/10 text-violet-300",
  },
  emerald: {
    icon: "text-emerald-400",
    iconBg: "border-emerald-400/20 bg-emerald-400/10",
    line: "bg-emerald-400",
    activeBg: "bg-emerald-400/[0.05]",
    activeBorder: "border-emerald-400/30",
    tag: "border-emerald-400/20 bg-emerald-400/10 text-emerald-300",
  },
  orange: {
    icon: "text-orange-400",
    iconBg: "border-orange-400/20 bg-orange-400/10",
    line: "bg-orange-400",
    activeBg: "bg-orange-400/[0.05]",
    activeBorder: "border-orange-400/30",
    tag: "border-orange-400/20 bg-orange-400/10 text-orange-300",
  },
};

export default function WhoWeServe() {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeAudience = audiences[activeIndex];
  const ActiveIcon = activeAudience.icon;
  const activeStyle = accentStyles[activeAudience.accent as keyof typeof accentStyles];

  return (
    <section
      id="who-we-serve"
      className="relative isolate overflow-hidden bg-[#0D1728] py-12 text-white sm:py-14"
    >
      {/* Background Effects */}
      <div className="pointer-events-none absolute -left-40 top-20 -z-10 h-96 w-96 rounded-full bg-sky-500/[0.04] blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-96 w-96 rounded-full bg-amber-400/[0.03] blur-[120px]" />

      <div className="relative mx-auto max-w-[1288px] px-5 sm:px-8 lg:px-10">

        {/* Section Heading */}
        <div className="mb-4 w-full max-w-3xl md:mb-6">
          <h2 className="mb-2 text-left text-[22px] font-semibold leading-snug tracking-wide text-white sm:text-[26px] md:text-[32px]">
            Who We Empower Through Technology
          </h2>

          <p className="w-full max-w-[650px] text-left text-[12px] font-light leading-relaxed tracking-wide text-slate-300 md:text-[13px]">
            We help institutions, learners and professionals explore technology through practical and engaging learning experiences.
          </p>
        </div>

        {/* ─── INTERACTIVE SPLIT LAYOUT ─── */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-6 lg:gap-6">
          
          {/* Left Side: Audience List */}
          <div className="flex flex-col gap-2">
            {audiences.map((aud, index) => {
              const Icon = aud.icon;
              const isActive = index === activeIndex;
              const style = accentStyles[aud.accent as keyof typeof accentStyles];

              return (
                <button
                  key={aud.number}
                  onClick={() => setActiveIndex(index)}
                  className={`group relative flex items-center gap-4 rounded-xl border p-4 text-left transition-all duration-300 ${
                    isActive
                      ? `${style.activeBg} ${style.activeBorder}`
                      : "border-white/[0.05] bg-[#121E30] hover:border-white/[0.1] hover:bg-[#152438]"
                  }`}
                >
                  <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 ${isActive ? style.iconBg : "bg-white/[0.03]"} ${isActive ? style.icon : "text-slate-400"}`}>
                    <Icon size={22} strokeWidth={isActive ? 2 : 1.5} />
                  </div>

                  <div className="flex-1">
                    <h3 className={`text-[14px] md:text-[15px] font-semibold transition-colors ${isActive ? "text-white" : "text-slate-300"}`}>
                      {aud.title}
                    </h3>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Side: Active Audience Detail Panel */}
          <div className="relative overflow-hidden rounded-xl border border-white/[0.08] bg-[#121E30] p-8 sm:p-10 shadow-sm flex flex-col justify-center">
            {/* Giant Watermark Icon */}
            <div key={`icon-${activeIndex}`} className={`absolute -right-10 -bottom-10 pointer-events-none animate-in fade-in zoom-in duration-700 opacity-[0.03] ${activeStyle.icon}`}>
              <ActiveIcon size={300} strokeWidth={1} />
            </div>

            <div key={`content-${activeIndex}`} className="relative z-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
            

              <p className={`text-[9px] md:text-[10px] uppercase tracking-[0.14em] mb-2 ${activeStyle.icon}`}>
                {activeAudience.subtitle}
              </p>

              <h3 className="text-[18px] font-semibold text-white sm:text-[20px] md:text-[24px] mb-2">
                {activeAudience.title}
              </h3>

              <p className="text-[12px] md:text-[13px] font-light leading-relaxed text-slate-300 mb-8 max-w-lg">
                {activeAudience.description}
              </p>

              {/* Needs List */}
              <div className="mb-10">
                <p className="text-[10px] uppercase tracking-[0.15em] text-slate-400 mb-4">Key Focus Areas</p>
                <ul className="flex flex-col gap-3">
                  {activeAudience.needs.map((need, i) => (
                    <li key={i} className="flex items-center gap-3 text-[12px] md:text-[13px] text-slate-300">
                      <CheckCircle2 size={18} className={activeStyle.icon} />
                      {need}
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA Link */}
              <Link 
                href={activeAudience.href}
                className={`inline-flex items-center gap-2 rounded-full border px-6 py-3 text-[12px] md:text-[13px] transition-all duration-300 hover:gap-3 ${activeStyle.activeBorder} ${activeStyle.activeBg} text-white`}
              >
                {activeAudience.action}
                <ArrowUpRight size={16} className={activeStyle.icon} />
              </Link>
            </div>
          </div>

        </div>

        {/* Institutional Partnership Banner */}
        <div className="relative mt-8 md:mt-12 overflow-hidden rounded-xl border border-white/[0.08] bg-gradient-to-r from-[#121E30] to-[#152438] p-8 sm:p-12">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-sky-400/[0.08] blur-3xl" />

          <div className="relative flex flex-col items-center justify-between gap-5 md:flex-row md:items-center">
            <div className="max-w-2xl text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2 text-amber-400 mb-2">
                <Building2 size={14} />
                <span className="text-[10px] uppercase tracking-[0.14em]">
                  Let's Work Together
                </span>
              </div>

              <h3 className="text-[14px] sm:text-[18px] font-semibold text-white">
                Have a Learning Goal for Your Institution?
              </h3>
            </div>

            <Link
              href="/partner-with-us"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 py-2.5 text-[12px] text-[#101B2D] hover:bg-amber-300 sm:px-8 sm:text-[13.5px]"
            >
              Partner With Us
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