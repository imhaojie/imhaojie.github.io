import type { Bilingual } from "@data/site";

export type EntryLink = {
  label: Bilingual;
  href: string;
  kind?: "paper" | "code" | "conference" | "project";
};

export type Publication = {
  title: string;
  badge: string;
  /** Rendered in order; entries matching `site.name` are bolded. */
  authors: string[];
  venue: Bilingual;
  href?: string;
  links?: EntryLink[];
  highlights: Bilingual<string[]>;
  image: {
    src: string;
    alt: string;
  };
};

export type PublicationGroup = {
  emoji: string;
  heading: Bilingual;
  entries: Publication[];
};

export const publicationGroups: PublicationGroup[] = [
  {
    emoji: "🏛️",
    heading: {
      en: "Conference Papers",
      zh: "顶会论文",
    },
    entries: [
      {
        title:
          "Listening to the Motion: Audio-Conditioned Kinematic Verification for Robust Audio-Visual Segmentation",
        badge: "AAAI-2027",
        authors: ["Haojie Hu", "Senda Chen", "Ying Shen", "Lin Zhang"],
        venue: {
          en: "Forty-First AAAI Conference on Artificial Intelligence (AAAI), 2027 · CCF-A",
          zh: "AAAI 2027（CCF-A 类国际顶会录用 · 第一作者）",
        },
        href: "https://arxiv.org/abs/2612.19935",
        links: [
          {
            label: { en: "Paper", zh: "论文" },
            href: "https://arxiv.org/abs/2612.19935",
            kind: "paper",
          },
        ],
        image: {
          src: "/assets/keva-framework.jpg",
          alt: "KEVA architecture: spectral-kinematic alignment, motion-prompted queries, and boundary refinement",
        },
        highlights: {
          en: [
            "Introduces audio-visual physical resonance as a prior with Spectral-Kinematic Alignment (SKA), Motion-Prompted Query Generation (MPQG), and Boundary Refinement (BRM) to verify whether visual motion is genuinely driven by sound.",
            "Sets a new SOTA across all three AVSBench benchmarks (S4, MS3, and AVSS), maintaining strong robustness against static saliency bias and irrelevant background motion.",
          ],
          zh: [
            "提出以视听物理共振为先验的分割框架，设计光谱-运动对齐（SKA）、运动提示 Query 生成（MPQG）与边界精修（BRM），检验视觉运动与声音的时序一致性。",
            "在 AVSBench 的 S4、MS3 与 AVSS 三类设置均刷新 SOTA，在静默显著目标与无关背景运动干扰下保持稳定表现。",
          ],
        },
      },
      {
        title:
          "To Think or Not to Think: Pre-Decisional Reasoning Budgets for Referring Audio-Visual Segmentation",
        badge: "NeurIPS-2026",
        authors: ["Haojie Hu", "Senda Chen", "Ying Shen", "Lin Zhang"],
        venue: {
          en: "Annual Conference on Neural Information Processing Systems (NeurIPS), 2026 · CCF-A",
          zh: "NeurIPS 2026（CCF-A 类国际顶会录用 · 第一作者）",
        },
        href: "https://arxiv.org/abs/2610.21613",
        links: [
          {
            label: { en: "Paper", zh: "论文" },
            href: "https://arxiv.org/abs/2610.21613",
            kind: "paper",
          },
          {
            label: { en: "Conference", zh: "会议页面" },
            href: "https://neurips.cc/virtual/2026/poster/148558",
            kind: "conference",
          },
          {
            label: { en: "Code", zh: "代码" },
            href: "https://github.com/imhaojie/To-Think-or-Not-to-Think",
            kind: "code",
          },
        ],
        image: {
          src: "/assets/think-pipeline.jpg",
          alt: "Pipeline routing each sample to zero, short, or long reasoning before grounding and segmentation",
        },
        highlights: {
          en: [
            "Proposes the pre-decisional budget-signal hypothesis: before generating the first reasoning token, a multimodal LLM's initial hidden state already encodes a distributed representation of whether a sample requires zero, short, or long reasoning.",
            "Builds a single-forward adaptive routing controller over Ref-Thinker + GroundingDINO + SAM2 that uses ~40% of the reasoning-token cost while retaining ~96% of long-chain performance.",
          ],
          zh: [
            "提出预决策预算信号假说，首次证实多模态大模型在生成首个推理 Token 前，起始隐藏状态已通过分布式表征自发编码样本所需的零、短或长推理预算。",
            "设计单次前向传播的自适应推理控制器，无需试探性生成或额外前向计算，仅用约 40% 的推理 Token 成本即可保留约 96% 的长链推理性能。",
          ],
        },
      },
    ],
  },
  {
    emoji: "📄",
    heading: {
      en: "Preprints",
      zh: "预印本",
    },
    entries: [
      {
        title:
          "PosterMELD: Multi-Agent Paper-to-Poster Generation for Controllable Design Diversity with Editable Print-Ready Outputs",
        badge: "arXiv-2026",
        authors: [
          "Haojie Hu",
          "Chenhao Dang",
          "Yaojia Liu",
          "Hengrui Kang",
          "Conghui He",
          "Weijia Li",
        ],
        venue: {
          en: "arXiv:2608.02218, 2026",
          zh: "arXiv:2608.02218，2026（第一作者）",
        },
        href: "https://arxiv.org/abs/2608.02218",
        links: [
          {
            label: { en: "Paper", zh: "论文" },
            href: "https://arxiv.org/abs/2608.02218",
            kind: "paper",
          },
          {
            label: { en: "Code", zh: "代码" },
            href: "https://github.com/Shannon4Science/PosterMELD",
            kind: "code",
          },
          {
            label: { en: "Project Page", zh: "项目主页" },
            href: "https://imhaojie.github.io/PosterMELD/",
            kind: "project",
          },
        ],
        image: {
          src: "/assets/postermeld-teaser.png",
          alt: "PosterMELD generated posters showing editable, print-ready layouts",
        },
        highlights: {
          en: [
            "Constructs a multi-agent paper-to-poster system with 4 agent roles, 6 skills, and 24 templates, pairing geometric validation with VLM inspection to repair overflow and occlusion into native editable PowerPoint posters.",
            "Achieves an 81.3% print-readiness rate on a benchmark of 621 research papers spanning 10 academic domains.",
          ],
          zh: [
            "设计包含 4 类智能体、6 项技能与 24 套模板的多智能体学术海报生成流程，结合几何校验与视觉语言模型审查定向修复溢出与遮挡，输出原生可编辑 PPT。",
            "在覆盖 10 个学科领域的 621 篇论文评测基准上实现 81.3% 的打印就绪率。",
          ],
        },
      },
    ],
  },
];
