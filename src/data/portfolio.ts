export type SectionId =
  | "projects"
  | "journey"
  | "skills"
  | "about"
  | "education"
  | "contact"
  | "memory";

export type SecretId =
  | "tape_projects"
  | "tape_journey"
  | "tape_skills"
  | "tape_about"
  | "tape_education"
  | "tape_contact"
  | "radio_tune"
  | "sky_cycle"
  | "blinds_toggle"
  | "neon_sign"
  | "desk_lamp"
  | "unlock_drawer"
  | "secret_tape"
  | "autodiff_lab";

export type RadioStationId = "off" | "wave" | "flash" | "emotion";

export interface ProjectItem {
  id: string;
  title: string;
  timeframe: string;
  role: string;
  summary: string;
  highlights: string[];
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
  emblem: "cpu" | "vision" | "nlp" | "spark";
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

export interface HobbyCard {
  id: string;
  label: string;
  description: string;
  icon:
    | "gamepad"
    | "cpu"
    | "key"
    | "orbit"
    | "sun"
    | "compass"
    | "terminal"
    | "music";
}

export interface SecretDefinition {
  id: SecretId;
  title: string;
  hint: string;
}

export interface PortfolioData {
  identity: {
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
    storyPages: { speaker: string; text: string }[];
  };
  projects: ProjectItem[];
  journey: JourneyNode[];
  skillCategories: SkillCategory[];
  education: EducationItem[];
  honours: HonourItem[];
  languages: LanguageItem[];
  hobbies: HobbyCard[];
  secrets: SecretDefinition[];
}

/**
 * Single source of truth for the Ocean View '86 portfolio
 * and the printable Quick CV view.
 */
export const portfolio: PortfolioData = {
  identity: {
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
    classTitle: "ML & Systems Builder",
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
        "Opening the black box—tracing circuits, features, and gradient flows to explain what models actually compute internally.",
      "World Models & JEPA":
        "Fascinated by joint-embedding predictive architectures that predict abstract future states in latent space instead of pixel-by-pixel noise.",
      "Computer Vision":
        "Built medical imaging pipelines for mammography lesion detection, reaching TEKNOFEST AI in Healthcare national finals.",
      "Natural Language Processing":
        "Explored morphologically rich Turkish NLP systems, reaching the national finals of the TEKNOFEST Turkish NLP Competition.",
    },
    stats: [
      { label: "Systems & C++", value: 88 },
      { label: "ML & Math", value: 86 },
      { label: "Problem Solving", value: 92 },
      { label: "Curiosity", value: 96 },
    ],
    storyPages: [
      {
        speaker: "TAHA · ROOM 3C",
        text: "Welcome to Ocean View '86. I'm a second-year Computer Engineering student at Gebze Technical University, studying in English and obsessed with how intelligent systems actually work beneath the surface.",
      },
      {
        speaker: "TAHA · ROOM 3C",
        text: "Before reaching for massive frameworks, I like building the core engine myself—right now I'm writing a reverse-mode automatic differentiation engine and neural network library from scratch in modern C++.",
      },
      {
        speaker: "TAHA · ROOM 3C",
        text: "Long term, my dial is tuned to the mathematical foundations of intelligence: representation learning, mechanistic interpretability, and world models powered by JEPA architectures.",
      },
    ],
  },

  projects: [
    {
      id: "cpp-autodiff",
      title: "C++ Automatic Differentiation Engine & Neural Network Framework",
      timeframe: "2026 – Current",
      role: "Independent Project",
      summary:
        "A scalar and tensor reverse-mode automatic differentiation engine paired with a multi-layer perceptron built from scratch in modern C++—with zero external ML libraries.",
      highlights: [
        "Implemented a scalar/tensor reverse-mode automatic differentiation engine and a multi-layer perceptron from scratch in modern C++, without external ML libraries.",
        "Built dynamic computation-graph tracking, backpropagation kernels, and gradient-based optimizers to study the low-level mechanics of neural network training.",
      ],
      tags: ["C++", "Autodiff", "Backprop", "Systems", "From Scratch"],
      featured: true,
      emblem: "cpu",
    },
    {
      id: "mammography-cv",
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
        "Began full English-medium Computer Engineering studies (exempt from prep year), earning top marks in Computer Programming and jumping into Kaggle datathons.",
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
        { name: "Git", level: 8, note: "Version control & team collaboration" },
        { name: "Linux (WSL/Ubuntu)", level: 8, note: "Daily dev & terminal environment" },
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

  hobbies: [
    {
      id: "retro-ui",
      label: "Interactive Worlds & Retro UI",
      description: "Neon CRT glow, tactile VHS decks, and playful interfaces.",
      icon: "gamepad",
    },
    {
      id: "from-scratch",
      label: "Building From Scratch",
      description: "Writing autodiff and networks in C++ to feel every gear turn.",
      icon: "cpu",
    },
    {
      id: "ctf",
      label: "CTF & Puzzles",
      description: "Dissecting tricky problems and leading team hunts.",
      icon: "key",
    },
    {
      id: "world-models",
      label: "AI World Models",
      description: "Reading about JEPA, representations, and how minds generalize.",
      icon: "orbit",
    },
    {
      id: "miami-dusk",
      label: "Late-Night Coding",
      description: "Synthwave playlists, neon glow, and deep focus sessions.",
      icon: "sun",
    },
    {
      id: "math",
      label: "Mathematics & Proofs",
      description: "Finding clarity in the formal foundations beneath intelligence.",
      icon: "compass",
    },
    {
      id: "linux",
      label: "Linux & Terminals",
      description: "Fast keyboard-first workflows in Ubuntu/WSL.",
      icon: "terminal",
    },
    {
      id: "synthwave",
      label: "80s Synth & Soundtracks",
      description: "Analog arpeggios, electric pianos, and Wave 103 vibes.",
      icon: "music",
    },
  ],

  secrets: [
    {
      id: "tape_projects",
      title: "Tape 01: Projects",
      hint: "Insert the magenta PROJECTS VHS tape from the top wall shelf.",
    },
    {
      id: "tape_journey",
      title: "Tape 02: Journey",
      hint: "Insert the cyan JOURNEY VHS tape from the top wall shelf.",
    },
    {
      id: "tape_skills",
      title: "Tape 03: Skills",
      hint: "Insert the tangerine SKILLS VHS tape from the wall shelf.",
    },
    {
      id: "tape_about",
      title: "Tape 04: About Me",
      hint: "Insert the violet ABOUT VHS tape from the wall shelf.",
    },
    {
      id: "tape_education",
      title: "Tape 05: Chronicles",
      hint: "Load the teal CHRONICLES tape from the desk rack.",
    },
    {
      id: "tape_contact",
      title: "Tape 06: Hotline",
      hint: "Load the gold HOTLINE tape from the desk rack.",
    },
    {
      id: "radio_tune",
      title: "Tune Vice FM",
      hint: "Click the silver boombox on the left side of the desk.",
    },
    {
      id: "sky_cycle",
      title: "Ocean Drive Skyline",
      hint: "Click the sunset sky through the hotel window to shift the hour.",
    },
    {
      id: "blinds_toggle",
      title: "Tilt the Venetian Blinds",
      hint: "Pull the blind cord beside the Ocean Beach window.",
    },
    {
      id: "neon_sign",
      title: "Flip the Ocean View Neon",
      hint: "Click the glowing Ocean View '86 neon sign on the wall.",
    },
    {
      id: "desk_lamp",
      title: "Art-Deco Desk Lamp",
      hint: "Click the glowing desk lamp on the right.",
    },
    {
      id: "unlock_drawer",
      title: "Unlock Room 3C Drawer",
      hint: "Grab the hidden pink 3C keycard by the palm pot, then open the right drawer.",
    },
    {
      id: "secret_tape",
      title: "The Gold Bonus Tape",
      hint: "Open the sparkling left desk drawer to find a hidden 3D memory game.",
    },
    {
      id: "autodiff_lab",
      title: "CRT Autodiff Oscilloscope",
      hint: "Open Tape 01 (Projects) → C++ Autodiff Engine → CRT Autodiff Lab and run a pass.",
    },
  ],
};

export const RADIO_STATIONS: Record<
  RadioStationId,
  { name: string; freq: string; vibe: string; color: string }
> = {
  off: {
    name: "RADIO OFF",
    freq: "--.-",
    vibe: "Silent Ocean Breeze",
    color: "#94a3b8",
  },
  wave: {
    name: "WAVE 103",
    freq: "103.1 FM",
    vibe: "New Wave Arpeggios",
    color: "#00f0ff",
  },
  flash: {
    name: "FLASH FM",
    freq: "96.5 FM",
    vibe: "80s Neon Pulse",
    color: "#ff4fd8",
  },
  emotion: {
    name: "EMOTION 98.3",
    freq: "98.3 FM",
    vibe: "Midnight Slow Synth",
    color: "#ffd166",
  },
};

export const SECTION_ORDER: SectionId[] = [
  "projects",
  "journey",
  "skills",
  "about",
  "education",
  "contact",
];

export const TAPE_META: Record<
  SectionId,
  {
    tape: string;
    title: string;
    label: string;
    subtitle: string;
    color: string;
    secretId: SecretId;
  }
> = {
  projects: {
    tape: "01",
    title: "Projects",
    label: "PROJECTS",
    subtitle: "Systems & ML builds forged from scratch",
    color: "#ff4fd8",
    secretId: "tape_projects",
  },
  journey: {
    tape: "02",
    title: "Journey",
    label: "JOURNEY",
    subtitle: "Vice City route map & milestones",
    color: "#00f0ff",
    secretId: "tape_journey",
  },
  skills: {
    tape: "03",
    title: "Skills",
    label: "SKILLS",
    subtitle: "Stats across languages, ML, tools & research",
    color: "#ff8c42",
    secretId: "tape_skills",
  },
  about: {
    tape: "04",
    title: "About",
    label: "ABOUT ME",
    subtitle: "Player profile, bio & research focus",
    color: "#c084fc",
    secretId: "tape_about",
  },
  education: {
    tape: "05",
    title: "Education",
    label: "CHRONICLES",
    subtitle: "GTU degree, coursework, honours & languages",
    color: "#2dd4bf",
    secretId: "tape_education",
  },
  contact: {
    tape: "06",
    title: "Contact",
    label: "HOTLINE",
    subtitle: "Email, LinkedIn & GitHub pager",
    color: "#ffd166",
    secretId: "tape_contact",
  },
  memory: {
    tape: "GOLD",
    title: "Bonus Tape",
    label: "NEON MATCH",
    subtitle: "Secret 1986 memory deck — pair 8 synth cards",
    color: "#facc15",
    secretId: "secret_tape",
  },
};

export const TAPE_FOCUS: Record<
  SectionId,
  { x: number; y: number; scale: number }
> = {
  projects: { x: 720, y: 465, scale: 1.38 },
  journey: { x: 720, y: 465, scale: 1.38 },
  skills: { x: 720, y: 465, scale: 1.38 },
  about: { x: 720, y: 465, scale: 1.38 },
  education: { x: 720, y: 465, scale: 1.38 },
  contact: { x: 720, y: 465, scale: 1.38 },
  memory: { x: 720, y: 465, scale: 1.42 },
};
