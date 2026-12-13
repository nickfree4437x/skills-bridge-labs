
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { dataScienceDomain } from "../data/dataScienceDomain";

export default function DSAudienceSection() {
  return (
    <section className="relative overflow-hidden bg-[#132238] py-8 text-white sm:py-12">
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10">

        {/* Section Heading */}
        <div className="mb-8 max-w-3xl md:mb-10">
          <h2 className="mb-2 text-[22px] font-semibold leading-snug tracking-wide text-white sm:text-[26px] md:text-[32px]">
            Learning Opportunities for Every Stage.
          </h2>

          <p className="max-w-[650px] text-[12px] font-light leading-relaxed tracking-wide text-slate-300 md:text-[13.5px]">
            Sessions can be adapted to the audience, experience level and learning goals of each group.
          </p>
        </div>

        {/* Audience Cards */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
          {dataScienceDomain.audiences.items.map(
            ({ title, description, icon: Icon }, index) => (
              <article
                key={title}
                className="group relative flex flex-col border-t border-white/10 pt-8 transition-colors duration-300 hover:border-sky-400/30"
              >

                {/* Icon */}
                <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-xl border border-white/[0.05] bg-white/[0.02] text-sky-400 transition-all">
                  <Icon size={24} strokeWidth={1.8} />
                </div>

                {/* Content */}
                <div className="relative z-10 mt-5">
                  <h3 className="text-[14px] font-semibold text-white transition-colors md:text-[16px]">
                    {title}
                  </h3>

                  <p className="mb-4 mt-2 text-[12px] leading-relaxed text-slate-400 md:text-[13.5px]">
                    {description}
                  </p>
                </div>

                {/* CTA */}
                <Link
                  href="/contact?topic=data-science-workshop"
                  className="relative z-10 mt-auto inline-flex items-center gap-2 text-[13px] text-sky-400 transition-colors hover:text-sky-300 hover:underline"
                >
                  Discuss a session
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              </article>
            )
          )}
        </div>
      </div>
    </section>
  );
}
