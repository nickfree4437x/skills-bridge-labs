import Image from "next/image";
import SectionHeading from "./SectionHeading";
import { softwareWebDomain } from "../data/softwareWebDomain";

export default function SWWorkshopSection() {
  return (
    <section
      id="workshop-experience"
      className="bg-[#101B2D] py-8 text-white sm:py-14"
    >
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Section Heading */}
        <div className="mb-8 md:mb-10">
          <SectionHeading
            title="Experience Development Beyond Theory."
            description="Explore software and web development through interactive sessions and practical activities."
          />
        </div>

        {/* Workshop Activities */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {softwareWebDomain.workshopActivities.map((activity, i) => (
            <article
              key={activity.title}
              className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-[#1B2D43] p-5 sm:p-6"
            >
              <div className="flex items-center justify-between">
                <span className="text-2xl font-semibold tabular-nums text-sky-300/50">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>

              <h3 className="mt-3 md:mt-5 text-[14px] font-semibold leading-snug text-white sm:text-[16px]">
                {activity.title}
              </h3>

              <p className="mt-2 text-[12px] md:text-[13px] leading-relaxed text-slate-400">
                {activity.description}
              </p>

              <div className="mt-auto pt-6">
                <div className="h-px w-10 bg-sky-400/40 transition-all duration-300 group-hover:w-full group-hover:bg-sky-400/60" />
              </div>
            </article>
          ))}
        </div>

        {/* Collaboration Image */}
        <div className="group relative mt-6 overflow-hidden rounded-xl border border-white/[0.08] sm:mt-8">
          <Image
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=85"
            alt="Students collaborating on a software development project"
            width={1600}
            height={900}
            loading="lazy"
            className="h-48 w-full object-cover transition-transform duration-700 group-hover:scale-[1.02] sm:h-64 md:h-72"
          />

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#101B2D]/65 via-transparent to-transparent"
          />
        </div>
      </div>
    </section>
  );
}
