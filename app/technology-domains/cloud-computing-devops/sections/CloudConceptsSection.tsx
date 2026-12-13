
import SectionHeading from "./SectionHeading";
import type { CloudCard } from "../data/cloudDevOpsDomain";

type Props = {
  data: {
    title: string;
    description: string;
    items: CloudCard[];
  };
};

export default function CloudConceptsSection({ data }: Props) {
  return (
    <section className="relative overflow-hidden bg-[#0D1728] py-8 text-white sm:py-12">
      <div className="relative mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10">

        {/* Section Heading */}
        <div className="mb-8 md:mb-10">
          <SectionHeading
            title={data.title}
            description={data.description}
          />
        </div>

        {/* Cloud Concepts List */}
        <div className="flex flex-col border-t border-white/[0.08]">
          {data.items.map(
            ({ title, description, icon: Icon, topics }) => (
              <div
                key={title}
                className="group relative flex cursor-default flex-col justify-between gap-4 border-b border-white/[0.08] px-2 py-8 transition-colors hover:bg-white/[0.02] sm:px-4 md:flex-row md:items-start md:gap-8"
              >
                {/* Hover Left Accent */}
                <div
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 top-0 w-0.5 bg-sky-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />

                {/* Left Side */}
                <div className="flex shrink-0 items-center gap-4 pt-1 md:w-[35%]">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/[0.04] text-slate-400 transition-colors duration-300 group-hover:bg-sky-400/10 group-hover:text-sky-400">
                    <Icon
                      size={20}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </span>

                  <h3 className="text-[15px] font-semibold text-slate-200 transition-colors duration-300 group-hover:text-white md:text-[17px]">
                    {title}
                  </h3>
                </div>

                {/* Right Side */}
                <div className="flex flex-col gap-3 pl-16 md:w-[65%] md:pl-0">
                  <p className="text-[12px] leading-relaxed text-slate-400 transition-colors duration-300 group-hover:text-slate-300 md:text-[13.5px]">
                    {description}
                  </p>

                  {/* Topics */}
                  {topics && topics.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {topics.map((topic) => (
                        <span
                          key={topic}
                          className="rounded-md border border-white/[0.05] bg-white/[0.02] px-2.5 py-1 text-[10px] text-slate-400 transition-colors group-hover:border-sky-400/20 group-hover:text-sky-200"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}
