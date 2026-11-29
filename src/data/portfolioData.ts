import { ProjectItem, SkillCategory, TimelineItem, AchievementItem } from '../types';

export interface AboutData {
  title: string;
  subtitle: string;
  heading: string;
  fullName: string;
  bioParagraph1: string;
  bioParagraph2: string;
  bioParagraph3: string;
  quickFacts: {
    label: string;
    value: string;
  }[];
  focusAreas: string[];
}

export const HERO_DATA = {
  statusBadge: "ALL SYSTEMS NOMINAL",
  location: "Kalyan, Maharashtra, India",
  greeting: "AI & DATA SCIENCE UNDERGRADUATE",
  name: "Khagesh Gajarushi",
  fullName: "Khagesh Milind Gajarushi",
  role: "Artificial Intelligence & Data Science Undergraduate",
  tagline: "Building AI-driven web and mobile applications, scalable microservices, and custom machine learning pipelines.",
  summary: "Building AI-driven web and mobile applications, scalable microservices, and custom machine learning pipelines.",
  avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
  ctaPrimary: "INITIATE TRANSMISSION",
  ctaSecondary: "VIEW ARCHIVE",
  githubUrl: "https://github.com/KHAGESH8u",
  linkedinUrl: "https://linkedin.com/in/khagesh-gajarushi",
  email: "khageshgajarushi@gmail.com",
  phone: "+91 9004625725"
};

export const ABOUT_DATA: AboutData = {
  title: "PROFILE",
  subtitle: "Artificial Intelligence & Data Science Undergraduate",
  heading: "About Me",
  fullName: "Khagesh Milind Gajarushi",
  bioParagraph1: "Artificial Intelligence and Data Science undergraduate (B.E. at Datta Meghe College of Engineering) specializing in building AI-driven web, mobile, and desktop applications with Python, FastAPI, React/Next.js, and Java.",
  bioParagraph2: "Proven leadership guiding a nine-member engineering team during the Infosys Springboard internship to deliver an AI-powered recommendation platform, handling full-stack integration, testing workflows, and technical documentation.",
  bioParagraph3: "Focused on designing scalable microservices, custom U-Net computer vision pipelines, and AI-powered security systems that bridge machine learning research with production software.",
  quickFacts: [
    { label: "CORE COMPETENCIES", value: "OOP, Data Structures, REST APIs, Microservices, Computer Vision" },
    { label: "AREAS OF INTEREST", value: "Cyber Security, Cloud Computing, Open Source, Hackathons" },
    { label: "SOFT SKILLS", value: "Leadership, Team Working, Problem Solving, Communication, Adaptability, Analytical Thinking" }
  ],
  focusAreas: [
    "OOP",
    "Data Structures",
    "REST APIs",
    "Microservices",
    "Computer Vision",
    "Cyber Security",
    "Cloud Computing",
    "Open Source",
    "Hackathons"
  ]
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "languages-databases",
    title: "LANGUAGES & DATABASES",
    description: "Core programming languages and relational/cloud persistence engines for high-reliability software systems.",
    tag: "FOUNDATION // DATA",
    highlight: "Python, Java & SQL Systems",
    footerBadge: "Core Stack",
    iconName: "Database",
    skills: [
      { name: "Python", level: 95 },
      { name: "Java", level: 90 },
      { name: "SQL", level: 90 },
      { name: "MySQL", level: 88 },
      { name: "SQLite", level: 90 },
      { name: "Supabase", level: 88 }
    ]
  },
  {
    id: "frameworks-ml",
    title: "FRAMEWORKS & MACHINE LEARNING",
    description: "Full-stack web and mobile application frameworks paired with deep learning and predictive modeling libraries.",
    tag: "FULL-STACK // ML",
    highlight: "FastAPI, Next.js & TensorFlow",
    footerBadge: "AI Applications",
    iconName: "Brain",
    skills: [
      { name: "React", level: 94 },
      { name: "Next.js", level: 92 },
      { name: "Node.js", level: 88 },
      { name: "FastAPI", level: 94 },
      { name: "Flask", level: 88 },
      { name: "TensorFlow", level: 90 },
      { name: "Keras", level: 90 },
      { name: "Scikit-learn", level: 91 },
      { name: "React Native", level: 87 }
    ]
  },
  {
    id: "devops-tools",
    title: "DEVOPS & TOOLS",
    description: "Version control, containerization, continuous integration pipelines, and Unix-based development environments.",
    tag: "WORKFLOW // INFRA",
    highlight: "Docker, Jenkins & Linux",
    footerBadge: "CI/CD Ready",
    iconName: "Cloud",
    skills: [
      { name: "Git", level: 94 },
      { name: "Docker", level: 90 },
      { name: "Jenkins", level: 84 },
      { name: "Linux (WSL)", level: 91 }
    ]
  },
  {
    id: "core-engineering",
    title: "CORE ENGINEERING",
    description: "Fundamental software architecture patterns, algorithmic problem solving, and applied computer vision workflows.",
    tag: "ARCHITECTURE // CS",
    highlight: "Microservices & Computer Vision",
    footerBadge: "Systems Design",
    iconName: "Cpu",
    skills: [
      { name: "OOP", level: 94 },
      { name: "Data Structures", level: 92 },
      { name: "REST APIs", level: 95 },
      { name: "Microservices", level: 90 },
      { name: "Computer Vision", level: 91 }
    ]
  }
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "mystica",
    title: "Mystica — Palmistry & Tarot AI",
    subtitle: "FULL-STACK",
    description: "Engineered a full-stack platform providing automated palm and tarot readings from user-uploaded images. Trained a custom U-Net computer vision model to extract specific palm features. Integrated the AI pipeline with a FastAPI backend and Next.js frontend.",
    image: "https://images.unsplash.com/photo-1565492206137-0797f1ca6dc6?auto=format&fit=crop&w=1200&q=80",
    tags: ["Python", "FastAPI", "Next.js", "Keras"],
    metrics: [
      { label: "Vision Model", value: "Custom U-Net" },
      { label: "Backend API", value: "FastAPI" },
      { label: "Frontend", value: "Next.js" }
    ],
    githubUrl: "https://github.com/KHAGESH8u/Mystica---An-AI-based-Palmistry-and-Tarot-Intelligence-Platform",
    liveUrl: "https://palmistry-tarot-intelligence-platfo-seven.vercel.app"
  },
  {
    id: "tracezero",
    title: "TraceZero — Sanitization Engine",
    subtitle: "DESKTOP APP",
    description: "Developed an application to identify and remove hidden metadata from files. Implemented GUI and CLI interfaces. Automated report generation, file scanning, and folder-monitoring workflows.",
    image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=1200&q=80",
    tags: ["Java", "JavaFX"],
    metrics: [
      { label: "Interface", value: "CLI & GUI" },
      { label: "Runtime", value: "Java / JavaFX" },
      { label: "Workflow", value: "Auto-Sanitize" }
    ],
    githubUrl: "https://github.com/KHAGESH8u/TraceZero",
    liveUrl: undefined
  },
  {
    id: "safeflow",
    title: "SafeFlow — Hybrid AI WAF",
    subtitle: "MICROSERVICES",
    description: "Built an AI-powered web application firewall for anomaly detection and network traffic analysis. Designed a modular microservice architecture and a real-time monitoring dashboard.",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80",
    tags: ["Python", "Node.js", "React", "SQLite"],
    metrics: [
      { label: "Detection", value: "Anomaly Engine" },
      { label: "Architecture", value: "Microservices" },
      { label: "Monitoring", value: "Live Dashboard" }
    ],
    githubUrl: "https://github.com/KHAGESH8u/SafeFlow",
    liveUrl: undefined
  },
  {
    id: "feargo",
    title: "FearGo — Student Platform",
    subtitle: "MOBILE APP",
    description: "Developed a six-screen mobile application for anonymous student-teacher communication. Implemented authentication, role-based access control, polling, and reporting.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1200&q=80",
    tags: ["React Native", "Expo", "Supabase"],
    metrics: [
      { label: "Access", value: "Role-Based Auth" },
      { label: "Scope", value: "6-Screen App" },
      { label: "Backend", value: "Supabase" }
    ],
    githubUrl: "https://github.com/KHAGESH8u/FEARGO",
    liveUrl: undefined
  }
];

export const TIMELINE_DATA: TimelineItem[] = [
  {
    id: "exp-infosys-springboard",
    period: "JUL - OCT 2026",
    role: "Internship Team Leader",
    organization: "Infosys Springboard",
    location: "Remote",
    description: "Collaborated with a nine-member team to develop an AI-powered recommendation platform. Handled cross-functional feature development, testing workflows, debugging, and technical documentation.",
    type: "experience",
    highlights: [
      "Led a nine-member team building an AI-powered recommendation platform.",
      "Managed cross-functional feature development, testing workflows, debugging, and documentation.",
      "Selected to present the final project in an internal presentation to company officials."
    ]
  },
  {
    id: "edu-be-aids",
    period: "2023 - 2027",
    role: "B.E. in AI & Data Science",
    organization: "Datta Meghe College of Engineering, Navi Mumbai",
    location: "Navi Mumbai",
    description: "Undergraduate engineering degree focused on artificial intelligence, data science, machine learning pipelines, and scalable software systems.",
    type: "education",
    highlights: [
      "CGPA: 8.5",
      "Core focus in AI, Data Science, Microservices, and Computer Vision."
    ]
  },
  {
    id: "edu-hsc",
    period: "2021 - 2023",
    role: "Higher Secondary Certificate (HSC)",
    organization: "B. K. Birla College, Kalyan",
    location: "Kalyan",
    description: "Completed higher secondary education in Science stream.",
    type: "education",
    highlights: [
      "Score: 67.0%"
    ]
  },
  {
    id: "edu-ssc",
    period: "2021",
    role: "Secondary School Certificate (SSC)",
    organization: "C.R.M. Oak Highschool, Kalyan",
    location: "Kalyan",
    description: "Completed secondary school education with distinction.",
    type: "education",
    highlights: [
      "Score: 91.6%"
    ]
  }
];

export const ACHIEVEMENTS_DATA: AchievementItem[] = [
  {
    id: "ach-hackathon",
    title: "1st Place Winner — College Hackathon",
    organization: "College Hackathon",
    year: "Winner",
    description: "Architected and developed an AI-based study planner application.",
    badge: "1st Place"
  },
  {
    id: "ach-nptel",
    title: "NPTEL Certifications",
    organization: "NPTEL",
    year: "Certified",
    description: "NPTEL Data Structures and Algorithms, NPTEL Cloud Computing.",
    badge: "Certifications"
  },
  {
    id: "ach-tensorflow",
    title: "Google & Eduskills TensorFlow Internship",
    organization: "Google & Eduskills",
    year: "Training",
    description: "Completed structured machine learning and deep learning training with TensorFlow.",
    badge: "Training"
  }
];
