export type EntryLink = {
  label: string;
  href: string;
};

export type Publication = {
  title: string;
  /** Rendered in order; entries matching `site.name` are emphasised. */
  authors?: string[];
  venue: string;
  href?: string;
  links?: EntryLink[];
  image?: { src: string; alt: string; thumb?: string };
};

export type PublicationGroup = {
  heading: string;
  entries: Publication[];
};

export const publicationGroups: PublicationGroup[] = [
  {
    heading: "Conference Papers",
    entries: [
      {
        title:
          "Listening to the Motion: Audio-Conditioned Kinematic Verification for Robust Audio-Visual Segmentation",
        authors: ["Haojie Hu*", "Senda Chen*", "Ying Shen†", "Lin Zhang"],
        venue: "AAAI Conference on Artificial Intelligence (AAAI 2027) · Accepted",
        href: "https://github.com/imhaojie/SKA-VCT",
        links: [
          { label: "Code", href: "https://github.com/imhaojie/SKA-VCT" },
        ],
        image: {
          src: "/assets/keva-framework.jpg",
          thumb: "/assets/thumbs/keva-framework.jpg",
          alt: "KEVA architecture: spectral-kinematic alignment, motion-prompted queries, boundary refinement",
        },
      },
      {
        title:
          "To Think or Not to Think: Pre-Decisional Reasoning Budgets for Referring Audio-Visual Segmentation",
        authors: [
          "Haojie Hu",
          "Senda Chen",
          "Ying Shen",
          "Lin Zhang",
        ],
        venue:
          "Annual Conference on Neural Information Processing Systems (NeurIPS), 2026 · arXiv:2610.21613",
        href: "https://arxiv.org/abs/2610.21613",
        links: [
          {
            label: "Paper",
            href: "https://arxiv.org/abs/2610.21613",
          },
          {
            label: "Conference",
            href: "https://neurips.cc/virtual/2026/poster/148558",
          },
          {
            label: "Code",
            href: "https://github.com/imhaojie/To-Think-or-Not-to-Think",
          },
        ],
        image: {
          src: "/assets/think-pipeline.jpg",
          thumb: "/assets/thumbs/think-pipeline.jpg",
          alt: "Pipeline routing each sample to zero, short, or long reasoning before grounding and segmentation",
        },
      },
    ],
  },
  {
    heading: "Preprints & Submissions",
    entries: [
      {
        title:
          "WorldOdom: Closing the Loop on Pose Blindness in Interactive Video World Models",
        authors: ["Haojie Hu (first author)"],
        venue: "CVPR 2027 · Under review",
      },
      {
        title:
          "PosterMELD: Multi-Agent Paper-to-Poster Generation for Controllable Design Diversity with Editable Print-Ready Outputs",
        authors: [
          "Haojie Hu",
          "Chenhao Dang",
          "Yaojia Liu",
          "Hengrui Kang",
          "Conghui He",
          "Weijia Li",
        ],
        venue: "Submitted to CVPR 2027 · arXiv:2608.02218",
        href: "https://arxiv.org/abs/2608.02218",
        links: [
          { label: "Paper", href: "https://arxiv.org/abs/2608.02218" },
          { label: "Code", href: "https://github.com/Shannon4Science/PosterMELD" },
          { label: "Project", href: "https://imhaojie.github.io/PosterMELD/" },
        ],
        image: {
          src: "/assets/postermeld-teaser.png",
          thumb: "/assets/thumbs/postermeld-teaser.jpg",
          alt: "PosterMELD generated posters showing editable, print-ready layouts",
        },
      },
    ],
  },
];

export const publicationLegend = "* equal contribution, \u2020 corresponding author";
