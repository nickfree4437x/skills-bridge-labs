import { Check } from "lucide-react";
import Image from "next/image";
import { aiLearningTopics } from "../data/aiDomain";

export default function AILearningSection() {
  return (
    <section className="relative overflow-hidden bg-[#132238] py-6 text-white sm:py-12">
      {/* Background Glows */}
      <div aria-hidden="true" className="pointer-events-none absolute left-0 top-0 -z-10 h-[400px] w-[400px] rounded-full bg-sky-500/[0.04] blur-[120px]" />
      <div aria-hidden="true" className="pointer-events-none absolute right-0 bottom-0 -z-10 h-[400px] w-[400px] rounded-full bg-blue-500/[0.03] blur-[120px]" />

      <div className="relative mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10">
        
        <div className="grid lg:grid-cols-[1fr_1fr] gap-12 lg:gap-20 items-center">
          
          {/* ─── LEFT SIDE: Text + Image ─── */}
          <div className="flex flex-col">
            {/* Heading & Long Description */}
            <div className="mb-10">
              <h2 className="text-[22px] sm:text-[26px] md:text-[32px] font-semibold tracking-wide mb-2 leading-snug text-white">
                Master the Fundamentals of Artificial Intelligence
              </h2>
              <p className="mt-3 md:mt-5 text-[12px] sm:text-[13.5px] leading-relaxed text-slate-400 max-w-lg">
                Dive deep into the world of AI with a curriculum designed for the future. From understanding neural networks to building ethical AI systems, this learning path equips you with the essential knowledge and practical skills needed to navigate and lead in today&apos;s rapidly evolving digital landscape.
              </p>
            </div>

            {/* Relatable Premium Image */}
            <div className="relative w-full max-w-[540px] overflow-hidden rounded-xl border border-white/[0.08] bg-[#121E30] shadow-sm shadow-black/50 group">
              {/* Image - AI / Human Interaction */}
              <Image
                src="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1000&q=80"
                alt="Learning Artificial Intelligence concepts"
                width={1000}
                height={600}
                className="h-[280px] w-full object-cover opacity-90 transition-transform duration-700 sm:h-[340px]"
              />
              {/* Dark Gradient Overlay to blend with theme */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D1728] via-[#0D1728]/40 to-transparent pointer-events-none" />
              
              {/* Optional subtle glowing border inside */}
              <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10 pointer-events-none" />
            </div>
          </div>

          {/* ─── RIGHT SIDE: Simple Clean List ─── */}
          <div className="flex flex-col gap-3">
            {aiLearningTopics.map((topic) => (
              <div 
                key={topic} 
                className="group flex items-center gap-4 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5 transition-all duration-300 hover:bg-white/[0.04] cursor-default"
              >
                {/* Check Icon Box */}
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sky-400/10 text-sky-400 transition-colors duration-300 group-hover:bg-sky-400/20">
                  <Check size={15} strokeWidth={2.5} />
                </div>
                
                {/* Text */}
                <span className="text-[14.5px] sm:text-[15px] text-slate-300 transition-colors duration-300 group-hover:text-white">
                  {topic}
                </span>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}