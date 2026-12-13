
type Props = {
  data: {
    title: string;
    description: string;
    items: {
      title: string;
      description: string;
    }[];
  };
};

export default function CyberOutcomesSection({ data }: Props) {
  return (
    <section className="relative overflow-hidden bg-[#0D1728] py-6 text-white sm:py-14">

      {/* Soft Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[500px] w-full max-w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-500/[0.02] blur-[120px]"
      />

      <div className="relative mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10">

        {/* Section Header */}
        <div className="mb-6 flex w-full flex-col items-start text-left md:mb-8">
          <h2 className="mb-2 text-left text-[22px] font-semibold leading-snug tracking-wide text-white sm:text-[26px] md:text-[32px]">
            {data.title}
          </h2>

          <p className="w-full max-w-[650px] text-left text-[12px] font-light leading-relaxed tracking-wide text-slate-300 md:text-[13.5px]">
            {data.description}
          </p>
        </div>

        {/* Outcomes Grid */}
        <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
          {data.items.map((item, index) => (
            <article
              key={`${item.title}-${index}`}
              className="group relative flex h-full items-start gap-4 rounded-xl border border-white/[0.05] bg-[#121E30] p-5 transition-all duration-300 hover:bg-[#152438] sm:p-6"
            >

              {/* Number Badge */}
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/[0.03] text-[12px] text-slate-500 transition-colors duration-300 group-hover:bg-sky-400/10 group-hover:text-sky-400">
                {String(index + 1).padStart(2, "0")}
              </div>

              {/* Outcome Content */}
              <div className="flex min-w-0 flex-col pt-2 pr-4">
                <p className="text-[12px] leading-relaxed text-slate-300 transition-colors duration-300 group-hover:text-white sm:text-[13.5px]">
                  {item.description}
                </p>
              </div>

            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
