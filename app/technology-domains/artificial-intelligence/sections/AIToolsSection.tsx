import { ArrowUpRight, BrainCircuit } from "lucide-react";
import { aiTools } from "../data/aiDomain";
import Image from "next/image";

// Category Colors
const categoryAccents = {
  Writing: {
    text: "text-sky-400",
    bg: "bg-sky-400/10",
    border: "border-sky-400/20",
    glow: "hover:shadow-sky-500/10",
  },
  Research: {
    text: "text-emerald-400",
    bg: "bg-emerald-400/10",
    border: "border-emerald-400/20",
    glow: "hover:shadow-emerald-500/10",
  },
  Design: {
    text: "text-amber-400",
    bg: "bg-amber-400/10",
    border: "border-amber-400/20",
    glow: "hover:shadow-amber-500/10",
  },
  Productivity: {
    text: "text-violet-400",
    bg: "bg-violet-400/10",
    border: "border-violet-400/20",
    glow: "hover:shadow-violet-500/10",
  },
};

const fallbackAccent = {
  text: "text-sky-400",
  bg: "bg-sky-400/10",
  border: "border-sky-400/20",
  glow: "hover:shadow-sky-500/10",
};

// 🚨 Fallback Links: Agar data file me link nahi hai, toh yeh use honge
const toolLinks: Record<string, string> = {
  "ChatGPT": "https://chatgpt.com",
  "Google Gemini": "https://gemini.google.com",
  "Microsoft Copilot": "https://copilot.microsoft.com",
  "Canva AI": "https://www.canva.com/ai-image-generator/",
};

export default function AIToolsSection() {
  return (
    <section className="relative overflow-hidden bg-[#0D1728] py-12 text-white sm:py-12">
      {/* Background Effects */}
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[500px] w-full max-w-[800px] -translate-x-1/2 rounded-full bg-sky-500/[0.04] blur-[120px]" />
      
      {/* Faint dotted grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "radial-gradient(circle, #ffffff 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10">
        
        {/* Top Header Section */}
        <div className="mb-6 w-full max-w-3xl md:mb-8">
          <h2 className="mb-2 text-left text-[22px] font-semibold leading-snug tracking-wide text-white sm:text-[26px] md:text-[32px]">
            Discover AI Tools in Action
          </h2>

          <p className="w-full max-w-[650px] text-left text-[12px] font-light leading-relaxed tracking-wide text-slate-300 md:text-[13.5px]">
            Explore how AI tools help us write, research, create, and solve problems.
          </p>
        </div>

        {/* 4-Column Grid Layout for Tools */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {aiTools.map((tool) => {
            const accent = categoryAccents[tool.category as keyof typeof categoryAccents] || fallbackAccent;
            
            // Link resolve karna (Data file se ya Fallback se)
            const linkUrl = (tool as any).link || toolLinks[tool.name] || "#";

            return (
              /* 🚨 Card ko <a> tag banaya aur target="_blank" lagaya */
              <a
                key={tool.name}
                href={linkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`group relative flex flex-col overflow-hidden rounded-lg border border-white/[0.06] bg-[#121E30] shadow-sm shadow-black/20 transition-all ${accent.border}`}
              >

                {/* Image */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#142238]">
                  <Image
                      src={tool.image}
                      alt={`${tool.name} visual`}
                      fill
                      sizes="(max-width: 640px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700"
                    />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121E30] via-[#121E30]/20 to-transparent" />
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col p-5">
                  <span className={`mb-3 inline-flex w-fit items-center rounded-md border ${accent.border} ${accent.bg} px-2 py-1 text-[9px] uppercase tracking-[0.14em] ${accent.text}`}>
                    {tool.category}
                  </span>

                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-[14px] md:text-[16px] font-semibold leading-snug text-white transition-colors">
                      {tool.name}
                    </h3>
                  </div>

                  <p className="mt-2 text-[12px] md:text-[12.5px] leading-relaxed text-slate-400">
                    {tool.description}
                  </p>

                  {/* Visit Tool Text (Hover pe highlight hoga) */}
                  <div className="mt-auto pt-2 flex items-center gap-1 text-[11px] md:text-[12px] transition-colors hover:underline group-hover:text-sky-400">
                    <span className={accent.text}>Visit Tool</span>
                    <ArrowUpRight size={12} className={accent.text} />
                  </div>
                </div>
              </a>
            );
          })}
        </div>

        {/* Bottom Stats/Disclaimer Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-xl border border-white/[0.06] bg-white/[0.02] px-5 py-4 sm:flex-row">
          <div className="flex items-center gap-3">
            <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-sky-400/10 text-sky-400">
              <BrainCircuit size={10} strokeWidth={2} />
            </div>
            <p className="text-[12px] md:text-[13px] text-white">
              {aiTools.length} AI Tools to Explore
            </p>
          </div>
          
          <div className="hidden h-4 w-px bg-white/10 sm:block" />

          <div className="flex items-center gap-2.5">
            <p className="text-[11px] text-slate-400">
              Tools are external platforms. Features and availability may vary.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}