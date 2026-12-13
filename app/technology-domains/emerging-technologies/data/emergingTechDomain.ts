import {
  Bot,
  Atom,
  Glasses,
  RadioTower,
  Blocks,
  Cpu,
  Lightbulb,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

export type EmergingCard = {
  title: string;
  description: string;
  icon: LucideIcon;
  topics: string[];
};

export const emergingTechDomain = {
  hero: {
    eyebrow: "Emerging Technologies",
    title: "Discover the Technologies",
    description:
      "Step into the technologies shaping tomorrow. Discover robotics, the Internet of Things, immersive realities, blockchain and other innovations through engaging explanations, demonstrations and practical learning experiences.",
    image:
      "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1800&q=85",
    primaryCta: "Explore Workshops",
    secondaryCta: "Request a Workshop",
  },

  overview: {
    title: "Discover the Ideas Shaping the Future",
    description:
      "Emerging technologies are driving innovation and creating new possibilities across industries.",

    concepts: [
      {
        number: "01",
        title: "Artificial Intelligence",
        description:
          "Artificial Intelligence (AI) focuses on developing systems capable of performing tasks that typically require human intelligence. It enables machines to recognize patterns, understand language, process information and support decision-making across different applications and industries.",
        link: "https://www.ibm.com/think/topics/artificial-intelligence",
      },
      {
        number: "02",
        title: "Robotics",
        description:
          "Robotics combines engineering, programming and intelligent systems to design, build and operate robots. These machines can perform tasks autonomously or with human assistance, improving efficiency, precision and safety across manufacturing, healthcare and exploration.",
        link: "https://www.britannica.com/technology/robotics",
      },
      {
        number: "03",
        title: "Internet of Things (IoT)",
        description:
          "The Internet of Things connects physical devices to the internet, allowing them to collect and exchange data. Connected sensors and smart devices support automation, monitoring and intelligent decision-making in homes, industries, healthcare and cities.",
        link: "https://www.ibm.com/think/topics/internet-of-things",
      },
      {
        number: "04",
        title: "Augmented & Virtual Reality",
        description:
          "Augmented Reality enhances real-world environments with digital information, while Virtual Reality creates immersive computer-generated experiences. These technologies are transforming education, training, entertainment, design and interactive experiences.",
        link: "https://www.ibm.com/think/topics/virtual-reality",
      },
      {
        number: "05",
        title: "Blockchain Technology",
        description:
          "Blockchain is a distributed digital ledger technology that records transactions across a network of computers. Its decentralized and tamper-resistant structure supports transparent record-keeping and applications in digital identity, supply chains and financial systems.",
        link: "https://www.ibm.com/think/topics/blockchain",
      },
      {
        number: "06",
        title: "Quantum Computing",
        description:
          "Quantum Computing uses principles of quantum mechanics to process information in fundamentally different ways from classical computers. It is being explored for specialized problems involving molecular simulation, optimization and scientific research.",
        link: "https://quantum.ibm.com/learn",
      },
    ],
  },

  fields: {
    title: "Technologies Shaping Tomorrow",
    description:
      "Explore developing technologies and understand the ideas behind their real-world potential.",
    items: [
      {
        title: "Robotics",
        description:
          "Explore how robots combine sensors, control systems and programming to perform tasks and interact with their surroundings.",
        icon: Bot,
        topics: ["Sensors", "Automation", "Control Systems", "Programming"],
      },
      {
        title: "Internet of Things (IoT)",
        description:
          "Understand how connected devices collect and exchange information to support smarter environments.",
        icon: RadioTower,
        topics: ["Smart Devices", "Sensors", "Connectivity", "Automation"],
      },
      {
        title: "Augmented & Virtual Reality",
        description:
          "Discover immersive experiences that blend digital content with physical or virtual environments.",
        icon: Glasses,
        topics: ["AR", "VR", "3D Environments", "Immersive Experiences"],
      },
      {
        title: "Blockchain Technology",
        description:
          "Learn the fundamentals of distributed ledgers, digital records and blockchain-based transactions.",
        icon: Blocks,
        topics: ["Distributed Ledgers", "Cryptography", "Smart Contracts", "Digital Records"],
      },
      {
        title: "Quantum Computing",
        description:
          "Explore quantum bits and how quantum computing approaches certain problems differently.",
        icon: Atom,
        topics: ["Qubits", "Quantum Mechanics", "Superposition", "Quantum Algorithms"],
      },
      {
        title: "Next-Generation AI",
        description:
          "Discover how advances in intelligent systems are creating new possibilities for interaction, creativity and automation.",
        icon: Cpu,
        topics: ["Generative AI", "Machine Learning", "Intelligent Systems", "Automation"],
      },
    ] as EmergingCard[],
  },

  impact: {
    eyebrow: "Innovation & Possibility",
    title: "Understand the Potential—and the Responsibility",
    description:
      "Emerging technologies can create meaningful opportunities, but they also bring new questions around safety, privacy, accessibility, cost and responsible use.",
    items: [
      { title: "New Ways to Solve Problems", description: "Explore how new tools and approaches can help address challenges in different fields.", icon: Lightbulb },
      { title: "Responsible Innovation", description: "Consider safety, privacy, fairness and the impact of technology on people and communities.", icon: ShieldCheck },
      { title: "Connected Experiences", description: "Understand how devices, data and intelligent systems can work together.", icon: RadioTower },
    ] as EmergingCard[],
  },

  tools: {
    title: "Explore Technology Through Demonstrations",
    description:
      "Explore learning platforms, devices and development environments used to introduce emerging technology concepts through practical demonstrations.",
    items: [
      {
        name: "Microcontrollers & IoT Kits",
        detail:
          "Explore how programmable boards connect sensors and components to create simple, interactive projects.",
        image:
          "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80",
        link: "https://www.arduino.cc/",
      },
      {
        name: "Robotics Kits",
        detail:
          "Discover robotics fundamentals through motors, sensors and basic control systems.",
        image:
          "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=900&q=80",
        link: "https://www.robotics.com/",
      },
      {
        name: "AR & VR Experiences",
        detail:
          "Experience immersive environments and interactive digital content through augmented and virtual reality.",
        image:
          "https://images.unsplash.com/photo-1592478411213-6153e4ebc696?auto=format&fit=crop&w=900&q=80",
        link: "https://learn.unity.com/",
      },
      {
        name: "3D Design & Simulation",
        detail:
          "Discover how digital models and simulations help visualize, test and explore ideas before building them.",
        image:
          "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=900&q=80",
        link: "https://www.autodesk.com/education/",
      },
    ],
  },

  learning: {
    eyebrow: "What You Will Explore",
    title: "Build Awareness of Tomorrow's Technologies",
    description:
      "Learning activities can be tailored to the audience, helping participants understand key ideas without assuming advanced technical experience.",
    items: [
      "Introduction to emerging technologies and innovation",
      "Robotics concepts, sensors and basic automation",
      "Connected devices and Internet of Things fundamentals",
      "Augmented reality and virtual reality experiences",
      "Blockchain concepts and distributed digital records",
      "Beginner-friendly quantum computing concepts",
      "How AI connects with other emerging technologies",
      "Responsible innovation, safety and future opportunities",
    ],
  },

  workshop: {
    eyebrow: "Learning by Exploring",
    title: "Make Future Technologies Easier to Experience",
    description:
      "Explore emerging technologies through interactive demonstrations, guided activities and collaborative learning tailored to students’ age groups and learning goals.",
    image:
      "https://images.unsplash.com/photo-1535378620166-273708d44e4c?auto=format&fit=crop&w=1400&q=85",
    highlights: [
      {
        title: "Smart Devices & Sensors",
        description:
          "Discover how connected devices collect data and interact with their surroundings.",
        icon: RadioTower,
      },
      {
        title: "Robotics Basics",
        description:
          "Explore how sensors, motors and control systems bring robots to life.",
        icon: Bot,
      },
      {
        title: "AR & VR Experiences",
        description:
          "Experience immersive digital worlds through augmented and virtual reality.",
        icon: Glasses,
      },
      {
        title: "Future Careers & Technology",
        description:
          "Discover how emerging technologies are shaping careers and everyday life.",
        icon: Lightbulb,
      },
    ],
  },

  applications: {
    eyebrow: "Emerging Tech in the Real World",
    title: "Where Could These Technologies Make a Difference?",
    description:
      "Emerging technologies are being explored across many fields. Discover examples of how innovation can influence services, experiences and everyday life.",
    items: [
      { title: "Healthcare", description: "Explore applications such as medical robotics, connected health devices and immersive training." },
      { title: "Education", description: "Discover interactive learning, virtual experiences and connected classroom concepts." },
      { title: "Smart Cities", description: "Understand how sensors and connected systems can support infrastructure and public services." },
      { title: "Manufacturing", description: "Explore robotics, automation and digital simulations in modern production." },
      { title: "Agriculture", description: "See how connected sensors and automated systems can support monitoring and resource use." },
      { title: "Entertainment & Media", description: "Discover immersive experiences, interactive content and new forms of digital creativity." },
    ],
  },

  outcomes: {
    eyebrow: "Learning Outcomes",
    title: "What Learners Can Take Away",
    description:
      "An introductory experience can help learners understand developing technologies, ask informed questions and identify areas they may want to explore further.",
    items: [
      { title: "Think Beyond the Present", description: "Recognize key emerging technologies and the problems they aim to address." },
      { title: "Understand Core Concepts", description: "Explain introductory ideas behind robotics, IoT and immersive technologies." },
      { title: "Evaluate Responsibly", description: "Consider the benefits, limitations and social impact of new technologies." },
      { title: "Discover New Pathways", description: "Identify areas of interest for further learning, projects and future careers." },
    ],
  },

  audience: {
    eyebrow: "Who Can Participate",
    title: "Future-Focused Learning for Curious Minds",
    description:
      "Sessions can be adapted to different age groups, experience levels and institutional goals, from introductory awareness to guided demonstrations.",
    items: [
      { title: "School Students", description: "Spark curiosity through accessible explanations, demonstrations and age-appropriate activities." },
      { title: "College Students", description: "Explore technology concepts, innovation trends and possible interdisciplinary pathways." },
      { title: "Educational Institutions", description: "Arrange awareness sessions, innovation days and customized emerging technology workshops." },
    ],
  },

  faqs: [
    { question: "What are emerging technologies?", answer: "Emerging technologies are new or rapidly developing technologies that may significantly influence how people live, work and solve problems. Their maturity and adoption can vary." },
    { question: "Which technologies are covered in the workshops?", answer: "Topics may include robotics, IoT, AR/VR, blockchain, quantum computing and advances in AI. The final selection depends on the audience and workshop objectives." },
    { question: "Do learners need prior technical knowledge?", answer: "No. Introductory sessions can explain the concepts in accessible language and use demonstrations suited to the learners' experience." },
    { question: "Will students get hands-on experience with devices?", answer: "Where equipment and setup are available, workshops may include guided demonstrations or supervised activities. The format will be confirmed during workshop planning." },
    { question: "Are all these technologies ready for everyday use?", answer: "No. Some are widely used, while others are still developing or have specialized applications. Workshops distinguish current uses from experimental and future possibilities." },
    { question: "Can an institution customize the workshop?", answer: "Yes. Institutions can share their audience, interests, available time and learning goals so the session can be planned accordingly." },
  ],
};
