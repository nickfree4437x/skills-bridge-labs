
import {
  ExternalLink,
  Wrench,
} from "lucide-react";

import SectionHeading from "./SectionHeading";

type Props = {
  data: {
    title: string;
    description: string;
    items: {
      name: string;
      role: string;
      detail: string;
      image: string;
      link: string;
    }[];
  };
};

export default function DSToolsSection({ data }: Props) {
  return (
    <section className="relative overflow-hidden bg-[#0D1728] py-4 text-white sm:py-2">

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
            title={data.title}
            description={data.description}
          />
        </div>

        {/* Data Science Tools Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {data.items.map((tool) => (
            <article
              key={tool.name}
              className="group relative flex flex-col overflow-hidden rounded-lg border border-white/[0.06] bg-[#121E30] shadow-sm shadow-black/20 transition-all"
            >

              {/* Tool Image */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#142238]">
                <img
                  src={tool.image}
                  alt={`${tool.name} illustrative workspace`}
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
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-[14px] font-semibold leading-snug text-white transition-colors md:text-[16px]">
                    {tool.name}
                  </h3>
                </div>

                {/* Description */}
                <p className="mt-2 flex-1 text-[12px] leading-relaxed text-slate-400 md:text-[12.5px]">
                  {tool.detail}
                </p>

                {/* External Tool Link */}
                <a
                  href={tool.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${tool.name} website`}
                  className="mt-2 inline-flex w-fit items-center gap-1.5 pt-2 text-[11px] text-sky-400 transition-colors hover:text-sky-300 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-4 focus-visible:ring-offset-[#121E30]"
                >
                  <span>Visit Tool</span>
                  <ExternalLink size={12} aria-hidden="true" />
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
              {data.items.length} Data Science Tools to Explore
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
