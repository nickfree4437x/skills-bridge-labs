
import SectionHeading from "./SectionHeading";

type Props = {
  data: {
    title: string;
    description: string;
    steps: {
      number: string;
      title: string;
      description: string;
    }[];
  };
};

export default function DSProcessSection({ data }: Props) {
  return (
    <section className="bg-[#101B2D] py-12 text-white sm:py-16">
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10">

        {/* Section Heading */}
        <div className="mb-8 md:mb-10">
          <SectionHeading
            title={data.title}
            description={data.description}
          />
        </div>

        {/* Data Science Process Steps */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {data.steps.map((step) => (
            <article
              key={step.number}
              className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-[#1B2D43] p-5 transition-colors sm:p-6"
            >
              {/* Step Number */}
              <div className="flex items-center justify-between">
                <span className="text-2xl font-semibold tabular-nums text-sky-300/50">
                  {step.number}
                </span>
              </div>

              {/* Step Title */}
              <h3 className="mt-3 text-[14px] font-semibold leading-snug text-white sm:mt-5 sm:text-[16px]">
                {step.title}
              </h3>

              {/* Step Description */}
              <p className="mt-2 text-[12px] leading-relaxed text-slate-400 md:text-[13px]">
                {step.description}
              </p>

              {/* Bottom Accent Line */}
              <div className="mt-auto pt-6">
                <div className="h-px w-10 bg-sky-400/40 transition-all duration-300 group-hover:w-full group-hover:bg-sky-400/60" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
