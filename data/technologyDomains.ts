import {
  BrainCircuit,
  Code2,
  ShieldCheck,
  Database,
  Cloud,
  Cpu,
  type LucideIcon,
} from "lucide-react";

export type DomainAccent =
  | "sky"
  | "amber"
  | "emerald"
  | "violet"
  | "blue"
  | "orange";

export interface TechnologyDomain {
  number: string;
  title: string;
  slug: string;
  description: string;
  topics: string[];
  icon: LucideIcon;
  accent: DomainAccent;
  // New fields for right side detail panel
  highlights: string[];
  stats: { label: string; value: string }[];
  outcomes: string[];
}

export const technologyDomains: TechnologyDomain[] = [
  {
    number: "01",
    title: "Artificial Intelligence & Machine Learning",
    slug: "artificial-intelligence",
    description:
      "Dive deep into the world of intelligent systems. Understand how neural networks learn, explore the ethics of AI, and discover how machine learning models are built, trained, and deployed to solve real-world problems across industries.",
    topics: ["Generative AI", "AI Tools", "Machine Learning", "Prompt Design", "Automation"],
    icon: BrainCircuit,
    accent: "sky",
    highlights: [
      "Build foundational models and neural networks",
      "Master prompt engineering and LLM integration",
      "Understand AI ethics, bias, and safety",
      "Deploy ML models to production environments"
    ],
    stats: [
      { label: "Projects", value: "12+" },
      { label: "Hours", value: "45h" },
      { label: "Level", value: "Beginner to Pro" }
    ],
    outcomes: [
      "Design and train custom machine learning models",
      "Integrate OpenAI / Gemini APIs into real applications",
      "Automate complex workflows using AI agents"
    ]
  },
  {
    number: "02",
    title: "Software & Web Development",
    slug: "software-web-development",
    description:
      "From writing your first line of code to deploying full-stack applications. Master HTML, CSS, JavaScript, React, Node.js, and databases. Learn software engineering principles like version control, testing, and agile methodologies.",
    topics: ["Programming", "Frontend", "Backend", "Websites", "Applications"],
    icon: Code2,
    accent: "amber",
    highlights: [
      "HTML, CSS, JavaScript, and TypeScript",
      "React, Next.js, and modern frameworks",
      "Node.js, Express, and REST APIs",
      "Git, GitHub, and CI/CD pipelines"
    ],
    stats: [
      { label: "Projects", value: "15+" },
      { label: "Hours", value: "60h" },
      { label: "Level", value: "Beginner to Pro" }
    ],
    outcomes: [
      "Build responsive and interactive web interfaces",
      "Develop secure, scalable backend APIs",
      "Deploy full-stack applications to the cloud"
    ]
  },
  {
    number: "03",
    title: "Cybersecurity",
    slug: "cybersecurity",
    description:
      "Protect systems, networks, and data from digital attacks. Learn ethical hacking, threat analysis, encryption, network security, and how to build secure architectures. Understand the cybersecurity landscape and modern defense strategies.",
    topics: ["Digital Safety", "Online Privacy", "Security Awareness", "Ethical Hacking"],
    icon: ShieldCheck,
    accent: "emerald",
    highlights: [
      "Network security and firewalls",
      "Ethical hacking and penetration testing",
      "Cryptography and data encryption",
      "Incident response and risk management"
    ],
    stats: [
      { label: "Labs", value: "10+" },
      { label: "Hours", value: "40h" },
      { label: "Level", value: "Intermediate" }
    ],
    outcomes: [
      "Identify and patch system vulnerabilities",
      "Secure networks against common attack vectors",
      "Implement robust encryption protocols"
    ]
  },
  {
    number: "04",
    title: "Data Science & Analytics",
    slug: "data-science-analytics",
    description:
      "Turn raw data into actionable insights. Master Python, SQL, data cleaning, statistical analysis, and data visualization. Learn how to build dashboards, perform predictive analytics, and make data-driven decisions.",
    topics: ["Data Literacy", "Python", "Data Analysis", "Visualisation", "Databases"],
    icon: Database,
    accent: "violet",
    highlights: [
      "Python programming and Pandas library",
      "SQL and relational database design",
      "Statistical modeling and hypothesis testing",
      "Tableau / PowerBI dashboard creation"
    ],
    stats: [
      { label: "Datasets", value: "25+" },
      { label: "Hours", value: "50h" },
      { label: "Level", value: "Beginner to Pro" }
    ],
    outcomes: [
      "Clean, transform, and analyze complex datasets",
      "Build interactive business intelligence dashboards",
      "Apply statistical models to predict future trends"
    ]
  },
  {
    number: "05",
    title: "Cloud Computing & DevOps",
    slug: "cloud-computing-devops",
    description:
      "Build and manage scalable infrastructure on the cloud. Learn AWS, Docker, Kubernetes, CI/CD pipelines, and infrastructure-as-code. Understand how modern applications are deployed, monitored, and scaled globally.",
    topics: ["Cloud Concepts", "Hosting", "Deployment", "Containers", "DevOps"],
    icon: Cloud,
    accent: "blue",
    highlights: [
      "AWS core services (EC2, S3, RDS, Lambda)",
      "Docker containerization",
      "Kubernetes orchestration",
      "CI/CD with GitHub Actions / Jenkins"
    ],
    stats: [
      { label: "Cloud Labs", value: "18+" },
      { label: "Hours", value: "55h" },
      { label: "Level", value: "Intermediate" }
    ],
    outcomes: [
      "Deploy highly available cloud architectures",
      "Containerize and orchestrate microservices",
      "Automate infrastructure provisioning and deployments"
    ]
  },
  {
    number: "06",
    title: "Emerging Technologies",
    slug: "emerging-technologies",
    description:
      "Explore the frontier of technology. Dive into IoT, Robotics, Blockchain, AR/VR, and Quantum Computing. Understand how these disruptive technologies are shaping the future and creating entirely new industries.",
    topics: ["IoT", "Robotics", "Blockchain", "AR / VR", "Innovations"],
    icon: Cpu,
    accent: "orange",
    highlights: [
      "Internet of Things (IoT) architecture",
      "Smart contracts and blockchain fundamentals",
      "Immersive AR/VR development",
      "Robotics and automation basics"
    ],
    stats: [
      { label: "Modules", value: "8+" },
      { label: "Hours", value: "35h" },
      { label: "Level", value: "Beginner" }
    ],
    outcomes: [
      "Build connected IoT device networks",
      "Develop decentralized blockchain applications",
      "Design immersive AR/VR experiences"
    ]
  },
];