import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "./SectionHeading";

type Props = {
  data: {
    eyebrow: string;
    title: string;
    description: string;
    image: string;
    highlights: {
      title: string;
      description: string;
    }[];
  };
};

export default function CloudWorkshopSection({ data }: Props) {
  return (
    <section
      className="relative overflow-hidden scroll-mt-24 bg-[#0D1728] py-16 text-white sm:py-20"
    >
      {/* Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/4 -z-10 h-[500px] w-[500px] rounded-full bg-sky-500/[0.04] blur-[120px]"
      />

      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">

          {/* Left Side: Workshop Image */}
          <div className="relative">
            <div className="group relative overflow-hidden rounded-lg border border-white/[0.08] bg-[#121E30] shadow-sm shadow-black/40">
              <Image
                  src={data.image}
                  alt="Team collaborating on cloud and software delivery concepts"
                  width={1200}
                  height={900}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-105"
                />

              {/* Image Overlay */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1728]/80 via-transparent to-transparent"
              />
            </div>
          </div>

          {/* Right Side: Content & Highlights */}
          <div className="pt-8 lg:pt-0">
            <SectionHeading
              title={data.title}
              description={data.description}
            />

            {/* Workshop Highlights */}
            <ul className="mt-6 grid gap-6 sm:grid-cols-2 md:mt-8">
              {data.highlights.map(({ title, description }) => (
                <li
                  key={title}
                  className="group flex flex-col gap-3"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/20 bg-sky-400/10 text-sky-400 transition-all">
                    <ArrowUpRight
                      size={20}
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </div>

                  <div>
                    <h3 className="text-[13px] font-semibold text-white md:text-[14px]">
                      {title}
                    </h3>

                    <p className="mt-1 text-[12px] leading-relaxed text-slate-400 md:text-[13.5px]">
                      {description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}
