export type SectionId =
  | "projects"
  | "journey"
  | "skills"
  | "about"
  | "education"
  | "contact"
  | "memory";

export type SecretId =
  | "inspect_sword"
  | "inspect_banner"
  | "inspect_gauntlet"
  | "inspect_cloak"
  | "inspect_scroll"
  | "inspect_horn"
  | "stoke_fire"
  | "cycle_sky"
  | "poke_puck"
  | "play_lute"
  | "unlock_chest"
  | "find_crystal"
  | "astral_sight"
  | "autodiff_forge";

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
  /** Optional category emblem shown in the Armory grid */
  emblem: "sword" | "vision" | "nlp" | "spark";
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
  /** 1 to 10 forged mastery bar */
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
    | "sword"
    | "anvil"
    | "key"
    | "orbit"
    | "flame"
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
    /** Add your GitHub profile URL here when ready (e.g., "https://github.com/username") */
    github: string;
    /** Optional hosted PDF resume path (e.g., "/cv/taha-utkan-ozbay.pdf") */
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
  /** 8 starter pairs for the secret Astral Memory mini-game — swap these anytime! */
  hobbies: HobbyCard[];
  /** 12 interactive secrets tracked in the Struggler's Log */
  secrets: SecretDefinition[];
}

/**
 * Single source of truth for both the interactive Bonfire of Dreams diorama
 * and the recruiter-friendly Quick Dossier (CV) view.
 * Update or expand any array below as new projects, roles, and links arrive.
 */
export const portfolio: PortfolioData = {
  identity: {
    name: "Taha Utkan Özbay",
    shortRole: "Computer Engineering @ GTU · ML & Systems",
    location: "Istanbul, Türkiye",
    email: "cazar3414@gmail.com",
    linkedin: "https://linkedin.com/in/taha-utkan-ozbay",
    github: "https://github.com/Cazar9",
    cvUrl: "", // Optional: place a PDF in public/ and set "/your-cv.pdf" here
    tagline:
      "Second-year Computer Engineering student building ML systems from first principles.",
  },

  about: {
    classTitle: "ML & Systems Struggler",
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
        speaker: "Taha",
        text: "Welcome to the campfire. I'm a second-year Computer Engineering student at Gebze Technical University, studying in English and chasing how intelligent systems actually work underneath the abstractions.",
      },
      {
        speaker: "Taha",
        text: "Before reaching for big frameworks, I like forging the pieces myself—right now I'm writing a reverse-mode automatic differentiation engine and neural network library from scratch in modern C++.",
      },
      {
        speaker: "Taha",
        text: "Long term, my compass points toward the mathematical foundations of intelligence: representation learning, mechanistic interpretability, and world models built around JEPA architectures.",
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
      emblem: "sword",
      // githubUrl: "", // Add repo URL when ready
      // liveUrl: "",   // Add demo/writeup URL when ready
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
      // githubUrl: "",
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
      // githubUrl: "",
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
      id: "berserk",
      label: "Berserk & Dark Fantasy",
      description: "Quiet campfires, heavy ink, and stories about perseverance.",
      icon: "sword",
    },
    {
      id: "from-scratch",
      label: "Building From Scratch",
      description: "Writing autodiff and networks in C++ to feel every gear turn.",
      icon: "anvil",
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
      id: "campfire-code",
      label: "Late-Night Coding",
      description: "Calm twilight sessions with warm lights and clean code.",
      icon: "flame",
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
      id: "soundtracks",
      label: "Quiet Soundtracks",
      description: "Melancholic acoustic & ambient themes for deep focus.",
      icon: "music",
    },
  ],

  secrets: [
    {
      id: "inspect_sword",
      title: "Draw the Dragon Slayer",
      hint: "Inspect the massive iron greatsword planted beside the fire.",
    },
    {
      id: "inspect_banner",
      title: "Raise the Hawk Banner",
      hint: "Check the weathered banner fluttering on the left pole.",
    },
    {
      id: "inspect_gauntlet",
      title: "Examine the Iron Gauntlet",
      hint: "Click the articulated gauntlet resting on the stone.",
    },
    {
      id: "inspect_cloak",
      title: "Search the Travel Cloak",
      hint: "Inspect the folded cloak and satchel draped on the log.",
    },
    {
      id: "inspect_scroll",
      title: "Unseal the Elf-Dust Scroll",
      hint: "Click the glowing scroll case tucked near the stones.",
    },
    {
      id: "inspect_horn",
      title: "Sound the Signal Horn",
      hint: "Check the messenger horn and hawk perch on the right.",
    },
    {
      id: "stoke_fire",
      title: "Tend the Bonfire of Dreams",
      hint: "Click the campfire itself to stoke or dim its flames.",
    },
    {
      id: "cycle_sky",
      title: "Witness the Turning Sky",
      hint: "Click the moon or sky above the ridge to change the hour.",
    },
    {
      id: "poke_puck",
      title: "Greet Puck",
      hint: "Tap the fluttering blue elf spirit near the firelight.",
    },
    {
      id: "play_lute",
      title: "Play the Camp Lute",
      hint: "Click the lute leaning against the stump on the left.",
    },
    {
      id: "unlock_chest",
      title: "Open the Struggler's Chest",
      hint: "Find the hidden iron key among the mossy stones, then open the chest.",
    },
    {
      id: "find_crystal",
      title: "Discover the Elf Crystal",
      hint: "Spot the faint cyan sparkle tucked by the left pine roots.",
    },
    {
      id: "astral_sight",
      title: "Enter Astral Sight",
      hint: "Toggle Astral Sight in the top bar (or press Tab) to see the hidden computation graph.",
    },
    {
      id: "autodiff_forge",
      title: "Run the Autodiff Forge",
      hint: "Open The Armory → C++ Autodiff Engine → run a backward pass in the interactive graph.",
    },
  ],
};

/**
 * Shared focal coordinates in the 1440×820 camp diorama SVG space
 * driving both the cinematic camera zoom and Puck's spring-flight targeting.
 */
export const PROP_FOCUS: Record<
  SectionId,
  { x: number; y: number; puckX: number; puckY: number; scale: number }
> = {
  projects: { x: 618, y: 400, puckX: 705, puckY: 300, scale: 1.42 },
  journey: { x: 248, y: 380, puckX: 345, puckY: 315, scale: 1.44 },
  skills: { x: 868, y: 615, puckX: 935, puckY: 505, scale: 1.46 },
  about: { x: 495, y: 560, puckX: 430, puckY: 455, scale: 1.45 },
  education: { x: 982, y: 590, puckX: 1055, puckY: 478, scale: 1.46 },
  contact: { x: 1126, y: 445, puckX: 1045, puckY: 350, scale: 1.44 },
  memory: { x: 135, y: 515, puckX: 225, puckY: 440, scale: 1.5 },
};

export const SECTION_ORDER: SectionId[] = [
  "projects",
  "journey",
  "skills",
  "about",
  "education",
  "contact",
];

export const SECTION_META: Record<
  SectionId,
  { title: string; gear: string; subtitle: string; secretId?: SecretId }
> = {
  projects: {
    title: "The Armory",
    gear: "Dragon Slayer",
    subtitle: "Projects forged from first principles",
    secretId: "inspect_sword",
  },
  journey: {
    title: "The Journey",
    gear: "Hawk Banner",
    subtitle: "Milestones along the trail",
    secretId: "inspect_banner",
  },
  skills: {
    title: "Arsenal",
    gear: "Iron Gauntlet",
    subtitle: "Languages, ML stack, tools & research focus",
    secretId: "inspect_gauntlet",
  },
  about: {
    title: "The Struggler",
    gear: "Cloak & Pack",
    subtitle: "Character sheet, interests & story",
    secretId: "inspect_cloak",
  },
  education: {
    title: "Chronicles",
    gear: "Elf-Dust Scroll",
    subtitle: "Education, honours & languages",
    secretId: "inspect_scroll",
  },
  contact: {
    title: "Send a Signal",
    gear: "Signal Horn",
    subtitle: "Reach out across the realm",
    secretId: "inspect_horn",
  },
  memory: {
    title: "Astral Memory",
    gear: "Elf Crystal",
    subtitle: "Secret camp game — match 8 pairs to unlock hobbies",
    secretId: "find_crystal",
  },
};
