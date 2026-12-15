import type { Bilingual } from "@data/site";
import type { EntryLink } from "@data/publications";

export type Project = {
  title: Bilingual;
  badge: Bilingual;
  meta: Bilingual;
  repo: string;
  links?: EntryLink[];
  highlights: Bilingual<string[]>;
  image: {
    src: string;
    alt: string;
  };
};

export type CompactProject = {
  tag: Bilingual;
  title: string;
  repo: string;
  summary: Bilingual;
};

export const featuredProjects: Project[] = [
  {
    title: {
      en: "GameBuddy: AI Basketball Companion",
      zh: "GameBuddy：音视频观赛解读与增强回放助手",
    },
    badge: {
      en: "2nd Place · Silver",
      zh: "黑客松亚军 · 银奖",
    },
    meta: {
      en: "NBA × AWS BroadcastCode 2026 Hackathon, Zhuhai–Macau · Oct 2026",
      zh: "NBA × AWS BroadcastCode 2026 珠海—澳门黑客松 · 2026.10",
    },
    repo: "https://github.com/imhaojie/BroadcastCode-2026",
    links: [
      {
        label: { en: "Code", zh: "代码" },
        href: "https://github.com/imhaojie/BroadcastCode-2026",
        kind: "code",
      },
    ],
    highlights: {
      en: [
        "Built in 12 hours on AWS (SageMaker, Bedrock AgentCore, Step Functions, Lambda, S3, CloudFront): trains a Qwen2.5-3B evidence scout via QLoRA and grouped policy gradient to ground multimodal commentary and data-annotated replay overlays across 33 players, 4 games, and 1,993 records.",
        "Presented our live demo to Amazon CTO Dr. Werner Vogels and NBA executives, winning 2nd Place overall (Silver Award).",
      ],
      zh: [
        "12 小时内基于 AWS（SageMaker、Bedrock AgentCore、Step Functions、Lambda、S3、CloudFront）端到端交付：采用 QLoRA 与分组策略梯度训练 Qwen2.5-3B 证据检索模型，结合多模态 Agent 输出带数据标注的增强视频，覆盖 33 名球员、4 场比赛、1,993 条记录。",
        "向 Amazon CTO Dr. Werner Vogels 及 NBA 高管现场路演并获高度评价，荣获全场第二名（银奖）。",
      ],
    },
    image: {
      src: "/assets/gamebuddy-demo.jpg",
      alt: "GameBuddy basketball companion demo video opening frame",
    },
  },
  {
    title: {
      en: "DraftCode: NBA Draft War Room",
      zh: "DraftCode：多智能体 NBA 选秀预测系统",
    },
    badge: {
      en: "3rd Place",
      zh: "上海赛区季军",
    },
    meta: {
      en: "AWS Summit Shanghai 2026 Hackathon · Jun 2026",
      zh: "AWS 亚马逊上海峰会黑客松 · 2026.06",
    },
    repo: "https://github.com/imhaojie/draftcode",
    links: [
      {
        label: { en: "Code", zh: "代码" },
        href: "https://github.com/imhaojie/draftcode",
        kind: "code",
      },
    ],
    highlights: {
      en: [
        "Fuses player potential, expert mocks, and market odds across 30 team-specific GM agents, invoking LLMs only when signals disagree while running 1,500 deterministic Monte Carlo simulations and the Hungarian algorithm for duplicate-free 30-pick slates.",
        "Delivered in 24 hours on AWS serverless infrastructure (SAM, Fargate, DynamoDB, Step Functions, Lambda, S3) with confidence scores and auditable reasoning trails; placed 3rd and advanced to the Macau round.",
      ],
      zh: [
        "融合球员潜力、专家模拟选秀与市场赔率三类信号，构建 30 个球队 GM Agent，在信号分歧时调用大模型裁决，结合 1,500 次蒙特卡洛模拟与匈牙利算法生成无重复的 30 顺位预测。",
        "24 小时内基于 AWS Serverless（SAM、Fargate、DynamoDB、Step Functions、Lambda、S3）交付可运行预测程序与可核验审计页面，获得季军并晋级澳门赛段。",
      ],
    },
    image: {
      src: "/assets/draftcode-architecture.png",
      alt: "DraftCode system architecture for the NBA draft prediction war room",
    },
  },
  {
    title: {
      en: "VoxSprite: Playable Voice-Sampling Instrument",
      zh: "VoxSprite：软硬结合人声采样乐器",
    },
    badge: {
      en: "Excellence Award",
      zh: "AI Builder 优胜奖",
    },
    meta: {
      en: "Xiaohongshu AI Builder · May 2026",
      zh: "小红书 AI Builder · 2026.05",
    },
    repo: "https://github.com/imhaojie/VoxSprite",
    links: [
      {
        label: { en: "Code", zh: "代码" },
        href: "https://github.com/imhaojie/VoxSprite",
        kind: "code",
      },
    ],
    highlights: {
      en: [
        "Records any voice sample in the browser, pitches it across a playable keyboard range with low-latency Web Audio synthesis, and pairs it with an ESP32-S3 hardware keyboard and reactive LEDs.",
      ],
      zh: [
        "在浏览器中采集任意声音并通过低延迟 Web Audio 实时变调映射至琴键，同时联动 ESP32-S3 实体按键与动态 LED 反馈，让任意人声成为可演奏乐器。",
      ],
    },
    image: {
      src: "/assets/voxsprite-app.png",
      alt: "VoxSprite desktop app: sprite roster, stage, and a Do-Re-Mi key row",
    },
  },
];

export const compactProjects: CompactProject[] = [
  {
    tag: { en: "C++ · Cocos2d-x", zh: "C++ · Cocos2d-x" },
    title: "Stardew-Valley",
    repo: "https://github.com/imhaojie/Stardew-Valley",
    summary: {
      en: "Coursework game systems project implementing map scenes, collision detection, character control, inventory, and farming simulation mechanics.",
      zh: "基于 Cocos2d-x 的游戏系统课程项目，实现地图场景交互、角色控制、碰撞检测、背包系统与农场模拟机制。",
    },
  },
];
