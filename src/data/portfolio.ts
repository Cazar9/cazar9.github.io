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
    bio: "I’m a second-year Computer Engineering student studying what vision models remember about an image. I also build small C++ experiments to understand how neural networks learn.",
  },

  featuredStudy: {
    id: "jepa-diffusion-microscope",
    eyebrow: "Featured Research · 2026",
    title: "JEPA Diffusion Microscope",
    subtitle: "Can you recognize a breed from a reconstructed image?",
    timeframe: "Nov 2026",
    summary:
      "I compared two vision models, I-JEPA and MAE, on Oxford-IIIT Pet. I froze both encoders, trained matched flow decoders and used a separate classifier to identify the breed in each reconstruction.",
    finding:
      "I expected I-JEPA to preserve more of the animal’s identity. It led on breed accuracy with a single feature vector, but MAE led in a one-seed pilot using a 4 × 4 grid.",
    figureUrl: "/work/jepa-microscope.png",
    figureCaption:
      "Each row shows a test photo, the pet mask, four reconstructions per model and a heatmap of pixel variation. Brighter regions varied more across samples.",
    repoUrl: "https://github.com/Cazar9/jepa-diffusion-microscope",
    metrics: [
      {
        value: "18.46% vs 16.41%",
        label: "Global vector · 3 seeds",
        detail: "I-JEPA vs MAE · top-1 breed accuracy on reconstructions",
      },
      {
        value: "54.00% vs 64.75%",
        label: "4 × 4 grid · 1 seed",
        detail: "I-JEPA vs MAE · same classifier and guidance scale",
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
      title: "Reverse-mode autodiff in C++",
      timeframe: "2026 – Present",
      role: "Systems project · In progress",
      summary:
        "How does a change in one weight affect the loss? This scalar C++ example builds a computation graph and propagates gradients through it without an ML library.",
      highlights: [
        "The C++ example checks gradients against finite differences, including a case where two paths share the same input.",
        "A separate browser demo shows each derivative and lets you step through gradient descent.",
      ],
      tags: ["C++", "Reverse-Mode Autodiff", "Backpropagation", "From Scratch"],
      repoUrl: "https://github.com/Cazar9/cazar9.github.io/tree/master/public/work/autodiff",
      interactiveAnchor: "#autodiff-lab",
    },
    {
      id: "mammography-cv",
      index: "02",
      title: "Mammography lesion detection",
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
      title: "Turkish natural language processing",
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
