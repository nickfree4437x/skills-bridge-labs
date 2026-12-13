import {
  BarChart3,
  Database,
  ChartNoAxesCombined,
  Search,
  Brain,
  BrainCircuit,
  Calculator,
  Table2,
  Table,
  Sprout,
  Presentation,
  Workflow,
  GraduationCap,
  BriefcaseBusiness,
  Lightbulb,
  type LucideIcon,
  TrafficCone,
  HeartPulse,
  School,
  BookOpen,
} from "lucide-react";

export type DSCard = {
  title: string;
  description: string;
  icon: LucideIcon;
  topics: string[];
};

export const dataScienceDomain = {
  
  
  overview: {
    title: "Exploring Data Science & Analytics",
    description:
      "Discover how data science and analytics uncover insights, identify patterns and support smarter, data-driven decisions.",
    concepts: [
      {
        number: "01",
        title: "Data Fundamentals",
        description:
          "Understand what data is, explore different data types and sources, and discover how data is collected, organized and managed in everyday life and modern businesses.",
        icon: Database,
        link: "https://www.ibm.com/think/topics/data-management",
      },
      {
        number: "02",
        title: "Data Collection & Preparation",
        description:
          "Learn how data is gathered, cleaned, organized and prepared for analysis. Discover why accurate and well-structured data is essential for meaningful results.",
        icon: Workflow,
        link: "https://www.ibm.com/think/topics/data-preparation",
      },
      {
        number: "03",
        title: "Data Analysis & Statistics",
        description:
          "Explore how data is examined using analytical and statistical methods to identify patterns, understand trends, answer questions and uncover useful insights.",
        icon: Search,
        link: "https://www.ibm.com/think/topics/data-analysis",
      },
      {
        number: "04",
        title: "Data Visualization",
        description:
          "Discover how charts, graphs and dashboards transform complex information into clear visual insights that make data easier to understand and communicate.",
        icon: ChartNoAxesCombined,
        link: "https://www.tableau.com/learn/articles/data-visualization",
      },
      {
        number: "05",
        title: "Databases & SQL",
        description:
          "Understand how databases store and organize information, and explore SQL queries to retrieve, filter and manage structured data efficiently.",
        icon: Table,
        link: "https://www.w3schools.com/sql/",
      },
      {
        number: "06",
        title: "Machine Learning",
        description:
          "Learn how computers use data and algorithms to recognize patterns, make predictions and improve their performance through different learning methods.",
        icon: Brain,
        link: "https://www.ibm.com/think/topics/machine-learning",
      },
      {
        number: "07",
        title: "Data-Driven Decision Making",
        description:
          "Discover how data insights help individuals and organizations evaluate opportunities, solve real-world problems and make informed decisions.",
        icon: Lightbulb,
        link: "https://www.ibm.com/think/topics/data-driven-decision-making",
      },
    ],
  },

  fields: {
  title: "Core Disciplines of Data Science & Analytics",
  description:
    "Understand the key disciplines behind data analysis, visualization and intelligent decision-making.",
  items: [
    {
      title: "Data Analytics",
      description:
        "Explore datasets, examine information and identify patterns to understand trends, answer questions and uncover meaningful insights.",
      icon: BarChart3,
      topics: [
        "Exploratory Data Analysis",
        "Data Interpretation",
        "Trend Analysis",
        "Data-Driven Insights",
      ],
    },
    {
      title: "Data Visualization",
      description:
        "Learn how charts, graphs and interactive dashboards turn complex datasets into clear visual representations that make insights easier to understand and communicate.",
      icon: ChartNoAxesCombined,
      topics: [
        "Charts & Graphs",
        "Interactive Dashboards",
        "Visual Storytelling",
        "Data Reporting",
      ],
    },
    {
      title: "Statistics & Probability",
      description:
        "Understand how statistical methods and probability help summarize information, compare results, identify relationships and reason about uncertainty in data.",
      icon: Calculator,
      topics: [
        "Descriptive Statistics",
        "Probability Basics",
        "Data Distribution",
        "Statistical Reasoning",
      ],
    },
    {
      title: "Data Management",
      description:
        "Discover how data is collected, cleaned, organized and stored, and why reliable data management is essential for accurate analysis and meaningful results.",
      icon: Database,
      topics: [
        "Data Collection",
        "Data Cleaning",
        "Database Fundamentals",
        "Data Preparation",
      ],
    },
    {
      title: "Machine Learning",
      description:
        "Get introduced to how algorithms use data to recognize patterns, make predictions and support intelligent solutions to real-world problems.",
      icon: BrainCircuit,
      topics: [
        "Machine Learning Basics",
        "Supervised Learning",
        "Unsupervised Learning",
        "Predictive Models",
      ],
    },
    {
      title: "Business Intelligence",
      description:
        "Explore how organizations use reports, dashboards and performance metrics to monitor business activities, understand results and make informed decisions.",
      icon: Table2,
      topics: [
        "Business Reporting",
        "KPI Monitoring",
        "Dashboard Development",
        "Performance Analysis",
      ],
    },
  ] as DSCard[],
  },

  tools: {
    title: "Essential Tools for Data Science & Analytics",
    description:
      "Get familiar with popular tools used to organize, analyze and visualize data.",

    items: [
      {
        name: "Microsoft Excel",
        role: "Spreadsheet & Data Analysis",
        detail:
          "Organize datasets, use formulas and functions, create charts and perform essential data analysis using spreadsheets.",
        image: "/images/tools/excel.jpg",
        link: "https://res.cloudinary.com/zhwlhmt4/image/upload/v1797002567/excel.jpg",
      },
      {
        name: "Python",
        role: "Programming & Data Analysis",
        detail:
          "Work with datasets, automate data tasks and explore programming techniques used in data science and machine learning.",
        image: "https://res.cloudinary.com/zhwlhmt4/image/upload/v1797002595/python.jpgg",
        link: "https://www.python.org/",
      },
      {
        name: "Power BI",
        role: "Business Intelligence",
        detail:
          "Transform data into interactive dashboards and visual reports that communicate trends, performance and useful insights.",
        image: "/images/tools/power-bi.jpg",
        link: "https://res.cloudinary.com/zhwlhmt4/image/upload/v1797002624/power-bi.jpg",
      },
      {
        name: "SQL",
        role: "Database Management",
        detail:
          "Retrieve, filter and organize structured information from databases using SQL queries and relational database concepts.",
        image: "https://res.cloudinary.com/zhwlhmt4/image/upload/v1797002647/sql.jpg",
        link: "https://www.w3schools.com/sql/",
      },
    ],
  },

  process: {
    title: "The Journey from Data to Insights",
    description:
      "Understand how data is collected, analyzed and transformed into meaningful insights that support better decisions.",

    steps: [
      {
        number: "01",
        title: "Define the Problem",
        description:
          "Identify the question or problem you want to solve and determine what information is needed to find an answer.",
      },
      {
        number: "02",
        title: "Collect & Prepare Data",
        description:
          "Gather relevant information, organize datasets and prepare the data by cleaning and structuring it for analysis.",
      },
      {
        number: "03",
        title: "Analyze & Visualize",
        description:
          "Explore data, identify patterns and trends, and communicate findings through charts, dashboards and visual representations.",
      },
      {
        number: "04",
        title: "Make Informed Decisions",
        description:
          "Interpret the findings and use meaningful insights to develop recommendations, solve problems and guide the next steps.",
      },
    ],
  },

  learning: {
    eyebrow: "What You Will Explore",
    title: "Build a Foundation in Data Thinking",
    description:
      "Learning activities can be adapted to introduce core concepts in a clear, practical and beginner-friendly way.",
    items: [
      "Introduction to data science and analytics",
      "Types of data and basic data collection",
      "Working with spreadsheets and structured datasets",
      "Data cleaning, sorting and organization",
      "Basic statistics and interpreting results",
      "Creating charts, graphs and simple dashboards",
      "Introduction to Python, SQL or analytics tools",
      "Understanding machine learning and responsible data use",
    ],
  },

  workshop: {
    eyebrow: "Learning by Doing",
    title: "Experience Data Science Through Practical Learning",
    description:
      "Explore data through guided activities, hands-on analysis and visualizations. Learn how to discover patterns, interpret information and communicate meaningful insights.",

    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=85",

    highlights: [
      {
        title: "Explore Real-World Data",
        description:
          "Explore sample datasets to identify patterns, trends and useful insights.",
        icon: Database,
      },
      {
        title: "Prepare & Analyze Information",
        description:
          "Organize datasets, analyze values and interpret information to answer questions.",
        icon: Search,
      },
      {
        title: "Create Data Visualizations",
        description:
          "Create charts and visual summaries to communicate data insights clearly.",
        icon: ChartNoAxesCombined,
      },
      {
        title: "Present Your Insights",
        description:
          "Share your findings and communicate meaningful data insights with confidence.",
        icon: Presentation,
      },
    ],
  },

  
  applications: {
    title: "Where Are Data Science & Analytics Used?",
    description:
      "Discover how data helps industries understand challenges, improve services and make informed decisions.",

    items: [
      {
        title: "Healthcare",
        description:
          "Use data to support medical research, resource planning and better-informed healthcare decisions.",
        icon: HeartPulse,
      },
      {
        title: "Education",
        description:
          "Analyze learning patterns to understand student progress and improve educational planning.",
        icon: GraduationCap,
      },
      {
        title: "Business & Finance",
        description:
          "Analyze business performance, customer behavior and financial trends to guide decisions.",
        icon: BriefcaseBusiness,
      },
      {
        title: "Agriculture",
        description:
          "Use weather, soil and crop data to understand farming conditions and improve agricultural decisions.",
        icon: Sprout,
      },
      {
        title: "Transportation",
        description:
          "Analyze traffic patterns, routes and mobility data to support smarter transportation planning.",
        icon: TrafficCone,
      },
      {
        title: "Sports & Media",
        description:
          "Use statistics to understand player performance, audience interests and engagement trends.",
        icon: ChartNoAxesCombined,
      },
    ],
  },

  outcomes: {
    eyebrow: "Learning Outcomes",
    title: "What Learners Can Take Away",
    description:
      "An introductory experience can help participants build confidence in exploring information, asking questions and communicating what they find.",
    items: [
      { title: "Think With Data", description: "Ask clearer questions and recognize how data can help answer them." },
      { title: "Explore Information", description: "Understand basic ways to organize, examine and interpret datasets." },
      { title: "Communicate Insights", description: "Use charts and simple visual summaries to explain findings." },
      { title: "Discover Future Pathways", description: "Build awareness of data-related technologies, roles and learning opportunities." },
    ],
  },

  audiences: {
    title: "Learning Opportunities for Every Stage.",
    description:
      "Sessions can be adapted to the audience, experience level and learning goals of each group.",

    items: [
      {
        title: "School Students",
        description:
          "Discover data through accessible examples, visual activities and foundational concepts.",
        icon: GraduationCap,
      },
      {
        title: "College Students",
        description:
          "Explore analytical thinking, practical tools and career pathways in data-focused fields.",
        icon: BookOpen,
      },
      {
        title: "Educational Institutions",
        description:
          "Arrange introductory sessions and practical workshops aligned with institutional learning objectives.",
        icon: School,
      },
    ],
  },

  faqs: [
    { question: "Do I need prior programming knowledge?", answer: "No. Beginner sessions can start with data concepts and simple activities before introducing programming where appropriate." },
    { question: "Is Data Science the same as Data Analytics?", answer: "They are closely related but not identical. Data analytics often focuses on examining data to answer specific questions, while data science can also include statistical modeling, programming and machine learning." },
    { question: "Which tools are covered in the workshops?", answer: "Tool selection depends on the audience and session objectives. Examples may include spreadsheets, Python, SQL and data visualization platforms." },
    { question: "Are these workshops suitable for school students?", answer: "Yes. The content and activities can be adjusted to suit learners' age, experience and curriculum context." },
    { question: "Can an institution request a customized workshop?", answer: "Yes. Institutions can share their audience, learning goals and preferred format so a suitable session can be planned." },
  ],
};
