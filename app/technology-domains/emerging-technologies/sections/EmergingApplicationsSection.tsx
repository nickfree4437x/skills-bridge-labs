
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "./SectionHeading";

type Props = {
  data: {
    title: string;
    description: string;
    items: {
      title: string;
      description: string;
      icon?: React.ElementType;
    }[];
  };
};

export default function EmergingApplicationsSection({ data }: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-[#0D1728] py-8 text-white sm:py-10">
      {/* Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 -z-10 h-[400px] w-[500px] rounded-full bg-sky-500/[0.04] blur-[120px]"
      />

      <div className="relative mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="mb-6 md:mb-8">
          <SectionHeading
            title={data.title}
            description={data.description}
          />
        </div>

        {/* Applications Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {data.items.map(({ title, description, icon: Icon }) => (
            <article
              key={title}
              className="group flex h-full gap-4 rounded-xl border border-white/[0.07] bg-[#121E30] p-5 transition-all duration-300 sm:p-6"
            >
              {/* Icon Container */}
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sky-400/15 bg-sky-400/[0.07] text-sky-400 transition-all">
                {Icon ? (
                  <Icon size={21} strokeWidth={1.7} aria-hidden="true" />
                ) : (
                  <ArrowUpRight
                    size={21}
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />
                )}
              </div>

              {/* Application Content */}
              <div className="min-w-0 flex-1">
                <h3 className="text-[14px] font-semibold leading-snug text-white transition-colors duration-300 sm:text-[15px]">
                  {title}
                </h3>

                <p className="mt-2 text-[12px] font-light leading-relaxed text-slate-400 sm:text-[13px]">
                  {description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
