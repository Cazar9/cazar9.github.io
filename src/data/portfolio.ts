export interface MetricHighlight {
  value: string;
  label: string;
  detail: string;
}

export interface FeaturedStudy {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  timeframe: string;
  summary: string;
  finding: string;
  figureUrl: string;
  figureCaption: string;
  repoUrl: string;
  metrics: MetricHighlight[];
  tags: string[];
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  timeframe: string;
  role: string;
  summary: string;
  highlights: string[];
  tags: string[];
  repoUrl?: string;
  interactiveAnchor?: string;
}

export interface ResearchInterest {
  title: string;
  note: string;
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
  year: string;
  title: string;
  detail: string;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface LanguageItem {
  name: string;
  level: string;
  note?: string;
}

export interface PortfolioData {
  identity: {
    name: string;
    role: string;
    affiliation: string;
    location: string;
    email: string;
    github: string;
    githubHandle: string;
    linkedin: string;
    linkedinHandle: string;
    bio: string;
  };
  featuredStudy: FeaturedStudy;
  projects: ProjectItem[];
  researchInterests: ResearchInterest[];
  education: EducationItem;
  honours: HonourItem[];
  skillGroups: SkillGroup[];
  languages: LanguageItem[];
}

/**
 * Single source of truth for the portfolio and printable CV modal.
 * Every metric and claim is grounded in verified work—no arbitrary ratings.
 */
export const portfolio: PortfolioData = {
  identity: {
    name: "Taha Utkan Özbay",
    role: "Computer Engineering · ML & Systems",
    affiliation: "Gebze Technical University (Year 2)",
    location: "Istanbul, Türkiye",
    email: "cazar3414@gmail.com",
    github: "https://github.com/Cazar9",
    githubHandle: "github.com/Cazar9",
    linkedin: "https://linkedin.com/in/taha-utkan-ozbay",
    linkedinHandle: "linkedin.com/in/taha-utkan-ozbay",
    bio: "Second-year Computer Engineering student at Gebze Technical University (100% English instruction). I build neural network primitives from scratch in modern C++ and run controlled experiments to understand what self-supervised representations keep and discard.",
  },

  featuredStudy: {
    id: "jepa-diffusion-microscope",
    eyebrow: "Featured Research · 2026",
    title: "JEPA Diffusion Microscope",
    subtitle: "Auditing What I-JEPA Keeps vs. Discards Relative to MAE",
    timeframe: "Nov 2026",
    summary:
      "A controlled, reproducible micro-research study comparing frozen I-JEPA (ViT-H/14) against MAE (ViT-H/14) by decoding their representations through an identical Conditional Rectified Flow (OT-CFM) diffusion model on Oxford-IIIT Pet (64×64).",
    finding:
      "Across its final 8 transformer blocks (L24 → L32), I-JEPA actively compresses effective rank and discards background and high-frequency pixel entropy while sharpening linear breed separability. Testing global vs. 4×4 spatial conditioning exposed a clean double dissociation: I-JEPA wins global semantic decoding, while MAE wins spatial pixel reconstruction.",
    figureUrl: "/work/jepa-microscope.png",
    figureCaption:
      "Visual variance microscope (L32, spatial4, w=2.0): ground truth, pet masks, 4 decoded samples per encoder, and pixel standard-deviation heatmaps showing MAE freezing backgrounds while I-JEPA leaves background and fine texture unconstrained.",
    repoUrl: "https://github.com/Cazar9/jepa-diffusion-microscope",
    metrics: [
      {
        value: "92.2% vs 89.8%",
        label: "37-Breed Linear Probe (L32)",
        detail: "I-JEPA sharpens semantic separability in its final blocks",
      },
      {
        value: "716.3 → 615.6",
        label: "I-JEPA Effective Rank (RankMe)",
        detail: "Entropy compression between Layer 24 and Layer 32",
      },
      {
        value: "0.963 vs 0.931",
        label: "Foreground / Background Ratio",
        detail: "Higher pet-to-background selectivity (R_fg / R_bg at w=2.0)",
      },
    ],
    tags: [
      "PyTorch",
      "I-JEPA",
      "MAE",
      "Rectified Flow (OT-CFM)",
      "ViT-H/14",
      "DINOv2 Eval",
    ],
  },

  projects: [
    {
      id: "cpp-autodiff",
      index: "01",
      title: "C++ Automatic Differentiation Engine & Neural Network Framework",
      timeframe: "2026 – Present",
      role: "Independent Systems Project",
      summary:
        "Scalar and tensor reverse-mode automatic differentiation engine and multi-layer perceptron written from scratch in modern C++, with zero external ML libraries.",
      highlights: [
        "Dynamic computation-graph tracking and topological reverse-mode backpropagation kernels in C++.",
        "Gradient-based optimizers built from first principles to inspect memory layout and training mechanics directly.",
      ],
      tags: ["C++", "Reverse-Mode Autodiff", "Backpropagation", "From Scratch"],
      interactiveAnchor: "#autodiff-lab",
    },
    {
      id: "mammography-cv",
      index: "02",
      title: "Medical Imaging Computer Vision Pipeline (Mammography Detection)",
      timeframe: "2024",
      role: "Team Lead & ML Developer · TEKNOFEST National Finalist",
      summary:
        "Deep learning vision models for automated lesion classification and anomaly detection on mammography datasets, reaching the national finals of TEKNOFEST AI in Healthcare.",
      highlights: [
        "Engineered preprocessing pipelines, augmentation strategies, and sensitivity-focused evaluation for imbalanced clinical scans.",
        "Led modeling and experiment iteration through qualification to the national finals.",
      ],
      tags: ["PyTorch", "OpenCV", "Computer Vision", "Medical Imaging"],
    },
    {
      id: "turkish-nlp",
      index: "03",
      title: "Turkish Natural Language Processing System",
      timeframe: "2024",
      role: "ML Developer · TEKNOFEST National Finalist",
      summary:
        "NLP modeling and evaluation pipeline tailored to Turkish agglutinative morphology, qualifying for the national finals of the TEKNOFEST Turkish NLP Competition.",
      highlights: [
        "Designed and evaluated tokenization and modeling strategies adapted to morphologically rich Turkish text.",
      ],
      tags: ["Python", "PyTorch", "NLP", "Turkish Morphology"],
    },
  ],

  researchInterests: [
    {
      title: "Mathematical Foundations of Intelligence",
      note: "Optimization geometry, probability, and information theory behind why neural representations generalize.",
    },
    {
      title: "Representation Learning",
      note: "How self-supervised objectives compress raw inputs into structured, invariant latent spaces.",
    },
    {
      title: "World Models & JEPA",
      note: "Joint-embedding predictive architectures that model abstract state transitions instead of pixel noise.",
    },
    {
      title: "Mechanistic Interpretability",
      note: "Auditing internal features, circuits, and information bottlenecks inside trained networks.",
    },
    {
      title: "Computer Vision & NLP",
      note: "Applied modeling across medical imaging and morphologically rich language tasks.",
    },
  ],

  education: {
    degree: "B.Sc. in Computer Engineering (100% English)",
    institution: "Gebze Technical University (GTU)",
    location: "Kocaeli, Türkiye",
    period: "09/2025 – 06/2029 (Expected)",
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
      "Circuits & Electronics",
    ],
    plannedCoursework: [
      "Linear Algebra",
      "Probability & Statistics",
      "Data Structures & Algorithms",
      "Systems Programming",
    ],
  },

  honours: [
    {
      year: "2024",
      title: "TEKNOFEST National Finalist (2×)",
      detail:
        "AI in Healthcare Competition (Mammography Detection) and Turkish NLP Competition.",
    },
    {
      year: "2024 – 2025",
      title: "Capture The Flag National Finalist (2×)",
      detail:
        "5th and 6th National High School Cybersecurity Competitions; team captain across picoCTF and MetaCTF.",
    },
    {
      year: "2025 – 2026",
      title: "Kaggle Datathon Competitor",
      detail: "Competitive machine learning — ING Hubs Türkiye Datathon.",
    },
  ],

  skillGroups: [
    {
      label: "Languages",
      items: ["C++", "Python", "C", "SQL", "Bash"],
    },
    {
      label: "ML & Scientific Computing",
      items: ["PyTorch", "NumPy", "scikit-learn", "OpenCV"],
    },
    {
      label: "Systems & Tooling",
      items: ["Git", "Linux (WSL / Ubuntu)", "LaTeX"],
    },
  ],

  languages: [
    { name: "Turkish", level: "Native" },
    {
      name: "English",
      level: "Fluent",
      note: "Full English-medium B.Sc., exempt from preparatory year",
    },
    { name: "Spanish", level: "Elementary" },
  ],
};
