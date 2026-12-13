import Image from "next/image";
import type { ElementType } from "react";

type Props = {
  data: {
    title: string;
    description: string;
    image: string;
    highlights: {
      title: string;
      description: string;
      icon: ElementType;
    }[];
  };
};

export default function CyberWorkshopSection({ data }: Props) {
  return (
    <section
      id="cyber-workshop"
      className="relative isolate overflow-hidden scroll-mt-24 bg-[#0D1728] py-16 text-white sm:py-20"
    >
      {/* Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/4 -z-10 h-[500px] w-[500px] rounded-full bg-amber-500/[0.04] blur-[120px]"
      />

      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">

          {/* LEFT SIDE: Image */}
          <div className="relative">
            <div className="group relative overflow-hidden rounded-lg border border-white/[0.08] bg-[#121E30] shadow-sm shadow-black/40">
              <Image
                src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=85"
                alt="Cybersecurity monitoring and digital network protection"
                width={1200}
                height={900}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-105"
              /> 

              {/* Image Overlay */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1728]/80 via-transparent to-transparent" />
            </div>
          </div>

          {/* RIGHT SIDE: Text & Feature Grid */}
          <div className="pt-8 lg:pt-0">

            <h2 className="mb-2 text-[22px] font-semibold leading-snug tracking-wide text-white sm:text-[26px] md:text-[32px]">
              {data.title}
            </h2>

            <p className="max-w-[650px] text-[12px] font-light leading-relaxed tracking-wide text-slate-300 md:text-[13.5px]">
              {data.description}
            </p>

            {/* 2x2 Feature Grid */}
            <div className="mt-6 grid gap-6 sm:mt-8 sm:grid-cols-2">
              {data.highlights.map(({ title, description, icon: Icon }, index) => (
                <div
                  key={`${title}-${index}`}
                  className="group flex flex-col gap-3"
                >
                  {/* Icon Container */}
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/20 bg-sky-400/10 text-sky-400 transition-all">
                    <Icon
                      size={20}
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </div>

                  {/* Feature Content */}
                  <div>
                    <h3 className="text-[13px] font-semibold text-white transition-colors md:text-[14px]">
                      {title}
                    </h3>

                    <p className="mt-1 text-[12px] leading-relaxed text-slate-400 md:text-[13.5px]">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
