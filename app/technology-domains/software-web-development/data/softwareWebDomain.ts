import type { LucideIcon } from "lucide-react";
import { Code2, Monitor, Smartphone, Braces, GitBranch, Blocks, Globe, ShoppingCart, GraduationCap, BriefcaseBusiness, Users, Lightbulb } from "lucide-react";

export const softwareWebDomain = {
  eyebrow: "SOFTWARE & WEB DEVELOPMENT",
  heroTitle: "Turn Ideas Into Digital Experiences.",
  heroDescription: "Discover how websites, software and digital applications are planned, designed and built through programming, creativity and practical problem-solving, while exploring the technologies that bring digital ideas to life",
  overview: "Software and web development turn ideas into digital solutions through coding, design, and problem-solving.",
  technologies: [
    { 
      title: "Frontend Web Development", 
      description: "Build the visual and interactive parts of modern websites and web apps that people use every day.", 
      icon: Monitor, 
      topics: ["HTML", "CSS", "JavaScript", "React"] 
    },
    { 
      title: "Backend & Software Logic", 
      description: "Understand the server-side logic, databases, and software architecture that power applications.", 
      icon: Braces, 
      topics: ["Node.js", "APIs", "Server Logic", "Databases"] 
    },
    { 
      title: "App Development", 
      description: "Explore how to design and build mobile applications for Android and iOS platforms.", 
      icon: Smartphone, 
      topics: ["Mobile UI", "Cross-Platform", "App Stores", "UX"] 
    },
    { 
      title: "Programming Fundamentals", 
      description: "Develop computational thinking and learn how software instructions solve real-world problems.", 
      icon: Code2, 
      topics: ["Logic", "Functions", "Algorithms", "Data Structures"] 
    },
    { 
      title: "Version Control & Collaboration", 
      description: "Learn how software teams track changes and work together on shared codebases.", 
      icon: GitBranch, 
      topics: ["Git", "GitHub", "Branches", "Code Reviews"] 
    },
    { 
      title: "Modern Web Platforms", 
      description: "Discover frameworks and tools used to build scalable, high-performance web experiences.", 
      icon: Blocks, 
      topics: ["Next.js", "Deployment", "Cloud Hosting", "Performance"] 
    },
  ],

  tools: [
  {
    name: "Visual Studio Code",
    role: "Code editor",
    description: "Write, organise and manage code in a developer-friendly workspace.",
    link: "https://code.visualstudio.com/",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Git & GitHub",
    role: "Version control",
    description: "Track project changes and understand collaborative development workflows.",
    link: "https://github.com/",
    image: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Figma",
    role: "Interface design",
    description: "Explore how layouts, wireframes and interface prototypes are created.",
    link: "https://www.figma.com/",
    image: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Browser Developer Tools",
    role: "Testing & debugging",
    description: "Inspect pages, understand errors and experiment with web behaviour.",
    link: "https://developer.chrome.com/docs/devtools/",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80"
  },
  ],

  applications: [
    { title: "Education", description: "Learning portals, classroom tools and student information systems.", icon: GraduationCap },
    { title: "Business", description: "Websites, dashboards and tools that support everyday operations.", icon: BriefcaseBusiness },
    { title: "E-commerce", description: "Online stores, product catalogues and digital payment experiences.", icon: ShoppingCart },
    { title: "Communication", description: "Messaging platforms, community spaces and collaboration tools.", icon: Users },
    { title: "Information & Media", description: "News platforms, blogs and content-rich digital experiences.", icon: Globe },
    { title: "Creative Products", description: "Interactive tools and applications that turn ideas into useful products.", icon: Lightbulb },
  ],

  learningTopics: [
    "Introduction to software development and the software development lifecycle",
    "Understanding how websites, browsers and servers work",
    "HTML, CSS and JavaScript fundamentals",
    "Frontend development, user interfaces and responsive design",
    "Backend development, APIs and database fundamentals",
    "Mobile and desktop application development concepts",
    "Programming logic, problem-solving and algorithms",
    "Introduction to development frameworks, tools and version control",
  ],

  workshopActivities: [
    { title: "Build a Web Page", description: "Create a simple page and understand how structure and styling work together." },
    { title: "Make It Interactive", description: "Experiment with JavaScript to add behaviour and respond to user actions." },
    { title: "Explore Developer Tools", description: "See how developers inspect, test and debug websites." },
    { title: "Collaborate on a Project", description: "Discover how teams organise code and contribute to shared projects." },
  ],

  audiences: [
    {
      title: "School Students",
      description:
        "Build digital awareness, explore coding basics and discover how websites and applications are made.",
      icon: GraduationCap,
    },
    {
      title: "College Students",
      description:
        "Explore software development, application concepts, modern tools and practical project workflows.",
      icon: Code2,
    },
    {
      title: "Educational Institutions",
      description:
        "Introduce structured software, web and application development sessions for learners.",
      icon: BriefcaseBusiness,
    },
  ],

  faqs: [
    { question: "Do students need prior coding experience?", answer: "No. Introductory sessions can begin with the fundamentals. The depth and activities can be adapted to the learners' age and experience." },
    { question: "What is the difference between software and web development?", answer: "Software development is the broader process of creating digital programs and applications. Web development focuses on websites and applications accessed through web browsers." },
    { question: "Which programming languages are introduced?", answer: "Depending on the session level, learners may be introduced to HTML, CSS and JavaScript, along with programming concepts and related tools." },
    { question: "Are practical activities included?", answer: "Sessions can include demonstrations and guided activities such as creating a simple web page or exploring interactive behaviour." },
    { question: "Can workshops be customised for schools and colleges?", answer: "Yes. Session topics, duration and complexity can be discussed and adapted to the institution's audience and learning goals." },
    { question: "How can an institution request a workshop?", answer: "Use the contact option on this page to share your institution's requirements and discuss a suitable session." },
  ],

} as const;
