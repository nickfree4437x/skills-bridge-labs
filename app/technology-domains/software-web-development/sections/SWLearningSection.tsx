import Image from "next/image";
import SectionHeading from "./SectionHeading";
import { softwareWebDomain } from "../data/softwareWebDomain";

export default function SWLearningSection() {
  return (
    <section className="bg-[#132238] py-8 text-white sm:py-14">
      <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 items-center gap-8 px-5 sm:px-8 md:gap-10 lg:grid-cols-2 lg:gap-12 lg:px-10">

        {/* Left Side */}
        <div className="flex h-full flex-col justify-center">
          <SectionHeading
            title="Build Your Understanding, One Concept at a Time."
            description="A guided introduction to the ideas and workflows behind software and web development."
          />

          <div className="mt-7 hidden flex-1 overflow-hidden rounded-xl border border-white/10 lg:block">
            <Image
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=85"
              alt="Students collaborating on a digital project"
              width={1000}
              height={667}
              loading="lazy"
              className="h-full min-h-[260px] max-h-[320px] w-full object-cover"
            />
          </div>
        </div>

        {/* Right Side */}
        <div className="flex h-full flex-col justify-center rounded-xl border border-white/10 bg-[#1B2D43] p-6 sm:p-8 lg:min-h-[420px]">

          <div className="flex items-center gap-3">

            <h3 className="text-lg font-bold text-white sm:text-xl">
              What You Can Explore
            </h3>
          </div>

          <ol className="mt-7 space-y-4">
            {softwareWebDomain.learningTopics.map((topic, i) => (
              <li
                key={topic}
                className="flex gap-4 border-b border-white/[0.07] pb-4 last:border-0 last:pb-0"
              >
                <span className="shrink-0 pt-0.5 text-sm font-bold tabular-nums text-sky-300">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <span className="text-sm leading-6 text-slate-300">
                  {topic}
                </span>
              </li>
            ))}
          </ol>
        </div>

      </div>
    </section>
  );
}
