export type Lang = "en" | "zh";

export type Bilingual<T = string> = {
  en: T;
  zh: T;
};

export type InlineLogo = {
  src: string;
  alt: string;
  variant?: "wordmark" | "seal";
};

export type Affiliation = {
  name: Bilingual;
  shortName: Bilingual;
  url: string;
  logo: InlineLogo;
};

export const site = {
  name: "Haojie Hu",
  nameCn: "胡浩杰",
  url: "https://imhaojie.github.io",
  portrait: "/assets/avatar.jpg",
  lastUpdated: {
    en: "December 2026",
    zh: "2026 年 12 月",
  },
  role: {
    en: "Incoming Joint Ph.D. Student · SJTU × SII",
    zh: "拟入学联培博士生 · 上海交大 × 上海创智学院",
  },
  location: {
    en: "Shanghai, China",
    zh: "中国 · 上海",
  },
  sidebarBio: {
    en: [
      "SJTU × SII (Incoming Ph.D.)",
      "Tongji University (B.Eng.)",
    ],
    zh: [
      "上海交通大学 × 上海创智学院（拟入学博士）",
      "同济大学（软件工程本科）",
    ],
  },
  sidebarNote: {
    en: [
      "Research Intern @ Tencent Video",
      "Foundation Models · Multimodal AI · World Models",
    ],
    zh: [
      "科研实习生 @ 腾讯视频",
      "基础模型 · 多模态 AI · 世界模型",
    ],
  },
  description: {
    en: "Haojie Hu (胡浩杰) — Incoming joint Ph.D. student at Shanghai Jiao Tong University & Shanghai Innovation Institute, Software Engineering undergraduate at Tongji University, and Research Intern at Tencent PCG / Tencent Video working on video foundation models, multimodal AI, and world models.",
    zh: "胡浩杰（Haojie Hu）个人主页 — 上海交通大学与上海创智学院拟入学联培博士、同济大学软件工程本科生、腾讯 PCG / 腾讯视频科研实习生，研究方向为视频基础模型、多模态 AI 与世界模型。",
  },
  affiliations: {
    sjtu: {
      name: {
        en: "Shanghai Jiao Tong University",
        zh: "上海交通大学",
      },
      shortName: {
        en: "SJTU",
        zh: "上海交大",
      },
      url: "https://www.sjtu.edu.cn/",
      logo: { src: "/assets/logos/sjtu.png", alt: "SJTU", variant: "seal" as const },
    },
    sii: {
      name: {
        en: "Shanghai Innovation Institute",
        zh: "上海创智学院",
      },
      shortName: {
        en: "SII",
        zh: "上海创智学院",
      },
      url: "https://www.sii.edu.cn/",
      logo: { src: "/assets/logos/sii.png", alt: "SII", variant: "seal" as const },
    },
    tongji: {
      name: {
        en: "Tongji University",
        zh: "同济大学",
      },
      shortName: {
        en: "Tongji University",
        zh: "同济大学",
      },
      url: "https://www.tongji.edu.cn/",
      logo: { src: "/assets/logos/tongji.png", alt: "Tongji University", variant: "seal" as const },
    },
  },
  logos: {
    tencent: { src: "/assets/logos/tencent.png", alt: "Tencent", variant: "wordmark" as const },
    tencentVideo: { src: "/assets/logos/tencent-video.png", alt: "Tencent Video", variant: "seal" as const },
    shlab: { src: "/assets/logos/shlab.png", alt: "Shanghai AI Laboratory", variant: "wordmark" as const },
    tsinghua: { src: "/assets/logos/tsinghua.png", alt: "Tsinghua University", variant: "seal" as const },
    sjtu: { src: "/assets/logos/sjtu.png", alt: "SJTU", variant: "seal" as const },
    sii: { src: "/assets/logos/sii.png", alt: "SII", variant: "seal" as const },
    tongji: { src: "/assets/logos/tongji.png", alt: "Tongji University", variant: "seal" as const },
    xllm: { src: "/assets/logos/xllm.png", alt: "xLLM", variant: "seal" as const },
    xiaohongshu: { src: "/assets/logos/xiaohongshu.png", alt: "RedNote", variant: "seal" as const },
  },
  links: {
    github: "https://github.com/imhaojie",
    linkedin: "https://www.linkedin.com/in/huhaojie/",
    x: "https://x.com/imhaojie",
    xiaohongshu: "https://xhslink.com/o/9SU8xGusbPU",
    githubHandle: "imhaojie",
    profileRepo: "https://github.com/imhaojie/imhaojie",
    siteRepo: "https://github.com/imhaojie/imhaojie.github.io",
    email: "mailto:2351493@tongji.edu.cn",
    emailLabel: "2351493@tongji.edu.cn",
  },
  nav: {
    en: {
      brand: "Homepage",
      switchLabel: "中文版",
      switchHref: "/zh/",
      items: [
        { label: "About Me", href: "#about-me" },
        { label: "News", href: "#news" },
        { label: "Publications", href: "#publications" },
        { label: "Projects", href: "#projects" },
        { label: "Internships", href: "#internships" },
        { label: "Education", href: "#education" },
        { label: "Honors", href: "#honors" },
      ],
    },
    zh: {
      brand: "首页",
      switchLabel: "English",
      switchHref: "/",
      items: [
        { label: "关于我", href: "#about-me" },
        { label: "最新动态", href: "#news" },
        { label: "代表论文", href: "#publications" },
        { label: "精选项目", href: "#projects" },
        { label: "实习经历", href: "#internships" },
        { label: "教育背景", href: "#education" },
        { label: "荣誉奖项", href: "#honors" },
      ],
    },
  },
  sections: {
    en: {
      about: "About Me",
      interests: "Research Interests",
      news: "News",
      publications: "Publications",
      projects: "Selected Projects",
      internships: "Internships & Experience",
      education: "Education",
      honors: "Honors and Awards",
      lastUpdatedLabel: "Last Updated:",
    },
    zh: {
      about: "关于我",
      interests: "研究兴趣",
      news: "最新动态",
      publications: "代表论文",
      projects: "精选项目",
      internships: "科研实习经历",
      education: "教育背景",
      honors: "荣誉奖项",
      lastUpdatedLabel: "最后更新：",
    },
  },
};
