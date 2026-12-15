import { site, type Bilingual, type InlineLogo } from "@data/site";

export type NewsSegment =
  | { type: "text"; text: string }
  | { type: "strong"; text: string }
  | { type: "link"; text: string; href: string; bold?: boolean }
  | { type: "logo"; logo: InlineLogo };

export type NewsItem = {
  date: string;
  emoji: string;
  content: Bilingual<NewsSegment[]>;
};

export const news: NewsItem[] = [
  {
    date: "2026.12",
    emoji: "🏆",
    content: {
      en: [
        { type: "text", text: "Awarded " },
        { type: "strong", text: "Tongji University Academic Star" },
        { type: "text", text: " (only 6 undergraduates selected university-wide; sole recipient in the college)!" },
      ],
      zh: [
        { type: "text", text: "获评" },
        { type: "strong", text: "同济大学学术之星标兵" },
        { type: "text", text: "（全校仅评选六位本科生，学院唯一获奖者）！" },
      ],
    },
  },
  {
    date: "2026.12",
    emoji: "🏅",
    content: {
      en: [
        { type: "text", text: "Awarded " },
        { type: "strong", text: "Model Outstanding Student (Top 0.1%)" },
        { type: "text", text: " at Tongji University!" },
      ],
      zh: [
        { type: "text", text: "获评本年度" },
        { type: "strong", text: "同济大学优秀学生标兵（前 0.1%）" },
        { type: "text", text: "！" },
      ],
    },
  },
  {
    date: "2026.12",
    emoji: "🎉",
    content: {
      en: [
        { type: "strong", text: "1 first-author paper" },
        { type: "text", text: " (" },
        { type: "link", text: "Listening to the Motion", href: "https://arxiv.org/abs/2612.19935", bold: true },
        { type: "text", text: ") was accepted to " },
        { type: "strong", text: "AAAI 2027" },
        { type: "text", text: " (CCF-A) and released on arXiv (2612.19935)!" },
      ],
      zh: [
        { type: "strong", text: "1 篇第一作者论文" },
        { type: "text", text: "（" },
        { type: "link", text: "Listening to the Motion", href: "https://arxiv.org/abs/2612.19935", bold: true },
        { type: "text", text: "）被 " },
        { type: "strong", text: "AAAI 2027" },
        { type: "text", text: "（CCF-A）录用并已上线 arXiv（2612.19935）！" },
      ],
    },
  },
  {
    date: "2026.10",
    emoji: "💻",
    content: {
      en: [
        { type: "text", text: "Joined " },
        { type: "strong", text: "Tencent PCG / Tencent Video" },
        { type: "logo", logo: site.logos.tencent },
        { type: "logo", logo: site.logos.tencentVideo },
        { type: "text", text: " as a Research Intern working on " },
        { type: "strong", text: "RallyVideo" },
        { type: "text", text: " video foundation models and world models." },
      ],
      zh: [
        { type: "text", text: "加入 " },
        { type: "strong", text: "腾讯 PCG / 腾讯视频" },
        { type: "logo", logo: site.logos.tencent },
        { type: "logo", logo: site.logos.tencentVideo },
        { type: "text", text: " 担任科研实习生，负责 " },
        { type: "strong", text: "RallyVideo" },
        { type: "text", text: " 视频基础模型训练与世界模型研究。" },
      ],
    },
  },
  {
    date: "2026.10",
    emoji: "🏆",
    content: {
      en: [
        { type: "link", text: "GameBuddy", href: "https://github.com/imhaojie/BroadcastCode-2026", bold: true },
        { type: "text", text: " won " },
        { type: "strong", text: "2nd Place (Silver Award)" },
        { type: "text", text: " at the NBA × AWS BroadcastCode 2026 Hackathon in Zhuhai–Macau, presented live to Amazon CTO Dr. Werner Vogels and NBA executives!" },
      ],
      zh: [
        { type: "link", text: "GameBuddy", href: "https://github.com/imhaojie/BroadcastCode-2026", bold: true },
        { type: "text", text: " 在 NBA × AWS BroadcastCode 2026 珠海—澳门黑客松中荣获" },
        { type: "strong", text: "全场亚军（银奖）" },
        { type: "text", text: "，并向 Amazon CTO Dr. Werner Vogels 及 NBA 高管现场路演！" },
      ],
    },
  },
  {
    date: "2026.10",
    emoji: "🏅",
    content: {
      en: [
        { type: "text", text: "Awarded the " },
        { type: "strong", text: "National Scholarship (Top 1%)" },
        { type: "text", text: " for the second consecutive year (2025 & 2026), and named " },
        { type: "strong", text: "Computer Science Youth Pioneer" },
        { type: "text", text: " at Tongji University." },
      ],
      zh: [
        { type: "text", text: "蝉联 " },
        { type: "strong", text: "国家奖学金（前 1%，2025 & 2026）" },
        { type: "text", text: "，并获评同济大学" },
        { type: "strong", text: "计科青年先锋" },
        { type: "text", text: "（全校十位）。" },
      ],
    },
  },
  {
    date: "2026.09",
    emoji: "🎉",
    content: {
      en: [
        { type: "strong", text: "1 first-author paper" },
        { type: "text", text: " (" },
        { type: "link", text: "To Think or Not to Think", href: "https://arxiv.org/abs/2610.21613", bold: true },
        { type: "text", text: ") was accepted to " },
        { type: "link", text: "NeurIPS 2026", href: "https://neurips.cc/virtual/2026/poster/148558", bold: true },
        { type: "text", text: " (CCF-A) — pre-decisional reasoning budgets for referring audio-visual segmentation!" },
      ],
      zh: [
        { type: "strong", text: "1 篇第一作者论文" },
        { type: "text", text: "（" },
        { type: "link", text: "To Think or Not to Think", href: "https://arxiv.org/abs/2610.21613", bold: true },
        { type: "text", text: "）被 " },
        { type: "link", text: "NeurIPS 2026", href: "https://neurips.cc/virtual/2026/poster/148558", bold: true },
        { type: "text", text: "（CCF-A）录用——参考音视频分割中的预决策推理预算假说与自适应路由！" },
      ],
    },
  },
  {
    date: "2026.08",
    emoji: "📄",
    content: {
      en: [
        { type: "text", text: "Released " },
        { type: "link", text: "PosterMELD", href: "https://arxiv.org/abs/2608.02218", bold: true },
        { type: "text", text: " on arXiv (2608.02218) with open-source " },
        { type: "link", text: "code", href: "https://github.com/Shannon4Science/PosterMELD" },
        { type: "text", text: " and " },
        { type: "link", text: "project page", href: "https://imhaojie.github.io/PosterMELD/" },
        { type: "text", text: "." },
      ],
      zh: [
        { type: "text", text: "在 arXiv 发布 " },
        { type: "link", text: "PosterMELD", href: "https://arxiv.org/abs/2608.02218", bold: true },
        { type: "text", text: "（2608.02218），并同步开源" },
        { type: "link", text: "代码仓库", href: "https://github.com/Shannon4Science/PosterMELD" },
        { type: "text", text: "与" },
        { type: "link", text: "项目主页", href: "https://imhaojie.github.io/PosterMELD/" },
        { type: "text", text: "。" },
      ],
    },
  },
  {
    date: "2026.06",
    emoji: "🏆",
    content: {
      en: [
        { type: "link", text: "DraftCode: NBA Draft War Room", href: "https://github.com/imhaojie/draftcode", bold: true },
        { type: "text", text: " won the " },
        { type: "strong", text: "Bronze Award (3rd Place)" },
        { type: "text", text: " at the AWS Summit Shanghai 2026 Hackathon, advancing directly to the " },
        { type: "strong", text: "Macau Finals" },
        { type: "text", text: "!" },
      ],
      zh: [
        { type: "link", text: "DraftCode: NBA Draft War Room", href: "https://github.com/imhaojie/draftcode", bold: true },
        { type: "text", text: " 在 AWS 亚马逊上海峰会黑客松中荣获" },
        { type: "strong", text: "铜奖（季军）" },
        { type: "text", text: "，" },
        { type: "strong", text: "直通澳门总决赛" },
        { type: "text", text: "！" },
      ],
    },
  },
  {
    date: "2026.05",
    emoji: "🚀",
    content: {
      en: [
        { type: "text", text: "Open-sourced " },
        { type: "link", text: "VoxSprite", href: "https://github.com/imhaojie/VoxSprite", bold: true },
        { type: "text", text: ", a voice-sampling Web Audio + ESP32-S3 instrument (Xiaohongshu AI Builder Excellence Award)." },
      ],
      zh: [
        { type: "text", text: "开源 " },
        { type: "link", text: "VoxSprite", href: "https://github.com/imhaojie/VoxSprite", bold: true },
        { type: "text", text: " 人声采样乐器（Web Audio + ESP32-S3，获小红书 AI Builder 优胜奖）。" },
      ],
    },
  },
];
