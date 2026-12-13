import {
  ArrowUpRight,
  Wrench,
} from "lucide-react";
import Image from "next/image";

import { softwareWebDomain } from "../data/softwareWebDomain";
import SectionHeading from "./SectionHeading";

export default function SWToolsSection() {
  return (
    <section className="relative overflow-hidden bg-[#0D1728] py-8 text-white sm:py-10">

      {/* Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[500px] w-full max-w-[800px] -translate-x-1/2 rounded-full bg-sky-500/[0.04] blur-[120px]"
      />

      {/* Faint Dotted Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "radial-gradient(circle, #ffffff 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10">

        {/* Header Section */}
        <div className="mb-8 md:mb-10">
          <SectionHeading
            title="Explore the Tools Behind Modern Development."
            description="Discover commonly used tools that help developers design, write code, collaborate and test digital applications."
          />
        </div>

        {/* Developer Tools Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {softwareWebDomain.tools.map((tool) => (
            <article
              key={tool.name}
              className="group relative flex flex-col overflow-hidden rounded-lg border border-white/[0.06] bg-[#121E30] shadow-sm shadow-black/20 transition-all"
            >

              {/* Tool Image */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#142238]">
                <Image
                  src={tool.image}
                  alt={`${tool.name} illustrative workspace`}
                  width={800}
                  height={600}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#121E30] via-[#121E30]/20 to-transparent" />
              </div>

              {/* Tool Content */}
              <div className="flex flex-1 flex-col p-5">

                {/* Tool Category */}
                <span className="mb-3 inline-flex w-fit items-center rounded-md border border-sky-400/20 bg-sky-400/10 px-2 py-1 text-[9px] uppercase tracking-[0.14em] text-sky-400">
                  {tool.role}
                </span>

                {/* Tool Name */}
                <h3 className="text-[14px] font-semibold leading-snug text-white md:text-[16px]">
                  {tool.name}
                </h3>

                {/* Description */}
                <p className="mt-2 flex-1 text-[12px] leading-relaxed text-slate-400 md:text-[12.5px]">
                  {tool.description}
                </p>

                {/* External Tool Link */}
                <a
                  href={tool.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${tool.name} official website`}
                  className="mt-4 inline-flex w-fit items-center gap-1.5 pt-2 text-[11px] text-sky-400 hover:underline transition-colors hover:text-sky-400"
                >
                  <span>Visit Tool</span>
                  <ArrowUpRight
                    size={12}
                    aria-hidden="true"
                    className="transition-transform"
                  />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Information Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-xl border border-white/[0.06] bg-white/[0.02] px-5 py-4 sm:flex-row">

          <div className="flex items-center gap-3">
            <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-sky-400/10 text-sky-400">
              <Wrench size={10} strokeWidth={2} aria-hidden="true" />
            </div>

            <p className="text-[12px] text-white md:text-[13px]">
              {softwareWebDomain.tools.length} Development Tools to Explore
            </p>
          </div>

          <div className="hidden h-4 w-px bg-white/10 sm:block" />

          <p className="text-center text-[11px] text-slate-400 sm:text-right">
            Tools shown are examples for learning and demonstration.
          </p>
        </div>
      </div>
    </section>
  );
}