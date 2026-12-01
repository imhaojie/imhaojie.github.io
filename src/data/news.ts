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
    body: "was accepted to AAAI 2027.",
    href: "https://github.com/imhaojie/SKA-VCT",
  },
  {
    date: "10/2026",
    highlight: "To Think or Not to Think",
    body:
      "is now available on arXiv as arXiv:2610.21613.",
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
      "was accepted to NeurIPS 2026 - our work on pre-decisional reasoning budgets for referring audio-visual segmentation.",
    href: "https://neurips.cc/virtual/2026/poster/148558",
  },
  {
    date: "08/2026",
    highlight: "PosterMELD",
    body:
      "is on arXiv - a multi-agent paper-to-poster system with controllable design diversity and editable, print-ready outputs.",
    href: "https://arxiv.org/abs/2608.02218",
  },
  {
    date: "08/2026",
    highlight: "Listening to the Motion",
    body:
      "released - code and paper page for audio-conditioned kinematic verification in audio-visual segmentation.",
    href: "https://github.com/imhaojie/SKA-VCT",
  },
  {
    date: "08/2026",
    highlight: "To Think or Not to Think",
    body:
      "released - paper page and full reproduction docs for pre-decisional reasoning budgets in Ref-AVS.",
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
      "released - turning any voice into a playable instrument with Web Audio, an ESP32-S3, physical keys, and reactive LEDs.",
    href: "https://github.com/imhaojie/VoxSprite",
  },
];
