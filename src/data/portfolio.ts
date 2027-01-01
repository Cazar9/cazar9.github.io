export type ShardId =
  | "overview"
  | "projects"
  | "timeline"
  | "arsenal"
  | "academy"
  | "comms"
  | "breach";

export interface ShardMeta {
  id: ShardId;
  code: string;
  title: string;
  subtitle: string;
  accent: "yellow" | "cyan" | "coral";
  hotkey: string;
}

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  timeframe: string;
  role: string;
  summary: string;
  highlights: string[];
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
  emblem: "core" | "vision" | "nlp" | "module";
}

export interface JourneyNode {
  id: string;
  date: string;
  title: string;
  organization: string;
  role: string;
  summary: string;
  highlights: string[];
  tags: string[];
}

export interface SkillItem {
  name: string;
  level: number;
  note?: string;
}

export interface SkillCategory {
  id: string;
  label: string;
  skills: SkillItem[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  gpa: string;
  ects: string;
  highlight: string;
  completedCoursework: string[];
  inProgressCoursework: string[];
  plannedCoursework: string[];
}

export interface HonourItem {
  id: string;
  title: string;
  year: string;
  detail: string;
}

export interface LanguageItem {
  name: string;
  proficiency: string;
  detail: string;
}

export interface BreachDaemon {
  id: string;
  code: string;
  title: string;
  reward: string;
  sequence: string[];
}

export interface PortfolioData {
  identity: {
    handle: string;
    name: string;
    shortRole: string;
    location: string;
    email: string;
    linkedin: string;
    github: string;
    cvUrl: string;
    tagline: string;
  };
  about: {
    classTitle: string;
    university: string;
    summary: string;
    researchInterests: string[];
    researchNotes: Record<string, string>;
    stats: { label: string; value: number }[];
  };
  projects: ProjectItem[];
  journey: JourneyNode[];
  skillCategories: SkillCategory[];
  education: EducationItem[];
  honours: HonourItem[];
  languages: LanguageItem[];
  breachDaemons: BreachDaemon[];
}

export const SHARDS: ShardMeta[] = [
  {
    id: "overview",
    code: "SHARD_01",
    title: "OVERVIEW",
    subtitle: "Dossier & Research Focus",
    accent: "yellow",
    hotkey: "1",
  },
  {
    id: "projects",
    code: "SHARD_02",
    title: "PROJECTS",
    subtitle: "Builds & Autodiff Lab",
    accent: "cyan",
    hotkey: "2",
  },
  {
    id: "timeline",
    code: "SHARD_03",
    title: "TIMELINE",
    subtitle: "Neural Trace Milestones",
    accent: "yellow",
    hotkey: "3",
  },
  {
    id: "arsenal",
    code: "SHARD_04",
    title: "ARSENAL",
    subtitle: "Languages, ML & Tools",
    accent: "cyan",
    hotkey: "4",
  },
  {
    id: "academy",
    code: "SHARD_05",
    title: "ACADEMY",
    subtitle: "GTU, Honours & Languages",
    accent: "yellow",
    hotkey: "5",
  },
  {
    id: "comms",
    code: "SHARD_06",
    title: "COMMS",
    subtitle: "Direct Uplink & Links",
    accent: "cyan",
    hotkey: "6",
  },
  {
    id: "breach",
    code: "SHARD_07",
    title: "BREACH",
    subtitle: "Hex Matrix Protocol",
    accent: "coral",
    hotkey: "7",
  },
];

/**
 * Single source of truth for both CAZAR_OS Data Shards
 * and the printable recruiter-friendly Quick Dossier (CV).
 */
export const portfolio: PortfolioData = {
  identity: {
    handle: "CAZAR_OS // v2.077",
    name: "Taha Utkan Özbay",
    shortRole: "Computer Engineering @ GTU · ML & Systems",
    location: "Istanbul, Türkiye",
    email: "cazar3414@gmail.com",
    linkedin: "https://linkedin.com/in/taha-utkan-ozbay",
    github: "https://github.com/Cazar9",
    cvUrl: "",
    tagline:
      "Second-year Computer Engineering student building ML systems from first principles.",
  },

  about: {
    classTitle: "ML_SYSTEMS // NETRUNNER",
    university: "Gebze Technical University (Year 2)",
    summary:
      "Second-year Computer Engineering student at Gebze Technical University (100% English instruction). Research interests: mathematical foundations of intelligence, representation learning, mechanistic interpretability, world models and joint-embedding predictive architectures (JEPA), computer vision and natural language processing.",
    researchInterests: [
      "Mathematical Foundations of Intelligence",
      "Representation Learning",
      "Mechanistic Interpretability",
      "World Models & JEPA",
      "Computer Vision",
      "Natural Language Processing",
    ],
    researchNotes: {
      "Mathematical Foundations of Intelligence":
        "Studying optimization geometry, probability, and information theory to understand why neural representations generalize beyond memorization.",
      "Representation Learning":
        "Exploring how networks compress raw high-dimensional inputs into clean, structured latent spaces that capture real-world invariants.",
      "Mechanistic Interpretability":
        "Opening the black box — tracing circuits, features, and gradient flows to explain what models actually compute internally.",
      "World Models & JEPA":
        "Focused on joint-embedding predictive architectures that predict abstract future states in latent space instead of pixel-level noise.",
      "Computer Vision":
        "Built medical imaging pipelines for mammography lesion detection, reaching TEKNOFEST AI in Healthcare national finals.",
      "Natural Language Processing":
        "Designed and evaluated NLP models tailored to Turkish morphological structure for the TEKNOFEST Turkish NLP Competition finals.",
    },
    stats: [
      { label: "Systems & C++", value: 88 },
      { label: "ML & Math", value: 86 },
      { label: "Problem Solving", value: 92 },
      { label: "Curiosity", value: 96 },
    ],
  },

  projects: [
    {
      id: "cpp-autodiff",
      code: "PRJ_01",
      title: "C++ Automatic Differentiation Engine & Neural Network Framework",
      timeframe: "2026 – Current",
      role: "Independent Project",
      summary:
        "A scalar and tensor reverse-mode automatic differentiation engine paired with a multi-layer perceptron built from scratch in modern C++ — with zero external ML libraries.",
      highlights: [
        "Implemented a scalar/tensor reverse-mode automatic differentiation engine and a multi-layer perceptron from scratch in modern C++, without external ML libraries.",
        "Built dynamic computation-graph tracking, backpropagation kernels, and gradient-based optimizers to study the low-level mechanics of neural network training.",
      ],
      tags: ["C++", "Autodiff", "Backprop", "Systems", "From Scratch"],
      featured: true,
      emblem: "core",
    },
    {
      id: "mammography-cv",
      code: "PRJ_02",
      title: "Medical Imaging Computer Vision Pipeline (Mammography Detection)",
      timeframe: "2024",
      role: "Team Lead / ML Developer · TEKNOFEST National Finalist",
      summary:
        "Deep learning vision pipeline for automated lesion classification and anomaly detection on mammography imaging datasets, reaching the TEKNOFEST AI in Healthcare national finals.",
      highlights: [
        "Developed deep learning computer vision models for automated lesion classification and anomaly detection on medical imaging datasets, reaching the national finals of TEKNOFEST AI in Healthcare.",
        "Engineered preprocessing pipelines, data augmentation strategies, and model evaluation workflows to improve sensitivity on imbalanced medical data.",
      ],
      tags: ["PyTorch", "OpenCV", "Computer Vision", "Medical AI", "TEKNOFEST"],
      emblem: "vision",
    },
    {
      id: "turkish-nlp",
      code: "PRJ_03",
      title: "Turkish Natural Language Processing System",
      timeframe: "2024",
      role: "ML Developer · TEKNOFEST National Finalist",
      summary:
        "NLP modeling and evaluation pipeline tailored specifically to Turkish agglutinative morphology, qualifying for the national finals of the TEKNOFEST Turkish NLP Competition.",
      highlights: [
        "Designed and evaluated NLP models tailored to Turkish morphological structure, qualifying as a national finalist in the TEKNOFEST Turkish NLP Competition.",
      ],
      tags: ["Python", "NLP", "Turkish Morphology", "PyTorch", "TEKNOFEST"],
      emblem: "nlp",
    },
  ],

  journey: [
    {
      id: "ctf-2024",
      date: "2024",
      title: "CTF National Finalist & Team Captain",
      organization: "5th National High School Cybersecurity Competition",
      role: "Team Captain",
      summary:
        "Led teammates through national-level Capture The Flag cybersecurity finals while competing in international challenges including picoCTF and MetaCTF.",
      highlights: [
        "Qualified as a national finalist in the 5th National High School Cybersecurity Competition.",
        "Captained the team in competitive challenges across picoCTF and MetaCTF.",
      ],
      tags: ["Cybersecurity", "CTF", "Leadership", "Problem Solving"],
    },
    {
      id: "teknofest-health-2024",
      date: "2024",
      title: "TEKNOFEST AI in Healthcare Finalist",
      organization: "TEKNOFEST 2024",
      role: "Team Lead / ML Developer",
      summary:
        "Spearheaded a medical imaging computer vision pipeline for automated mammography lesion classification and anomaly detection.",
      highlights: [
        "Engineered preprocessing, augmentation, and evaluation workflows tailored for imbalanced clinical datasets.",
        "Reached the national finals of the AI in Healthcare Competition.",
      ],
      tags: ["Computer Vision", "PyTorch", "OpenCV", "Medical AI"],
    },
    {
      id: "teknofest-nlp-2024",
      date: "2024",
      title: "TEKNOFEST Turkish NLP Finalist",
      organization: "TEKNOFEST 2024",
      role: "ML Developer",
      summary:
        "Built and evaluated natural language processing models designed around the morphological richness of Turkish.",
      highlights: [
        "Qualifying national finalist in the TEKNOFEST Turkish NLP Competition.",
        "Explored how morphological structure affects representation and evaluation.",
      ],
      tags: ["NLP", "Turkish", "Python", "Evaluation"],
    },
    {
      id: "ctf-2025",
      date: "2025",
      title: "CTF National Finalist (2×)",
      organization: "6th National High School Cybersecurity Competition",
      role: "Team Captain",
      summary:
        "Returned to the national cybersecurity finals for a second consecutive year, sharpening low-level systems intuition and team coordination.",
      highlights: [
        "Two-time national finalist across 2024 and 2025.",
        "Continued competing in picoCTF and MetaCTF events.",
      ],
      tags: ["CTF", "Systems", "Reverse Engineering", "Teamwork"],
    },
    {
      id: "gtu-2025",
      date: "09/2025 – Present",
      title: "B.Sc. Computer Engineering @ GTU",
      organization: "Gebze Technical University · 100% English",
      role: "Undergraduate Student",
      summary:
        "Began full English-medium Computer Engineering studies (exempt from prep year), earning top marks in Computer Programming and competing in Kaggle datathons.",
      highlights: [
        "Cumulative GPA: 3.28 / 4.00 with 60 ECTS completed.",
        "Top grade (AA) in Computer Programming and its laboratory.",
        "Competed in Kaggle machine learning competitions (ING Hubs Türkiye Datathon).",
      ],
      tags: ["GTU", "GPA 3.28", "Kaggle", "C++ & Math"],
    },
    {
      id: "autodiff-2026",
      date: "2026 – Present",
      title: "From-Scratch ML & Research Path",
      organization: "Independent Study & Engineering",
      role: "Builder & Aspiring Researcher",
      summary:
        "Building a reverse-mode autodiff engine and neural network library in modern C++ while deepening study in world models, JEPA, and mechanistic interpretability.",
      highlights: [
        "Dynamic computation-graph tracking, backpropagation kernels, and gradient optimizers in C++.",
        "Research focus on mathematical foundations of intelligence and representation learning.",
      ],
      tags: ["C++", "Autodiff", "JEPA", "Interpretability"],
    },
  ],

  skillCategories: [
    {
      id: "languages",
      label: "Languages",
      skills: [
        { name: "C++", level: 9, note: "Autodiff engine, OOP & systems" },
        { name: "Python", level: 9, note: "ML pipelines, CV, NLP & Kaggle" },
        { name: "C", level: 8, note: "Low-level foundations & coursework" },
        { name: "SQL", level: 7, note: "Relational queries & data wrangling" },
        { name: "Bash", level: 7, note: "Linux/WSL automation & workflows" },
      ],
    },
    {
      id: "ml",
      label: "ML & Science",
      skills: [
        { name: "PyTorch", level: 9, note: "Deep learning & training loops" },
        { name: "NumPy", level: 9, note: "Numerical computing & vectorization" },
        { name: "scikit-learn", level: 8, note: "Classical ML & evaluation metrics" },
        { name: "OpenCV", level: 8, note: "Medical imaging preprocessing" },
        { name: "Autodiff & Backprop", level: 8, note: "Implemented from scratch in C++" },
      ],
    },
    {
      id: "tools",
      label: "Tools & Env",
      skills: [
        { name: "Git", level: 8, note: "Version control & collaboration" },
        { name: "Linux (WSL/Ubuntu)", level: 8, note: "Daily keyboard-first dev OS" },
        { name: "LaTeX", level: 8, note: "Technical notes, reports & CVs" },
        { name: "CTF Tooling", level: 8, note: "picoCTF, MetaCTF & security puzzles" },
      ],
    },
    {
      id: "research",
      label: "Research Focus",
      skills: [
        { name: "Representation Learning", level: 8, note: "Core interest" },
        { name: "World Models & JEPA", level: 8, note: "Joint-embedding predictive architectures" },
        { name: "Computer Vision & NLP", level: 8, note: "TEKNOFEST finalist tracks" },
        { name: "Mechanistic Interpretability", level: 7, note: "Active study" },
      ],
    },
  ],

  education: [
    {
      degree: "B.Sc. in Computer Engineering (100% English instruction)",
      institution: "Gebze Technical University (GTU)",
      location: "Kocaeli, Türkiye",
      period: "09/2025 – Expected 06/2029",
      gpa: "3.28 / 4.00",
      ects: "60 ECTS completed",
      highlight: "Top grade (AA) in Computer Programming and its laboratory",
      completedCoursework: [
        "Computer Programming",
        "Calculus I–II",
        "Physics I–II",
      ],
      inProgressCoursework: [
        "Discrete Mathematics",
        "Object-Oriented Programming (C++)",
        "Circuits and Electronics",
      ],
      plannedCoursework: [
        "Linear Algebra",
        "Probability and Statistics",
        "Data Structures and Algorithms",
        "Systems Programming",
      ],
    },
  ],

  honours: [
    {
      id: "teknofest-2x",
      title: "TEKNOFEST National Finalist (2×)",
      year: "2024",
      detail:
        "AI in Healthcare Competition (Mammography Detection) and Turkish NLP Competition.",
    },
    {
      id: "ctf-2x",
      title: "Capture The Flag National Finalist (2×)",
      year: "2024 & 2025",
      detail:
        "5th and 6th National High School Cybersecurity Competitions; team captain in competitive cybersecurity challenges (picoCTF, MetaCTF).",
    },
    {
      id: "kaggle-datathon",
      title: "Datathon Competitor",
      year: "2025–2026",
      detail:
        "Kaggle machine learning competitions, including the ING Hubs Türkiye Datathon.",
    },
  ],

  languages: [
    {
      name: "Turkish",
      proficiency: "Mother tongue",
      detail: "Native speaker",
    },
    {
      name: "English",
      proficiency: "Fluent",
      detail:
        "Full English-medium undergraduate programme; exempt from the English preparatory year.",
    },
    {
      name: "Spanish",
      proficiency: "Elementary",
      detail: "Basic reading and conversation",
    },
  ],

  breachDaemons: [
    {
      id: "d1",
      code: "DAEMON_01",
      title: "FROM_SCRATCH_CORE",
      reward: "Reverse-mode autodiff & MLPs engineered in pure modern C++ without ML frameworks.",
      sequence: ["1C", "55"],
    },
    {
      id: "d2",
      code: "DAEMON_02",
      title: "CTF_TEAM_CAPTAIN",
      reward: "2× National High School Cybersecurity Finalist leading picoCTF & MetaCTF squads.",
      sequence: ["BD", "E9", "7A"],
    },
    {
      id: "d3",
      code: "DAEMON_03",
      title: "JEPA_WORLD_MODELS",
      reward: "Exploring latent predictive architectures, representations & mechanistic interpretability.",
      sequence: ["55", "FF", "1C"],
    },
  ],
};
