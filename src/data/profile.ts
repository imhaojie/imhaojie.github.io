import { site, type Bilingual, type InlineLogo } from "@data/site";

export type ResearchSubInterest = {
  title: Bilingual;
  description: Bilingual;
};

export type ResearchInterest = {
  title: Bilingual;
  description?: Bilingual;
  children?: ResearchSubInterest[];
};

export const researchInterests: ResearchInterest[] = [
  {
    title: {
      en: "Video Foundation Models & World Models",
      zh: "视频基础模型与世界模型",
    },
    children: [
      {
        title: {
          en: "Model Training & Data Pipelines",
          zh: "基模训练与数据管线",
        },
        description: {
          en: "Build scalable video data cleaning, quality filtering, and evaluation pipelines to train high-fidelity video foundation models.",
          zh: "构建面向大规模视频基础模型训练的数据清洗、质量筛选与系统化评测管线，持续迭代模型生成质量。",
        },
      },
      {
        title: {
          en: "Temporal Memory & Joint Audio-Video Editing",
          zh: "时序记忆与音视频联合编辑",
        },
        description: {
          en: "Investigate memory mechanisms that preserve long-horizon context across generated video segments and maintain audio-visual synchrony during joint editing.",
          zh: "探索世界模型如何通过记忆机制保持跨片段的长期时序一致性，以及在联合编辑画面与音频时维持音画同步。",
        },
      },
    ],
  },
  {
    title: {
      en: "Multimodal Reasoning & Audio-Visual Understanding",
      zh: "多模态推理与视听理解",
    },
    description: {
      en: "Study pre-decisional reasoning budget allocation in multimodal LLMs and physically grounded sound-motion synchrony for robust referring and audio-visual segmentation.",
      zh: "研究多模态大模型的预决策推理预算分配与自适应计算，以及以视听物理共振为先验的鲁棒音视频定位与分割。",
    },
  },
  {
    title: {
      en: "Multimodal Agents & Verifiable Systems",
      zh: "多模态智能体与可验证系统",
    },
    description: {
      en: "Design multi-agent workflows combining structured planning, geometric/VLM verification, and auditable evidence ledgers for scientific creation and live sports analytics.",
      zh: "设计结合结构化规划、几何/视觉语言校验与可审计证据链的多智能体工作流，应用于学术创作与实时体育分析。",
    },
  },
];

export type InternshipEntry = {
  period: Bilingual;
  org: Bilingual;
  orgUrl?: string;
  secondaryOrg?: Bilingual;
  secondaryOrgUrl?: string;
  logos: InlineLogo[];
  role: Bilingual;
  location: Bilingual;
  summary: Bilingual;
};

export const internships: InternshipEntry[] = [
  {
    period: { en: "2026.10 – Present", zh: "2026.10 – 至今" },
    org: { en: "Tencent PCG / Tencent Video", zh: "腾讯 PCG / 腾讯视频" },
    orgUrl: "https://v.qq.com/",
    logos: [site.logos.tencent, site.logos.tencentVideo],
    role: {
      en: "Research Intern · Video Foundation Models & World Models",
      zh: "科研实习生 · 视频基模与世界模型",
    },
    location: { en: "China", zh: "中国" },
    summary: {
      en: "Responsible for training and evaluating RallyVideo (video foundation model), building end-to-end video data cleaning and curation pipelines, and researching world-model memory mechanisms and joint audio-video editing.",
      zh: "负责团队视频基础模型 RallyVideo 的训练与评测，搭建数据清洗、质量筛选与样本整理管线，并探索世界模型跨片段记忆机制与音视频联合编辑。",
    },
  },
  {
    period: { en: "2026.04 – Present", zh: "2026.04 – 至今" },
    org: { en: "Shanghai AI Laboratory", zh: "上海人工智能实验室" },
    orgUrl: "https://www.shlab.org.cn/",
    secondaryOrg: {
      en: "Tsinghua Shenzhen International Graduate School",
      zh: "清华大学深圳国际研究生院",
    },
    secondaryOrgUrl: "https://www.sigs.tsinghua.edu.cn/",
    logos: [site.logos.shlab, site.logos.tsinghua],
    role: {
      en: "Research Intern · First Author of PosterMELD",
      zh: "科研实习生 · PosterMELD 第一作者",
    },
    location: { en: "Shanghai / Shenzhen, China", zh: "上海 / 深圳" },
    summary: {
      en: "Architected four specialized agents, six skills, and 24 design templates for PosterMELD, covering paper parsing, layout planning, typesetting, geometric/VLM local repair, and large-scale quality evaluation.",
      zh: "设计实现 PosterMELD 的四类智能体、六项技能与 24 套模板，覆盖论文解析、版面规划、排版与局部修复，并完成 621 篇论文基准的质量评测与消融实验。",
    },
  },
  {
    period: { en: "2026.06 – 2026.07", zh: "2026.06 – 2026.07" },
    org: {
      en: "School of Artificial Intelligence, Shanghai Jiao Tong University",
      zh: "上海交通大学人工智能学院",
    },
    orgUrl: "https://sai.sjtu.edu.cn/",
    logos: [site.logos.sjtu],
    role: {
      en: "Research Intern · Multi-View Video Understanding",
      zh: "科研实习生 · 多视角视频理解与智能判罚",
    },
    location: { en: "Shanghai, China", zh: "上海" },
    summary: {
      en: "Trained and benchmarked multi-view foul recognition models on SoccerNet-MVFoul, achieving an average +2.68 pp gain in validation Macro-F1 across three independent runs.",
      zh: "在 SoccerNet-MVFoul 上训练与对比多视角犯规识别模型，三次独立实验验证集 Macro-F1 平均提升 2.68 个百分点，交付完整可复现代码与实验报告。",
    },
  },
];

export type EducationEntry = {
  period: Bilingual;
  degree: Bilingual;
  institutions: { name: Bilingual; url: string; logo: InlineLogo }[];
  location: Bilingual;
  note?: Bilingual;
};

export const education: EducationEntry[] = [
  {
    period: { en: "2027.09 (Expected)", zh: "预计 2027.09 入学" },
    degree: {
      en: "Joint Ph.D. in Computer Science and Technology",
      zh: "计算机科学与技术 · 联合培养博士",
    },
    institutions: [site.affiliations.sjtu, site.affiliations.sii],
    location: { en: "Shanghai, China", zh: "中国 · 上海" },
  },
  {
    period: { en: "2023.09 – Present", zh: "2023.09 – 至今" },
    degree: {
      en: "B.Eng. in Software Engineering",
      zh: "软件工程 · 本科",
    },
    institutions: [site.affiliations.tongji],
    location: { en: "Shanghai, China", zh: "中国 · 上海" },
    note: {
      en: "GPA 4.79/5.00 (Rank 6/191, Top 3%) · CET-4: 671, CET-6: 618.",
      zh: "GPA 4.79/5.00（专业排名 6/191，前 3%）· 英语四级 671 / 六级 618。",
    },
  },
];

export type HonorEntry = {
  year: string;
  title: Bilingual;
  detail?: Bilingual;
  highlight?: boolean;
};

export const honors: HonorEntry[] = [
  {
    year: "2026",
    title: {
      en: "Tongji University Academic Pioneer",
      zh: "同济大学学术先锋标兵",
    },
    detail: {
      en: "Only 6 undergraduates university-wide; sole recipient in the college",
      zh: "全校仅评选六位本科生，学院唯一获奖者",
    },
    highlight: true,
  },
  {
    year: "2026",
    title: {
      en: "Model Outstanding Student",
      zh: "同济大学优秀学生标兵",
    },
    detail: {
      en: "Top 0.1%, Tongji University",
      zh: "前 0.1%，同济大学",
    },
    highlight: true,
  },
  {
    year: "2026",
    title: { en: "National Scholarship", zh: "国家奖学金" },
    detail: {
      en: "Top 1%, Ministry of Education of China",
      zh: "前 1%，中华人民共和国教育部",
    },
    highlight: true,
  },
  {
    year: "2026",
    title: {
      en: "NBA × AWS BroadcastCode Macau Hackathon — 2nd Place (Silver Award)",
      zh: "AWS 亚马逊 × NBA BroadcastCode 澳门黑客松 · 亚军（银奖）",
    },
    detail: {
      en: "Presented live to Amazon CTO Dr. Werner Vogels & NBA executives",
      zh: "向 Amazon CTO Dr. Werner Vogels 及 NBA 高管现场路演",
    },
    highlight: true,
  },
  {
    year: "2026",
    title: {
      en: "Computer Science Youth Pioneer",
      zh: "计科青年先锋",
    },
    detail: {
      en: "10 recipients campus-wide, Tongji University",
      zh: "全校十位，同济大学",
    },
    highlight: true,
  },
  {
    year: "2026",
    title: {
      en: "TusStar (Qidi) Scholarship",
      zh: "启迪奖学金",
    },
    detail: { en: "Top 1%, Tongji University", zh: "前 1%，同济大学" },
    highlight: true,
  },
  {
    year: "2026",
    title: {
      en: "AWS × NBA AI Agent Algorithm Challenge — 3rd Place",
      zh: "AWS 亚马逊 × NBA AI 智能体算法挑战赛 · 季军",
    },
    detail: {
      en: "AWS Summit Shanghai, advanced to Macau finals",
      zh: "AWS 上海峰会赛区，晋级澳门总决赛",
    },
    highlight: true,
  },
  {
    year: "2026",
    title: {
      en: "China College Students' Career Planning Competition — National Silver Award",
      zh: "全国大学生职业规划大赛 · 全国银奖",
    },
    highlight: true,
  },
  {
    year: "2026",
    title: {
      en: "Xiaohongshu AI Builder — Excellence Award",
      zh: "小红书 AI Builder · 优胜奖",
    },
  },
  {
    year: "2026",
    title: {
      en: "Social Activity Scholarship",
      zh: "社会活动奖学金",
    },
    detail: { en: "Tongji University", zh: "同济大学" },
  },
  {
    year: "2025",
    title: { en: "National Scholarship", zh: "国家奖学金" },
    detail: {
      en: "Top 1%, Ministry of Education of China",
      zh: "前 1%，中华人民共和国教育部",
    },
    highlight: true,
  },
  {
    year: "2025",
    title: {
      en: "China International College Students' Innovation Competition — Shanghai Silver Award",
      zh: "中国国际大学生创新大赛 · 上海市银奖",
    },
  },
  {
    year: "2025",
    title: {
      en: "CUMCM (Undergraduate Mathematical Contest in Modeling) — Shanghai Third Prize",
      zh: "全国大学生数学建模竞赛 · 上海赛区三等奖",
    },
  },
  {
    year: "2025",
    title: {
      en: "Lanqiao Cup Programming Competition — Shanghai Third Prize",
      zh: "蓝桥杯程序设计竞赛 · 上海赛区三等奖",
    },
  },
  {
    year: "2025",
    title: {
      en: "Tongji University Outstanding Student & Social Activity Scholarship",
      zh: "同济大学优秀学生、社会活动奖学金",
    },
  },
  {
    year: "2024",
    title: {
      en: "APMCM Asia-Pacific Mathematical Contest in Modeling — National Second Prize",
      zh: "APMCM 亚太地区大学生数学建模竞赛 · 全国二等奖",
    },
  },
  {
    year: "2024",
    title: {
      en: "First-Class Outstanding Student Scholarship (Top 5%), Outstanding Student & Social Activity Scholarship",
      zh: "优秀学生一等奖学金（前 5%）、同济大学优秀学生、社会活动奖学金",
    },
    detail: { en: "Tongji University", zh: "同济大学" },
  },
];
