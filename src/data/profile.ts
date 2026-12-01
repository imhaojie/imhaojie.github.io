import { site } from "@data/site";

const [sjtu, sii, tongji] = site.affiliations;

export const education = [
  {
    institutions: [sjtu, sii],
    degree: "Joint Ph.D. in Computer Science and Technology",
    period: "Expected start: September 2027",
  },
  {
    institutions: [tongji],
    degree: "B.Eng. in Software Engineering (fourth year)",
    period: "2023–present",
  },
];

/** Rendered inline in the About paragraph, in this order. */
export const interests = [
  "multimodal large language models",
  "video understanding",
  "video generation",
  "world models",
];

export type Honor = {
  /** Full award name. */
  title: string;
  /** Awarding body. */
  org?: string;
  /** Year, or comma-separated years. */
  year?: string;
  kind: "scholarship" | "honor";
};

export const honors: Honor[] = [
  {
    title: "Silver Award (2nd Place)",
    org: "NBA × AWS BroadcastCode Hackathon, Zhuhai–Macau",
    year: "2026",
    kind: "honor",
  },
  {
    title: "National Scholarship",
    org: "Ministry of Education of the People's Republic of China",
    year: "2026",
    kind: "scholarship",
  },
  {
    title: "National Scholarship",
    org: "Ministry of Education of the People's Republic of China",
    year: "2025",
    kind: "scholarship",
  },
  {
    title: "Qidi Scholarship",
    org: "Tongji University",
    year: "2026",
    kind: "scholarship",
  },
  {
    title: "First-Class Outstanding Student Scholarship",
    org: "Tongji University",
    year: "2024",
    kind: "scholarship",
  },
  {
    title: "Social Activity Scholarship",
    org: "Tongji University",
    year: "2025",
    kind: "scholarship",
  },
  {
    title: "Social Activity Scholarship",
    org: "Tongji University",
    year: "2024",
    kind: "scholarship",
  },
  {
    title: "Outstanding Student",
    org: "Tongji University",
    year: "2025",
    kind: "honor",
  },
  {
    title: "Outstanding Student",
    org: "Tongji University",
    year: "2024",
    kind: "honor",
  },
  {
    title: "Computer Science Youth Pioneer",
    org: "School of Computer Science and Technology, Tongji University",
    year: "2026",
    kind: "honor",
  },
];
