export interface ProjectLink {
  label: string;
  url: string;
  description: string;
}

export interface ProjectHighlight {
  title: string;
  detail: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  description: string;
  problemSolved: string;
  featured: boolean;
  tags: string[];
  metrics: string;
  languages: string[];
  liveUrl: string;
  githubUrl: string;
  quickLinks: ProjectLink[];
  highlights: ProjectHighlight[];
  accentColor: string;
}

export const projectsData: Project[] = [
  {
    id: "setupath",
    title: "SetuPath",
    subtitle: "Multilingual Student Opportunity & Document Readiness Portal",
    badge: "Pune Hacks • Problem Statement 6",
    description:
      "SetuPath helps students across India—especially first-generation learners and students in Tier-2 and Tier-3 towns—discover scholarships, internships, fellowships, and competitions, understand eligibility in plain language, simplify official PDF/TXT circulars locally in the browser, and prepare verified documents before applying.",
    problemSolved:
      "Addresses document and verification friction, fragmented opportunity portals, language barriers, and high-friction 2G/mobile access with privacy-first local storage and zero mandatory account uploads.",
    featured: true,
    tags: [
      "React 19",
      "Vite 6",
      "Tailwind CSS v4",
      "Lucide Icons",
      "pdfjs-dist",
      "Web Speech API",
      "Vercel Serverless",
      "Supabase (Optional)",
    ],
    metrics: "EN • हिंदी • मराठी • 28 States & 8 UTs",
    languages: ["English (EN)", "Hindi (हिंदी)", "Marathi (मराठी)", "Gujarati & Bengali landing support"],
    liveUrl: "https://setu-path.vercel.app/",
    githubUrl: "https://github.com/ns736764-wq/setu-path",
    quickLinks: [
      {
        label: "Live Web App",
        url: "https://setu-path.vercel.app/",
        description: "Production portal on Vercel",
      },
      {
        label: "Explore Opportunities",
        url: "https://setu-path.vercel.app/?view=discover",
        description: "30-second eligibility matcher & live feeds",
      },
      {
        label: "Notice Simplifier",
        url: "https://setu-path.vercel.app/?view=notice",
        description: "Client-side PDF/TXT circular parser",
      },
      {
        label: "My Checklist & Wallet",
        url: "https://setu-path.vercel.app/?view=tracker",
        description: "Application tracker & document self-check",
      },
      {
        label: "हिंदी (Hindi)",
        url: "https://setu-path.vercel.app/?lang=hi",
        description: "Open portal in Hindi",
      },
      {
        label: "मराठी (Marathi)",
        url: "https://setu-path.vercel.app/?lang=mr",
        description: "Open portal in Marathi",
      },
      {
        label: "GitHub Repository",
        url: "https://github.com/ns736764-wq/setu-path",
        description: "Full source code, API & docs",
      },
      {
        label: "Live Feed API (/api/live)",
        url: "https://setu-path.vercel.app/api/live",
        description: "Serverless opportunity aggregator endpoint",
      },
    ],
    highlights: [
      {
        title: "30-Second Eligibility Matcher & Voice Quick-Fill",
        detail:
          "Filter by education level, stream, all 28 states and 8 union territories, family-income band, and first-generation focus—plus Web Speech API voice quick-fill with live audio waveform and sample prompt fallback.",
      },
      {
        title: "Eligibility Explanations & Near Matches",
        detail:
          "Explains why each listing matches your profile and highlights near matches that differ on a single filter criterion so students understand how to qualify.",
      },
      {
        title: "Plain-Language Guides & Document Readiness Wallet",
        detail:
          "Interactive application checklists, stage tracking (Applied, Interview, Selected), and a local Document Wallet self-check for names, dates of birth, and certificate expiry dates.",
      },
      {
        title: "Browser-Local Notice Simplifier",
        detail:
          "Parses text-based PDF/TXT circulars locally in the browser using pdfjs-dist (or pasted notice text) to extract eligibility rules, required documents, deadlines, and application cautions.",
      },
      {
        title: "Live Aggregated Feeds & Curated Directory",
        detail:
          "Refreshes live listings via /api/live from Unstop, Devfolio, Devpost, HackerEarth, Greenhouse, and Lever boards alongside the curated opportunity catalogue.",
      },
      {
        title: "Privacy-First Storage & 2G Lite Mode",
        detail:
          "Stores profile and checklist data in browser localStorage with zero required document uploads, optional Supabase cloud backup, and a 2G Lite Mode that reduces visual effects and data usage.",
      },
    ],
    accentColor: "#A0522D",
  },
];
