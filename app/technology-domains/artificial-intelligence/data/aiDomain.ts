import {
  BrainCircuit,
  Cpu,
  Languages,
  Eye,
  Workflow,
  Bot,
  GraduationCap,
  HeartPulse,
  Landmark,
  Sprout,
  CarFront,
  BriefcaseBusiness,
  Lightbulb,
  Code2,
  ShieldCheck,
  Users,
  type LucideIcon,
} from "lucide-react";

export type AITechnology = {
  title: string;
  description: string;
  image: string;
  icon: LucideIcon;
  number: string;
};

export const aiTechnologies: AITechnology[] = [
  {
    number: "01",
    title: "Generative AI",
    description: "Explore how AI can create text, images, ideas and other forms of digital content.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=85",
    icon: Cpu,
  },
  {
    number: "02",
    title: "Machine Learning",
    description: "Understand how computers identify patterns and improve through data and experience.",
    image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=900&q=85",
    icon: BrainCircuit,
  },
  {
    number: "03",
    title: "Natural Language Processing",
    description: "Discover how technology processes, interprets and responds to human language.",
    image: "https://images.unsplash.com/photo-1455390582262-044cdeb277a5?auto=format&fit=crop&w=900&q=85",
    icon: Languages,
  },
  {
    number: "04",
    title: "Computer Vision",
    description: "See how AI systems analyse images, recognize objects and interpret visual information.",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=900&q=85",
    icon: Eye,
  },
  {
    number: "05",
    title: "AI Automation",
    description: "Learn how intelligent workflows can simplify repetitive tasks and everyday processes.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=85",
    icon: Workflow,
  },
  {
    number: "06",
    title: "Intelligent Systems",
    description: "Explore applications that combine data, models and automation to support decisions.",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=900&q=85",
    icon: Bot,
  },
];

// Replace this illustrative image if you prefer a different robotics visual.
export const aiTools = [
  {
    name: "ChatGPT",
    category: "AI assistant",
    description: "Explore AI conversations, explanations, brainstorming and writing assistance.",
    image: "https://images.unsplash.com/photo-1676299081847-824916de030a?auto=format&fit=crop&w=700&q=85",
  },
  {
    name: "Google Gemini",
    category: "AI assistant",
    description: "Discover AI-powered research, learning support and multimodal exploration.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=700&q=85",
  },
  {
    name: "Microsoft Copilot",
    category: "Productivity AI",
    description: "See how AI can support everyday productivity and information tasks.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=700&q=85",
  },
  {
    name: "Canva AI",
    category: "Creative AI",
    description: "Try AI-assisted approaches to visual ideas, presentations and creative projects.",
    image: "https://images.unsplash.com/photo-1545235617-9465d2a55698?auto=format&fit=crop&w=700&q=85",
  },
];

export const aiApplications = [
  { 
    title: "Education", 
    description: "Personalized learning support, AI-driven study assistance, automated grading, and intelligent educational content tailored to individual student needs and learning paces.", 
    icon: GraduationCap 
  },
  { 
    title: "Healthcare", 
    description: "Advanced medical image analysis, predictive patient diagnostics, accelerated drug discovery research, and clinical decision support systems for doctors.", 
    icon: HeartPulse 
  },
  { 
    title: "Finance", 
    description: "Real-time fraud detection, algorithmic trading, automated risk assessment, and intelligent banking assistants that handle complex financial data securely.", 
    icon: Landmark 
  },
  { 
    title: "Agriculture", 
    description: "Smart crop monitoring using drones, predictive analytics for crop yields, automated irrigation systems, and data-informed farming decisions for sustainable agriculture.", 
    icon: Sprout 
  },
  { 
    title: "Transportation", 
    description: "Self-driving vehicle technology, real-time route optimization, intelligent traffic management, and predictive maintenance for public and private mobility systems.", 
    icon: CarFront 
  },
  { 
    title: "Business", 
    description: "24/7 AI customer support chatbots, end-to-end workflow automation, predictive sales forecasting, and advanced business analytics for strategic growth.", 
    icon: BriefcaseBusiness 
  },
];

export const aiLearningTopics = [
  "Introduction to Artificial Intelligence",
  "Machine Learning Fundamentals",
  "Generative AI and Its Applications",
  "Exploring AI Tools and Productivity",
  "Prompt Design and Effective Instructions",
  "AI-powered Automation",
  "Responsible AI and Digital Ethics",
  "Future Opportunities in Artificial Intelligence",
];

export const aiWorkshopExperiences = [
  { title: "Live AI Demonstrations", description: "Watch practical demonstrations that make AI concepts easier to understand.", icon: Lightbulb },
  { title: "Guided AI Activities", description: "Explore selected AI tools through structured, instructor-led activities.", icon: Code2 },
  { title: "Creative Experiments", description: "Use AI to explore ideas, solve prompts and create digital outcomes.", icon: BrainCircuit },
  { title: "Responsible AI Awareness", description: "Discuss limitations, privacy, accuracy and ethical use of AI.", icon: ShieldCheck },
];

export const aiOutcomes = [
  "Understand core Artificial Intelligence concepts.",
  "Recognize practical applications of Machine Learning.",
  "Explore selected Generative AI tools and workflows.",
  "Practise writing clear and useful prompts.",
  "Identify opportunities and limitations of AI systems.",
  "Build awareness of responsible and ethical AI use.",
];

export const aiAudiences = [
  { title: "School Students", description: "Build technology awareness, discover AI fundamentals and explore intelligent tools through age-appropriate activities.", icon: GraduationCap },
  { title: "College Students", description: "Explore AI applications, emerging technologies and concepts that can support further learning.", icon: Users },
  { title: "Educational Institutions", description: "Introduce structured AI awareness sessions and interactive workshops for your learners.", icon: BriefcaseBusiness },
];

export const aiFaqs = [
  { question: "What is Artificial Intelligence?", answer: "Artificial Intelligence is a field of computing focused on building systems that perform tasks commonly associated with human intelligence, such as understanding language, recognizing patterns and making predictions." },
  { question: "What is the difference between AI and Machine Learning?", answer: "AI is the broader field of creating intelligent systems. Machine Learning is one approach within AI that enables systems to learn patterns from data." },
  { question: "Do students need programming knowledge to explore AI?", answer: "Not for introductory awareness sessions. Students can begin by understanding concepts and exploring accessible AI tools. Programming may be introduced in more advanced learning activities." },
  { question: "Which AI tools are introduced during workshops?", answer: "The tools can vary by session. Examples may include ChatGPT, Google Gemini, Microsoft Copilot and Canva AI, subject to the workshop plan and tool availability." },
  { question: "Are AI workshops suitable for school students?", answer: "Yes. Session depth, examples and activities should be adapted to the students' age group and prior experience." },
  { question: "Can colleges request customized AI sessions?", answer: "Institutions can contact Skills Bridge Labs to discuss a session aligned with their learners, objectives and available time." },
  { question: "How can an institution organize an AI workshop?", answer: "Use the workshop request or contact option on this page to share your institution's requirements. The team can then discuss suitable session details." },
];

