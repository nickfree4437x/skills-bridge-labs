import {
  Cloud,
  Server,
  Database,
  Network,
  ShieldCheck,
  GitBranch,
  Workflow,
  Container,
  Gauge,
  RefreshCw,
  GraduationCap,
  Layers3,
  type LucideIcon,
  School,
  Users,
} from "lucide-react";

export type CloudCard = {
  title: string;
  description: string;
  icon: LucideIcon;
  topics?: string[];
};

export const cloudDevOpsDomain = {
  hero: {
    eyebrow: "CLOUD COMPUTING & DEVOPS",
    title: "Build, Deploy & Manage ",
    description:
      "Discover how modern applications are hosted, managed and delivered. Explore cloud computing, infrastructure, automation and DevOps practices through engaging, practical technology learning experiences.",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1800&q=85",
    primaryCta: "Explore Workshops",
    secondaryCta: "Request a Workshop",
  },
  
  overview: {
    title: "Explore the World of Cloud & DevOps",
    description:
      "Understand how cloud platforms, infrastructure and DevOps practices power modern applications and digital services.",
  },
  
  concepts: {
    title: "Core Concepts of Cloud Computing",
    description:
      "Build an understanding of the infrastructure, services and principles that power cloud-based applications.",
    items: [
      {
        title: "Cloud Fundamentals",
        description:
          "Understand cloud computing, on-demand resources, scalability and usage-based services.",
        icon: Cloud,
      },
      {
        title: "Cloud Service Models",
        description:
          "Explore Infrastructure as a Service, Platform as a Service and Software as a Service.",
        icon: Layers3,
      },
      {
        title: "Compute & Storage",
        description:
          "Discover virtual machines, storage services and the resources applications need to run.",
        icon: Server,
      },
      {
        title: "Cloud Networking",
        description:
          "Learn how networks, connectivity and access controls link cloud resources together.",
        icon: Network,
      },
      {
        title: "Databases in the Cloud",
        description:
          "Understand how cloud database services store and manage application information.",
        icon: Database,
      },
      {
        title: "Cloud Security Basics",
        description:
          "Explore identity, permissions, data protection and shared responsibility concepts.",
        icon: ShieldCheck,
      },
    ] as CloudCard[],
  },

  platforms: {
    title: "Explore the Major Cloud Ecosystem",
    description:
      "Get familiar with examples of cloud platforms and the services they provide. Platform coverage can vary based on workshop level, access and learning objectives.",
    items: [
      {
        name: "Amazon Web Services",
        short: "AWS",
        detail:
          "Explore cloud infrastructure and services for compute, storage, networking and application hosting.",
        image:
          "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=900&q=80",
        link: "https://aws.amazon.com/",
      },
      {
        name: "Microsoft Azure",
        short: "Azure",
        detail:
          "Discover cloud services for application development, infrastructure, data and enterprise workloads.",
        image:
          "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80",
        link: "https://azure.microsoft.com/",
      },
      {
        name: "Google Cloud",
        short: "GCP",
        detail:
          "Understand cloud infrastructure and services for applications, data and machine learning workloads.",
        image:
          "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80",
        link: "https://cloud.google.com/",
      },
      {
        name: "IBM Cloud",
        short: "IBM Cloud",
        detail:
          "Explore enterprise cloud services, hybrid cloud infrastructure, AI and application deployment solutions.",
        image:
          "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=80",
        link: "https://www.ibm.com/cloud",
      },
    ],
  },

  items: [
  {
    name: "Amazon Web Services",
    short: "AWS",
    detail:
      "Explore cloud infrastructure and services for compute, storage, networking and application hosting.",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Microsoft Azure",
    short: "Azure",
    detail:
      "Discover cloud services for application development, infrastructure, data and enterprise workloads.",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Google Cloud",
    short: "GCP",
    detail:
      "Understand cloud infrastructure and services for applications, data and machine learning workloads.",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "IBM Cloud",
    short: "IBM Cloud",
    detail:
      "Explore enterprise cloud services, hybrid cloud infrastructure, AI and application deployment solutions.",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Oracle Cloud Infrastructure",
    short: "OCI",
    detail:
      "Discover cloud infrastructure, databases, networking and computing services for enterprise applications.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80",
  },
  ],
  
  devops: {
    title: "Learn DevOps & Modern Software Delivery",
    description:
      "Understand how development, automation and operations work together to deliver software efficiently.",
    items: [
      {
        title: "Version Control",
        description: "Manage code changes and collaborate using Git and GitHub.",
        icon: GitBranch,
      },
      {
        title: "CI/CD Pipelines",
        description: "Automate testing, integration and software deployment.",
        icon: Workflow,
      },
      {
        title: "Containerization",
        description: "Package applications and dependencies using containers.",
        icon: Container,
      },
      {
        title: "Infrastructure Automation",
        description: "Automate infrastructure setup and configuration.",
        icon: RefreshCw,
      },
      {
        title: "Monitoring & Reliability",
        description: "Track application health, performance and availability.",
        icon: Gauge,
      },
      {
        title: "Team Collaboration",
        description: "Improve delivery through shared workflows and feedback.",
        icon: Layers3,
      },
    ] as CloudCard[],
  },

  lifecycle: {
    eyebrow: "The DevOps Lifecycle",
    title: "Understand the Journey from Code to Delivery",
    description:
      "Explore how teams plan, develop, test, deploy and continuously improve software.",
    steps: [
      {
        number: "01",
        title: "Plan",
        description: "Define project goals, user needs and development priorities.",
      },
      {
        number: "02",
        title: "Develop",
        description: "Write code, manage changes and collaborate with team members.",
      },
      {
        number: "03",
        title: "Build, Test & Deploy",
        description: "Build applications, test quality and deploy to target environments.",
      },
      {
        number: "04",
        title: "Monitor & Improve",
        description: "Track performance, gather feedback and continuously improve.",
      },
    ],
  },

  learning: {
    eyebrow: "What You Will Explore",
    title: "Build a Foundation in Cloud & DevOps",
    description:
      "Explore cloud computing, development workflows and modern DevOps practices through guided learning.",
    items: [
      "Introduction to cloud computing and its benefits",
      "Public, private and hybrid cloud concepts",
      "Cloud service models: IaaS, PaaS and SaaS",
      "Compute, storage, networking and database fundamentals",
      "Linux and command-line basics",
      "Version control using Git and GitHub",
      "DevOps workflows and CI/CD fundamentals",
      "Containers, deployment and application monitoring",
    ],
  },

  workshop: {
    eyebrow: "Learning by Doing",
    title: "Explore How Modern Applications Reach Users",
    description:
      "Discover how applications move from development to deployment through guided demonstrations and practical activities.",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1400&q=85",
    highlights: [
      {
        title: "Cloud Architecture",
        description: "Explore the structure of a basic cloud application.",
      },
      {
        title: "Version Control",
        description: "Understand Git-based code management and collaboration.",
      },
      {
        title: "CI/CD Workflow",
        description: "Discover how development connects with automated deployment.",
      },
      {
        title: "Monitoring & Reliability",
        description: "Learn about application monitoring and responsible cloud usage.",
      },
    ],
  },

  applications: {
    title: "Cloud & DevOps Applications",
    description:
      "Cloud platforms and DevOps practices support a wide range of digital products, services and organizations.",
    items: [
      { title: "Websites & Applications", description: "Host websites, APIs and digital products on scalable infrastructure." },
      { title: "Streaming & Media", description: "Deliver digital content and services to users across different locations." },
      { title: "E-commerce", description: "Support online stores, product catalogs, transactions and customer experiences." },
      { title: "Education Technology", description: "Power learning platforms, online classrooms and digital resources." },
      { title: "Business Systems", description: "Run business applications, data services and collaborative tools." },
      { title: "AI & Data Platforms", description: "Provide infrastructure for data processing, analytics and machine learning workloads." },
    ],
  },
  
  audiences: {
    title: "Cloud & DevOps Learning for Every Stage",
    description:
      "Sessions can be tailored to learner age, technical experience and institutional learning goals.",
    items: [
      {
        title: "School Students",
        description:
          "Discover how websites and apps work behind the scenes through accessible examples.",
        icon: GraduationCap,
      },
      {
        title: "College Students",
        description:
          "Explore cloud platforms, software delivery workflows and technical career pathways.",
        icon: Users,
      },
      {
        title: "Educational Institutions",
        description:
          "Arrange introductory sessions and practical workshops aligned with curriculum or event goals.",
        icon: School,
      },
    ],
  },

  faqs: [
    { question: "Do I need prior cloud computing knowledge?", answer: "No. Beginner sessions can start with cloud concepts and real-world examples before moving into more technical topics." },
    { question: "Are Cloud Computing and DevOps the same thing?", answer: "No. Cloud computing provides access to computing services and infrastructure. DevOps is a culture and set of practices that improves collaboration and software delivery. They are often used together." },
    { question: "Which cloud platforms will be covered?", answer: "Examples may include AWS, Microsoft Azure and Google Cloud. Actual platform coverage depends on the session objectives, learner level and available access." },
    { question: "Will learners deploy a real application?", answer: "A workshop may include a guided deployment demonstration or practical activity, depending on the setup and learning level. Activities should use authorized accounts and controlled environments." },
    { question: "Are these workshops suitable for beginners?", answer: "Yes. Content can be adapted for beginners, with technical depth adjusted for school students, college students or institutional groups." },
    { question: "Can an institution request a customized session?", answer: "Yes. Institutions can share their audience, objectives and preferred format so a suitable workshop can be planned." },
  ],

  finalCta: {
    title: "Bring Cloud Computing & DevOps Learning to Your Institution",
    description:
      "Help learners discover the infrastructure and practices behind modern digital services through engaging explanations and practical demonstrations.",
    button: "Plan a Cloud & DevOps Workshop",
  },
};
