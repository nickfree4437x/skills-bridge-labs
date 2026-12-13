
import {
  Cloud,
  Server,
  ShieldCheck,
  Workflow,
  ExternalLink,
  Layers,
  Rocket,
} from "lucide-react";

type Props = {
  data: {
    title: string;
    description: string;
  };
};


  const concepts = [
    {
      number: "01",
      title: "Cloud Computing Fundamentals",
      description:
        "Understand how cloud computing provides servers, storage and applications over the internet through flexible and scalable services.",
      icon: Cloud,
      link: "https://www.ibm.com/think/topics/cloud-computing",
    },
    {
      number: "02",
      title: "Cloud Infrastructure",
      description:
        "Explore virtual machines, storage, networking and computing resources that power modern cloud applications.",
      icon: Server,
      link: "https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/",
    },
    {
      number: "03",
      title: "Cloud Platforms & Services",
      description:
        "Discover how cloud platforms provide different services and tools to build, host and manage applications.",
      icon: Layers,
      link: "https://aws.amazon.com/what-is-cloud-computing/",
    },
    {
      number: "04",
      title: "Cloud Security",
      description:
        "Learn about identity management, access controls and data protection to keep cloud environments secure.",
      icon: ShieldCheck,
      link: "https://www.ibm.com/think/topics/cloud-security",
    },
    {
      number: "05",
      title: "DevOps & Automation",
      description:
        "Understand how development and operations teams use automation and collaborative workflows to improve software delivery.",
      icon: Workflow,
      link: "https://learn.microsoft.com/en-us/devops/",
    },
    {
      number: "06",
      title: "CI/CD & Cloud Deployment",
      description:
        "Explore continuous integration, continuous delivery and deployment practices used to release and maintain applications.",
      icon: Rocket,
      link: "https://docs.github.com/en/actions",
    },
  ];


export default function CloudOverviewSection({ data }: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-[#0D1728] py-8 text-white sm:py-14">

      {/* Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[500px] w-full max-w-[800px] -translate-x-1/2 rounded-full bg-sky-500/[0.04] blur-[120px]"
      />

      <div className="relative mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10">

        {/* Header Section */}
        <div className="mb-8 flex flex-col gap-6 md:mb-10 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className="mb-2 text-[22px] font-semibold leading-snug tracking-wide text-white sm:text-[26px] md:text-[32px]">
              {data.title}
            </h2>

            <p className="max-w-[650px] text-[12px] font-light leading-relaxed tracking-wide text-slate-300 md:text-[13.5px]">
              {data.description}
            </p>
          </div>

          {/* Core Concepts Badge */}
          <div className="hidden items-center gap-2 rounded-full border border-sky-400/20 bg-sky-400/[0.05] px-4 py-2 md:flex">
            <span className="h-2 w-2 animate-pulse rounded-full bg-sky-400" />
            <span className="text-[10px] uppercase tracking-wider text-sky-300">
              Core Concepts
            </span>
          </div>
        </div>

        {/* Stacked Concept Panels */}
        <div className="flex flex-col gap-4 sm:gap-5">
          {concepts.map((concept) => {
            const Icon = concept.icon;

            return (
              <article
                key={concept.number}
                className="group relative flex flex-col items-start gap-5 overflow-hidden rounded-xl border border-white/[0.06] bg-[#121E30] p-5 transition-all duration-500 hover:border-sky-500/40 hover:shadow-sm hover:shadow-sky-500/5 sm:flex-row sm:items-center sm:gap-6 sm:p-7"
              >
                {/* Hover Left Indicator */}
                <div
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 top-0 w-1.5 bg-sky-500 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />

                {/* Icon Box */}
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/[0.05] bg-sky-500/10 text-sky-400 shadow-inner transition-all duration-500 group-hover:bg-sky-500/20 sm:h-16 sm:w-16">
                  <Icon
                    size={26}
                    strokeWidth={1.5}
                    className="sm:h-8 sm:w-8"
                    aria-hidden="true"
                  />
                </div>

                {/* Content */}
                <div className="min-w-0 flex-1">
                  <div className="mb-2 flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
                    <h3 className="text-[16px] font-semibold text-white transition-colors group-hover:text-sky-300 sm:text-[18px]">
                      {concept.title}
                    </h3>
                  </div>

                  <p className="mb-4 text-[12px] font-light leading-relaxed text-slate-400 sm:text-[13px]">
                    {concept.description}
                  </p>

                  {/* External Learning Resource */}
                  <a
                    href={concept.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[12px] text-sky-400 transition-colors hover:text-sky-300 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-4 focus-visible:ring-offset-[#121E30]"
                  >
                    Learn More
                    <ExternalLink size={13} aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
