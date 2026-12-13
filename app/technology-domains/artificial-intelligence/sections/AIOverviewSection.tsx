import { 
  Cpu, 
  BrainCircuit, 
  Languages, 
  Eye, 
  Workflow, 
  Bot, 
  ExternalLink
} from "lucide-react";

const concepts = [
  { 
    number: "01", 
    title: "Generative AI", 
    description: "Generative AI is a type of artificial intelligence that can create original content like text, images, audio, and even code based on the input you provide. It works by learning patterns from massive datasets and then using those patterns to generate new, statistically similar content. Unlike traditional AI that just identifies things, generative AI actually 'creates' new possibilities [citation:1][citation:7].", 
    icon: Cpu,
    link: "https://learn.microsoft.com/en-us/training/modules/introduction-language-models-databricks/02-what-is-generative-ai"
  },
  { 
    number: "02", 
    title: "Machine Learning", 
    description: "Machine Learning is a subset of AI that enables systems to learn from data and identify patterns with minimal human intervention. Instead of being explicitly programmed for every task, ML algorithms are trained on large amounts of data to make predictions or decisions. It includes approaches like supervised learning (labeled data), unsupervised learning (finding hidden patterns), and reinforcement learning (learning through trial and error) [citation:2][citation:8].", 
    icon: BrainCircuit,
    link: "https://www.royalsociety.org/current-topics/ai-data/what-is-machine-learning/"
  },
  { 
    number: "03", 
    title: "Natural Language Processing", 
    description: "Natural Language Processing (NLP) is the technology that helps computers understand, interpret, and respond to human language. It combines machine learning, computational linguistics, and semantic analysis to bridge the gap between humans and machines. NLP powers everyday tools like chatbots, voice assistants (Siri, Alexa), language translation, and even helps businesses analyze customer feedback at scale [citation:3][citation:10].", 
    icon: Languages,
    link: "https://indiaai.gov.in/article/natural-language-processing-breaking-down-barriers-between-humans-and-machines"
  },
  { 
    number: "04", 
    title: "Computer Vision", 
    description: "Computer Vision is a field of AI that trains machines to 'see' and interpret visual information from the world. It uses cameras and algorithms to replace human eyes, enabling computers to recognize objects, faces, scenes, and even actions in images and videos. From unlocking your phone with Face ID to self-driving cars detecting pedestrians, computer vision is the technology behind it all [citation:4][citation:11].", 
    icon: Eye,
    link: "https://cloud.kepuchina.cn/newSearch/imgText?id=7444185526542209024"
  },
  { 
    number: "05", 
    title: "AI Automation", 
    description: "AI Automation uses artificial intelligence to automate business processes and tasks, going beyond simple rule-based automation. Unlike traditional RPA that handles repetitive tasks, AI can learn from data, understand context, and make intelligent decisions. It can process documents, analyze data, handle customer queries, and even assist in complex decision-making, freeing humans to focus on higher-value work [citation:5][citation:12].", 
    icon: Workflow,
    link: "https://www.salesforce.com/jp/artificial-intelligence/how-to-utilize-ai-automation/"
  },
  { 
    number: "06", 
    title: "Intelligent Systems", 
    description: "Intelligent Systems are advanced computational systems that can perceive their environment, learn from it, and take actions to achieve specific goals. They combine AI, machine learning, and automation to adapt to changing conditions. These systems are used in everything from smart grids and autonomous vehicles to medical diagnosis support and intelligent decision-making tools, making them a cornerstone of modern AI applications [citation:6][citation:13].", 
    icon: Bot,
    link: "https://technav.ieee.org/topic/intelligent-systems/"
  },
];

export default function AIOverviewSection() {
  return (
    <section className="relative isolate overflow-hidden bg-[#0D1728] py-6 text-white sm:py-10">
      {/* Background Glow */}
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[500px] w-full max-w-[800px] -translate-x-1/2 rounded-full bg-sky-500/[0.04] blur-[120px]" />

      <div className="relative mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10">
        
        {/* Header Section */}
        <div className="mb-8 md:mb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="text-[22px] sm:text-[26px] md:text-[32px] font-semibold tracking-wide mb-2 leading-snug text-white">
              Understanding Artificial Intelligence
            </h2>
            <p className="text-[12px] md:text-[13.5px] font-light leading-relaxed tracking-wide max-w-[650px] text-slate-300">
              AI enables computers to understand language, recognize patterns, and solve problems, transforming how we learn and work.
            </p>
          </div>
          
          <div className="hidden md:flex items-center gap-2 rounded-full border border-sky-400/20 bg-sky-400/[0.05] px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-sky-400 animate-pulse" />
            <span className="text-[10px] font-semibold uppercase tracking-wider text-sky-300">
              Core Concepts
            </span>
          </div>
        </div>

        {/* Stacked Panels Container */}
        <div className="flex flex-col gap-4 sm:gap-5">
          {concepts.map((concept) => {
            const Icon = concept.icon;
            return (
              <div 
                key={concept.number}
                className="group relative flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-6 overflow-hidden rounded-xl border border-white/[0.06] bg-[#121E30] p-5 sm:p-7 transition-all duration-500 hover:border-sky-500/40 hover:shadow-sm hover:shadow-sky-500/5"
              >
                {/* Hover Left Line Glow */}
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-sky-500 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                
                {/* Icon Box */}
                <div className="flex h-14 w-14 sm:h-16 sm:w-16 shrink-0 items-center justify-center rounded-2xl border border-white/[0.05] bg-sky-500/10 text-sky-400 shadow-inner group-hover:bg-sky-500/20 transition-all duration-500">
                  <Icon size={26} strokeWidth={1.5} className="sm:w-8 sm:h-8" />
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 mb-2">
                    <h3 className="text-[16px] sm:text-[18px] font-semibold text-white group-hover:text-sky-300 transition-colors">
                      {concept.title}
                    </h3>
                  </div>
                  <p className="text-[12px] sm:text-[13px] font-light leading-relaxed text-slate-400 mb-4">
                    {concept.description}
                  </p>
                  
                  {/* External Link */}
                  <a 
                    href={concept.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[12px] hover:underline text-sky-400 hover:text-sky-300 transition-colors"
                  >
                    Learn More
                    <ExternalLink size={13} />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}