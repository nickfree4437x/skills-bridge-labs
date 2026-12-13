import Image from "next/image";
import SectionHeading from "./SectionHeading";

type Props = {
  data: {
    title: string;
    description: string;
    items: {
      title: string;
      description: string;
    }[];
    image?: string;
  };
};

export default function EmergingOutcomesSection({ data }: Props) {
  return (
    <section className="bg-[#101B2D] py-8 text-white sm:py-14">
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Section Heading */}
        <div className="mb-8 md:mb-10">
          <SectionHeading
            title={data.title}
            description={data.description}
          />
        </div>

        {/* Outcomes Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {data.items.map((item, i) => (
            <article
              key={item.title}
              className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-[#1B2D43] p-5 sm:p-6"
            >
              <div className="flex items-center justify-between">
                <span className="text-2xl font-semibold tabular-nums text-sky-300/50">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>

              <h3 className="mt-3 text-[14px] font-semibold leading-snug text-white sm:mt-5 sm:text-[16px]">
                {item.title}
              </h3>

              <p className="mt-2 text-[12px] leading-relaxed text-slate-400 md:text-[13px]">
                {item.description}
              </p>

              <div className="mt-auto pt-6">
                <div className="h-px w-10 bg-sky-400/40 transition-all duration-300 group-hover:w-full group-hover:bg-sky-400/60" />
              </div>
            </article>
          ))}
        </div>

        {/* Collaboration Image */}
        {data.image && (
          <div className="group relative mt-6 overflow-hidden rounded-xl border border-white/[0.08] sm:mt-8">
            <Image
                src={data.image}
                alt="Students collaborating and exploring emerging technology learning outcomes"
                width={1200}
                height={800}
                loading="lazy"
                className="h-48 w-full object-cover transition-transform duration-700 group-hover:scale-[1.02] sm:h-64 md:h-72"
              />

            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#101B2D]/65 via-transparent to-transparent"
            />
          </div>
        )}
      </div>
    </section>
  );
}
