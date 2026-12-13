
import {
  GraduationCap,
  BookOpen,
  Building2,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

type Props = {
  data: {
    eyebrow: string;
    title: string;
    description: string;
    items: {
      title: string;
      description: string;
    }[];
  };
};

const icons = [GraduationCap, BookOpen, Building2];

export default function CyberAudienceSection({ data }: Props) {
  return (
    <section className="relative overflow-hidden bg-[#132238] py-8 text-white sm:py-10">
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10">

        {/* Section Heading */}
        <div className="mb-8 max-w-3xl md:mb-10">
          <h2 className="mb-2 text-[22px] font-semibold leading-snug tracking-wide text-white sm:text-[26px] md:text-[32px]">
            {data.title}
          </h2>

          <p className="max-w-[650px] text-[12px] font-light leading-relaxed tracking-wide text-slate-300 md:text-[13.5px]">
            {data.description}
          </p>
        </div>

        {/* Audience Cards */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
          {data.items.map((item, index) => {
            const Icon = icons[index % icons.length];

            return (
              <article
                key={`${item.title}-${index}`}
                className="group relative flex flex-col border-t border-white/10 pt-8 transition-colors duration-300 hover:border-sky-400/30"
              >

                {/* Icon */}
                <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-xl border border-white/[0.05] bg-white/[0.02] text-sky-300 transition-all">
                  <Icon size={24} strokeWidth={1.8} />
                </div>

                {/* Content */}
                <div className="relative z-10 mt-5">
                  <h3 className="text-[14px] font-semibold text-white transition-colors md:text-[16px]">
                    {item.title}
                  </h3>

                  <p className="mb-4 mt-2 text-[12px] leading-relaxed text-slate-400 md:text-[13.5px]">
                    {item.description}
                  </p>
                </div>

                {/* CTA */}
                <Link
                  href="/contact?topic=cybersecurity-workshop"
                  className="relative z-10 mt-auto inline-flex items-center gap-2 text-[13px] text-sky-300 transition-colors hover:text-sky-200 hover:underline"
                >
                  Discuss a session

                  <ArrowRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}
