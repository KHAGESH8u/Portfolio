import { ProjectItem, SkillCategory, TimelineItem, AchievementItem } from '../types';

export interface AboutData {
  title: string;
  subtitle: string;
  heading: string;
  bioParagraph1: string;
  bioParagraph2: string;
  quickFacts: {
    label: string;
    value: string;
  }[];
  focusAreas: string[];
}

export const HERO_DATA = {
  statusBadge: "ALL SYSTEMS NOMINAL // AUTONOMOUS RUNTIME ACTIVE",
  location: "GLOBAL REMOTE // RESEARCH ARCHITECTURE",
  greeting: "AUTONOMOUS AGENT // DIRECTORY 0xK",
  name: "KHAGESH",
  role: "AI & AUTONOMOUS SYSTEMS ARCHITECT // CREATIVE TECHNOLOGIST",
  tagline: "Bridging applied intelligence with scalable distributed systems. Designing high-throughput machine learning infrastructure, multimodal neural architectures, and intelligent spatial software.",
  summary: "Bridging applied intelligence with scalable distributed systems. Designing high-throughput machine learning infrastructure, multimodal neural architectures, and intelligent spatial software.",
  avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
  ctaPrimary: "INITIATE TRANSMISSION",
  ctaSecondary: "VIEW ARCHIVE",
  githubUrl: "https://github.com/KHAGESH8u",
  linkedinUrl: "https://linkedin.com",
  email: "khagesh@khagesh.dev"
};

export const ABOUT_DATA: AboutData = {
  title: "PROLOGUE // ENGINEERING PHILOSOPHY",
  subtitle: "AI & AUTONOMOUS SYSTEMS ARCHITECT",
  heading: "Artistry & Architecture",
  bioParagraph1: "I am an AI engineering student specializing in the intersection of deep learning research and production-grade software architecture. I do not just train models; I build the autonomous systems, high-performance backends, and spatial web interfaces required to deploy them in the real world.",
  bioParagraph2: "From fine-tuning multimodal architectures like SigLIP, to orchestrating containerized enterprise network simulations, my work is defined by precision, scalability, and quiet mastery.",
  quickFacts: [
    { label: "FOCUS", value: "Multimodal AI & CV" },
    { label: "DEPLOYMENTS", value: "Next.js & FastAPI" },
    { label: "INFRASTRUCTURE", value: "Docker & FRR" }
  ],
  focusAreas: [
    "Multimodal AI (SigLIP + Causal BERT)",
    "Computer Vision & U-Net Segmentation",
    "Containerized Enterprise Routing (FRR / OSPF)",
    "High-Performance WebGL & Spatial Interfaces"
  ]
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "neural-ml-systems",
    title: "NEURAL & ML SYSTEMS",
    description: "Multimodal vision-language models, convolutional segmentation pipelines, transformer fine-tuning, and reinforcement learning policy optimization.",
    iconName: "Brain",
    skills: [
      { name: "PyTorch", level: 98 },
      { name: "TensorFlow/Keras", level: 90 },
      { name: "Hugging Face", level: 96 },
      { name: "U-Net CV", level: 94 },
      { name: "SigLIP + Causal BERT", level: 97 },
      { name: "Reinforcement Learning / PPO", level: 92 }
    ]
  },
  {
    id: "spatial-frontend",
    title: "SPATIAL & FRONTEND",
    description: "GPU-accelerated 3D WebGL scenes, reactive spatial computing, interactive GLSL shaders, and ultra-high-fidelity typography hierarchies.",
    iconName: "Palette",
    skills: [
      { name: "React", level: 98 },
      { name: "Next.js", level: 96 },
      { name: "TypeScript", level: 97 },
      { name: "Tailwind CSS", level: 98 },
      { name: "Framer Motion", level: 95 },
      { name: "@react-three/fiber", level: 94 }
    ]
  },
  {
    id: "backend-distributed-infra",
    title: "BACKEND & DISTRIBUTED INFRASTRUCTURE",
    description: "High-concurrency asynchronous microservices, type-safe persistence layers, container orchestration, and virtual network topology simulation.",
    iconName: "Cloud",
    skills: [
      { name: "FastAPI", level: 97 },
      { name: "Prisma ORM", level: 94 },
      { name: "PostgreSQL", level: 93 },
      { name: "Docker", level: 95 },
      { name: "Containerlab", level: 96 },
      { name: "Free Range Routing (FRR)", level: 94 },
      { name: "Ansible", level: 90 }
    ]
  }
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "mystica-ai",
    title: "MYSTICA // APPLIED INTELLIGENCE",
    subtitle: "AI-Based Palmistry & Tarot Intelligence Platform",
    description: "An AI-based Palmistry and Tarot Intelligence platform. Engineered a FastAPI backend integrating a custom U-Net computer vision mini-service, connected to a highly interactive Next.js frontend via Prisma ORM.",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80",
    tags: ["FastAPI", "U-Net", "Next.js", "PostgreSQL"],
    metrics: [
      { label: "Vision Core", value: "Custom U-Net" },
      { label: "Architecture", value: "FastAPI Microservice" },
      { label: "Interface", value: "Next.js + Prisma" }
    ],
    githubUrl: "https://github.com/KHAGESH8u",
    liveUrl: "https://github.com/KHAGESH8u"
  },
  {
    id: "moscnet-v4",
    title: "MoScNet v4 // MULTIMODAL NEURAL ARCHITECTURE",
    subtitle: "SigLIP + Causal BERT Vision-Language Processing",
    description: "Developed and evaluated a complex multimodal AI architecture pairing SigLIP with a Causal BERT Decoder. Fine-tuned utilizing PyTorch, Hugging Face Transformers, and Seq2SeqTrainer for advanced vision-language processing.",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
    tags: ["PyTorch", "SigLIP", "Causal BERT"],
    metrics: [
      { label: "Vision Encoder", value: "SigLIP ViT" },
      { label: "Language Decoder", value: "Causal BERT" },
      { label: "Training Stack", value: "Seq2SeqTrainer" }
    ],
    githubUrl: "https://github.com/KHAGESH8u",
    liveUrl: "https://github.com/KHAGESH8u"
  },
  {
    id: "predictive-copilot",
    title: "PREDICTIVE-COPILOT // ENTERPRISE BACKBONE",
    subtitle: "Containerized Routing Protocols & Network Validation",
    description: "Phase 1 enterprise network simulation deploying containerized routing protocols. Orchestrated FRR routers (Zebra/OSPF) via Containerlab and Docker, featuring automated ping validation and infrastructure anomaly detection.",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
    tags: ["Containerlab", "Docker", "FRR", "Python"],
    metrics: [
      { label: "Network Simulation", value: "Containerlab" },
      { label: "Routing Engine", value: "FRR (Zebra/OSPF)" },
      { label: "Validation", value: "Automated Ping & Anomaly" }
    ],
    githubUrl: "https://github.com/KHAGESH8u",
    liveUrl: "https://github.com/KHAGESH8u"
  },
  {
    id: "autonomous-sec-ops",
    title: "AUTONOMOUS SEC-OPS // RL SIMULATION",
    subtitle: "AI-Driven Web Traffic Defense & Anomaly Repulsion",
    description: "An AI-driven web traffic security simulation system. Fused Isolation Forest anomaly detection with Proximal Policy Optimization (PPO) Reinforcement Learning to autonomously repulse adversarial traffic.",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80",
    tags: ["Reinforcement Learning", "PPO", "Scikit-Learn"],
    metrics: [
      { label: "Anomaly Detection", value: "Isolation Forest" },
      { label: "Defense Agent", value: "PPO Policy" },
      { label: "Execution", value: "Autonomous Repulsion" }
    ],
    githubUrl: "https://github.com/KHAGESH8u",
    liveUrl: "https://github.com/KHAGESH8u"
  }
];

export const TIMELINE_DATA: TimelineItem[] = [
  {
    id: "exp-internship-2026",
    period: "OCT 2026",
    role: "Engineering Intern // AI Intelligence Platform",
    organization: "AI Intelligence Platform Labs",
    location: "Global Remote",
    description: "Led the development of an AI-based intelligence platform, delivering custom U-Net computer vision pipelines, FastAPI microservices, and reactive full-stack interfaces.",
    type: "experience",
    highlights: [
      "Engineered end-to-end computer vision inference pipelines connected via Prisma ORM.",
      "Architected high-throughput FastAPI services with PostgreSQL backends.",
      "Shipped production-grade reactive interfaces with Next.js."
    ]
  },
  {
    id: "exp-multimodal-research",
    period: "2025 - 2026",
    role: "Multimodal AI & Autonomous Systems Researcher",
    organization: "Autonomous Systems & Neural Computing Lab",
    location: "Academic Research",
    description: "Engineered multimodal vision-language architectures combining SigLIP visual embeddings with Causal BERT decoders, and simulated multi-node enterprise network backbones with Containerlab.",
    type: "experience",
    highlights: [
      "Fine-tuned vision-language models with PyTorch, Hugging Face, and Seq2SeqTrainer.",
      "Orchestrated containerized FRR Zebra/OSPF routers with automated verification.",
      "Developed autonomous security systems fusing Isolation Forests with PPO RL."
    ]
  },
  {
    id: "edu-ai-engineering",
    period: "2024 - 2028 (IN PROGRESS)",
    role: "Undergraduate AI & Systems Engineering Student",
    organization: "School of Computing & Artificial Intelligence",
    location: "Campus & Research Labs",
    description: "Specializing in the intersection of deep learning research, distributed systems architecture, and spatial computing.",
    type: "education",
    highlights: [
      "Deep focus on Transformer models, Computer Vision, and Reinforcement Learning.",
      "Practical mastery of FastAPI, Next.js, Docker, Linux, and WebGL architectures."
    ]
  }
];

export const ACHIEVEMENTS_DATA: AchievementItem[] = [
  {
    id: "ach-1",
    title: "AI Intelligence Platform Leadership",
    organization: "Engineering Internship (Oct 2026)",
    year: "2026",
    description: "Spearheaded the engineering of an AI-based intelligence platform from deep learning inference to full-stack deployment.",
    badge: "Engineering Lead"
  },
  {
    id: "ach-2",
    title: "Multimodal Vision-Language Innovation",
    organization: "Deep Learning Research",
    year: "2026",
    description: "Successfully evaluated SigLIP vision encoding coupled with Causal BERT decoding for generative multimodal sequence prediction.",
    badge: "Multimodal AI"
  },
  {
    id: "ach-3",
    title: "Enterprise Network Backbone Simulation",
    organization: "Predictive-Copilot Project",
    year: "2025",
    description: "Engineered multi-node routing topologies using Containerlab, FRR Zebra, and OSPF protocol verification.",
    badge: "Network Architecture"
  },
  {
    id: "ach-4",
    title: "Autonomous Sec-Ops Simulation",
    organization: "Cyber-Security Lab",
    year: "2025",
    description: "Integrated Isolation Forest anomaly detection with Proximal Policy Optimization (PPO) reinforcement learning.",
    badge: "RL Security"
  }
];
