export type NewsItem = {
  date: string;
  /** Rendered before the body text in the template's red highlight style. */
  highlight?: string;
  body: string;
  href?: string;
};

export const news: NewsItem[] = [
  {
    date: "12/2026",
    highlight: "Listening to the Motion",
    body: "was accepted to AAAI 2027 — our work on using sound to verify object motion for audio-visual segmentation.",
  },
  {
    date: "10/2026",
    highlight: "To Think or Not to Think",
    body:
      "is now available on arXiv (2610.21613).",
    href: "https://arxiv.org/abs/2610.21613",
  },
  {
    date: "10/2026",
    highlight: "GameBuddy",
    body:
      "won the Silver Award (2nd place) at the NBA × AWS BroadcastCode 2026 Hackathon in Zhuhai–Macau.",
    href: "https://github.com/imhaojie/BroadcastCode-2026",
  },
  {
    date: "09/2026",
    highlight: "To Think or Not to Think",
    body:
      "was accepted to NeurIPS 2026 — our work on pre-decisional reasoning budgets for referring audio-visual segmentation.",
    href: "https://neurips.cc/virtual/2026/poster/148558",
  },
  {
    date: "08/2026",
    highlight: "PosterMELD",
    body:
      "is now available on arXiv (2608.02218).",
    href: "https://arxiv.org/abs/2608.02218",
  },
  {
    date: "08/2026",
    highlight: "To Think or Not to Think",
    body:
      "was released with code and instructions for reproducing the audio-visual segmentation experiments.",
    href: "https://github.com/imhaojie/To-Think-or-Not-to-Think",
  },
  {
    date: "06/2026",
    highlight: "DraftCode",
    body:
      "placed third at the AWS Summit Shanghai hackathon and advanced to the Macau round.",
    href: "https://github.com/imhaojie/draftcode",
  },
  {
    date: "05/2026",
    highlight: "VoxSprite",
    body:
      "was released as a voice-sampling instrument with Web Audio, an ESP32-S3 keyboard, and reactive LEDs.",
    href: "https://github.com/imhaojie/VoxSprite",
  },
];
