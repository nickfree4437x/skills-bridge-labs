import {
  ShieldAlert,
  ScanEye,
  LockKeyhole,
  ShieldCheck,
  Fingerprint,
  Network,
  Bug,
  Smartphone,
  Globe,
  KeyRound,
  Eye,
  FileSearch,
  Users,
  type LucideIcon,
} from "lucide-react";

export type CyberCard = {
  title: string;
  description: string;
  icon: LucideIcon;
  topics: string[];
};

export type CyberThreatCard = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const cyberSecurityDomain = {

  overview: {
      title: "Stay Safe in the Digital World",
      description:
        "Discover how cybersecurity protects our devices, personal information and digital activities while helping us stay safe and make responsible decisions online.",

      concepts: [
        {
          title: "Cybersecurity Fundamentals",
          description:
            "Learn what cybersecurity means, why digital information needs protection and how essential security practices help keep devices, systems and personal data safe from potential risks.",
          link: "https://www.cisa.gov/secure-our-world",
        },
        {
          title: "Online Safety & Digital Privacy",
          description:
            "Understand how to protect personal information, maintain online privacy and develop safer digital habits while using websites, social media and other online platforms.",
          link: "https://staysafeonline.org/",
        },
        {
          title: "Common Cyber Threats",
          description:
            "Explore common online threats such as phishing, malware, scams and security weaknesses, and understand how they can affect individuals, personal information and organizations.",
          link: "https://www.cisa.gov/secure-our-world/recognize-and-report-phishing",
        },
        {
          title: "Password Security & Authentication",
          description:
            "Discover the importance of strong passwords, multi-factor authentication and secure login practices in protecting personal accounts, sensitive information and digital identities.",
          link: "https://support.google.com/accounts/answer/185839",
        },
        {
          title: "Network & Device Security",
          description:
            "Explore how networks, computers and mobile devices are protected through security settings, safe connections, regular updates and essential practices for everyday digital safety.",
          link: "https://www.cisa.gov/secure-our-world/secure-your-home",
        },
        {
          title: "Ethical Hacking & Responsible Security",
          description:
            "Understand the basics of ethical hacking, responsible vulnerability testing and how security professionals identify potential weaknesses to help protect digital systems and prevent security risks.",
          link: "https://owasp.org/www-project-top-ten/",
        },
      ],
  },
  
  topics: {
    title: "Key Areas of Cybersecurity",
    description:
      "Discover the concepts and practices that help keep devices, accounts, networks and information more secure.",

    items: [
      {
        title: "Cybersecurity Fundamentals",
        description:
          "Understand core security principles, common terminology and why digital protection matters.",
        icon: ShieldCheck,
        topics: ["Security Principles", "Threat Awareness", "Data Protection"],
      },
      {
        title: "Network Security",
        description:
          "Explore how networks communicate and the basic practices used to protect them.",
        icon: Network,
        topics: ["Networks", "Firewalls", "Secure Connections", "Monitoring"],
      },
      {
        title: "Ethical Hacking Concepts",
        description:
          "Learn how authorized security testing helps identify weaknesses and improve protection.",
        icon: Bug,
        topics: ["Penetration Testing", "Vulnerabilities", "Security Testing"],
      },
      {
        title: "Digital Privacy",
        description:
          "Understand personal data, privacy settings, permissions and responsible information sharing.",
        icon: Eye,
        topics: ["Personal Data", "Privacy Settings", "Permissions"],
      },
      {
        title: "Identity & Access Security",
        description:
          "Explore passwords, multi-factor authentication and ways to protect digital accounts.",
        icon: Fingerprint,
        topics: ["Passwords", "MFA", "Authentication", "Access Control"],
      },
      {
        title: "Web & Application Security",
        description:
          "Discover common website and application risks and the importance of secure development.",
        icon: Globe,
        topics: ["OWASP", "Web Security", "Secure Coding", "Vulnerabilities"],
      },
    ] as CyberCard[],
  },

  tools: {
  title: "Get Familiar with Security Tools",
  description:
    "Explore useful tools and practices that help understand, monitor and improve digital security.",
  items: [
    {
      name: "Wireshark",
      detail: "Network traffic analysis and learning how data moves across networks.",
      link: "https://www.wireshark.org/",
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80",
    },
    {
      name: "OWASP Resources",
      detail: "Learning resources for understanding web application security concepts.",
      link: "https://owasp.org/",
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80",
    },
    {
      name: "Linux Command Line",
      detail: "Build familiarity with terminal basics and system-level concepts.",
      link: "https://ubuntu.com/tutorials/command-line-for-beginners",
      image: "https://images.unsplash.com/photo-1629654297299-c8506221ca97?auto=format&fit=crop&w=900&q=80",
    },
    {
      name: "Password Managers",
      detail: "Understand safer password creation, storage and account hygiene.",
      link: "https://bitwarden.com/",
      image: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&w=900&q=80",
    },
  ],
  },

  threats: {
    title: "Recognize Common Online Threats",
    description:
      "Build confidence to spot suspicious activity, question unexpected requests and follow safer digital habits.",
    items: [
      { title: "Phishing & Scams", description: "Recognize deceptive emails, messages, links and websites.", icon: FileSearch },
      { title: "Malware Awareness", description: "Understand malicious software and how unsafe downloads can put devices at risk.", icon: Bug },
      { title: "Weak Passwords", description: "Learn why reused or easy-to-guess passwords make accounts vulnerable.", icon: KeyRound },
      { title: "Social Engineering", description: "Identify manipulation tactics that try to trick people into sharing information.", icon: Users },
      { title: "Unsafe Networks", description: "Understand the risks of unknown networks and careless connections.", icon: Network },
      { title: "Device & App Risks", description: "Explore updates, app permissions and basic device protection.", icon: Smartphone },
    ] as CyberCard[],
  },

  learning: {
    eyebrow: "What You Will Explore",
    title: "Learn the Foundations of Responsible Cybersecurity",
    description:
      "Workshop activities introduce security concepts in a guided and responsible environment.",
    items: [
      "Cybersecurity basics and the importance of digital safety",
      "Online privacy, personal data and safe browsing",
      "Password security and multi-factor authentication",
      "Phishing, scams and social engineering awareness",
      "Network and web security fundamentals",
      "Ethical hacking principles and authorized testing",
      "Responsible disclosure and digital ethics",
      "Emerging opportunities in cybersecurity",
    ],
  },

  workshop: {
  title: "Learn Cybersecurity Through Practical Activities.",
  description:
    "Explore cybersecurity through guided demonstrations, safe scenarios and hands-on activities that make digital security easier to understand.",
  image:
    "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1400&q=85",

  highlights: [
    {
      title: "Digital Threat Awareness",
      description:
        "Explore common digital threats through guided demonstrations.",
      icon: ShieldAlert,
    },
    {
      title: "Phishing Detection",
      description:
        "Identify phishing attempts, suspicious messages and online scams.",
      icon: ScanEye,
    },
    {
      title: "Password Security",
      description:
        "Practice strong password habits and understand account protection.",
      icon: KeyRound,
    },
    {
      title: "Privacy Awareness",
      description:
        "Discover safer ways to manage personal information and privacy.",
      icon: LockKeyhole,
    },
  ],
  },

  outcomes: {
    title: "What Learners Can Take Away",
    description:
      "Build awareness of digital risks, cybersecurity basics and safer technology practices through guided learning.",

    items: [
      {
        title: "Think Critically Online",
        description:
          "Question suspicious links, messages and unexpected requests.",
      },
      {
        title: "Protect Digital Accounts",
        description:
          "Apply stronger password and authentication practices.",
      },
      {
        title: "Understand Security Basics",
        description:
          "Explain fundamental cybersecurity concepts in simple terms.",
      },
      {
        title: "Recognize Common Threats",
        description:
          "Identify phishing attempts, online scams and potential digital risks.",
      },
      {
        title: "Build Privacy Awareness",
        description:
          "Understand personal data protection, privacy settings and safe sharing.",
      },
      {
        title: "Practice Digital Responsibility",
        description:
          "Recognize the importance of permission, privacy and ethical conduct.",
      },
    ],
  },

  audience: {
    eyebrow: "Who Can Participate",
    title: "Cybersecurity Learning for Curious Minds",
    description:
      "Sessions can be adapted to different age groups, experience levels and institutional learning goals.",
    items: [
      { title: "School Students", description: "Build foundational digital awareness and safer online habits." },
      { title: "College Students", description: "Explore cybersecurity concepts and possible technology career pathways." },
      { title: "Educational Institutions", description: "Arrange awareness sessions and introductory workshops for learners." },
    ],
  },

  faqs: [
    {
      question: "Do I need prior cybersecurity knowledge?",
      answer:
        "No. Introductory sessions can start with the basics and gradually introduce more technical concepts based on the audience.",
    },
    {
      question: "Are the workshops suitable for school students?",
      answer:
        "Yes. Activities and explanations can be adapted to the learners' age, experience and institutional requirements.",
    },
    {
      question: "Will learners practice ethical hacking?",
      answer:
        "Where included, demonstrations focus on authorized, controlled learning environments and responsible security principles. No testing of real systems without permission is part of the learning approach.",
    },
    {
      question: "Which tools will be covered?",
      answer:
        "Tools depend on the workshop level, learning objectives and available setup. Examples may include network analysis and security learning resources.",
    },
    {
      question: "Can an institution request a customized session?",
      answer:
        "Yes. Institutions can share their audience, objectives and preferred format so the session can be planned accordingly.",
    },
    {
      question: "Will learners receive hands-on experience?",
      answer:
        "Yes. Depending on the session, learners can participate in guided demonstrations, interactive activities and safe cybersecurity exercises.",
    },
  ],
};
