import type {
  EducationItem,
  HonorItem,
  LocalizedText,
  NewsItem,
  ProfileLink,
  PublicationItem,
  ResearchInterest,
} from '../types/site';

export interface AdvisorInfo {
  label: LocalizedText;
  name: LocalizedText;
  url: string;
}

export interface AcademicProfile {
  name: LocalizedText;
  handle: string;
  role: LocalizedText;
  affiliation: LocalizedText;
  location: LocalizedText;
  avatar: string;
  bioParagraphs: LocalizedText[];
  advisors: {
    current: AdvisorInfo;
    previous: AdvisorInfo;
  };
  links: ProfileLink[];
}

export const ACADEMIC_PROFILE: AcademicProfile = {
  name: {
    en: 'Zhihong Zheng',
    zh: '郑智鸿',
  },
  handle: 'DiYaGo',
  role: {
    en: 'Ph.D. Student',
    zh: '博士研究生',
  },
  affiliation: {
    en: 'Key Laboratory of Multimedia Trusted Perception and Efficient Computing, Ministry of Education of China, and Fujian Key Laboratory of Urban Intelligent Sensing and Computing, School of Informatics (National Pilot School of Software), Xiamen University',
    zh: '厦门大学信息学院（国家示范性软件学院） · 多媒体可信感知与高效计算教育部重点实验室 · 福建省城市智能感知与计算重点实验室',
  },
  location: {
    en: 'Xiamen, China',
    zh: '中国·厦门',
  },
  avatar: '/avatar.jpg',
  bioParagraphs: [
    {
      en: 'I am currently pursuing the Ph.D. degree at the Key Laboratory of Multimedia Trusted Perception and Efficient Computing, Ministry of Education of China, and the Fujian Key Laboratory of Urban Intelligent Sensing and Computing, School of Informatics (National Pilot School of Software), Xiamen University, advised by Prof. Hanzi Wang.',
      zh: '目前就读于厦门大学信息学院（国家示范性软件学院），隶属于多媒体可信感知与高效计算教育部重点实验室、福建省城市智能感知与计算重点实验室，攻读博士学位，师从王菡子教授。',
    },
    {
      en: 'Earlier, I joined the Institute of Artificial Intelligence (now School of Artificial Intelligence) at Xiamen University in 2024 to pursue my M.S. degree, and transitioned to the Ph.D. program via the successive Master–Ph.D. track in September 2026. Previously, I received my B.S. degree from the School of Software at Jiangxi Agricultural University, advised by Prof. Wenbin Qian.',
      zh: '早些时候，我于 2024 年加入厦门大学人工智能研究院（现人工智能学院）攻读硕士学位，并于 2026 年 9 月硕博连读继续攻读博士学位。此前，我于江西农业大学软件学院获得学士学位，本科期间师从钱文彬教授。',
    },
  ],
  advisors: {
    current: {
      label: {
        en: 'Ph.D. Advisor',
        zh: '博士生导师',
      },
      name: {
        en: 'Prof. Hanzi Wang (王菡子)',
        zh: '王菡子 教授',
      },
      url: 'https://pami.xmu.edu.cn/hanzi/',
    },
    previous: {
      label: {
        en: 'B.S. Advisor',
        zh: '本科导师',
      },
      name: {
        en: 'Prof. Wenbin Qian (钱文彬)',
        zh: '钱文彬 教授',
      },
      url: 'https://ruanjianxy.jxau.edu.cn/info/1017/1170.htm',
    },
  },
  links: [
    {
      id: 'email',
      label: {
        en: 'Email',
        zh: '邮箱',
      },
      href: 'mailto:zhengzhihong@stu.xmu.edu.cn',
      displayText: 'zhengzhihong@stu.xmu.edu.cn',
      external: false,
    },
    {
      id: 'scholar',
      label: {
        en: 'Google Scholar',
        zh: 'Google Scholar',
      },
      href: 'https://scholar.google.com.hk/citations?user=s8zgGwUAAAAJ&hl=zh-CN',
      external: true,
    },
    {
      id: 'orcid',
      label: {
        en: 'ORCID',
        zh: 'ORCID',
      },
      href: 'https://orcid.org/0009-0004-4081-5703',
      displayText: '0009-0004-4081-5703',
      external: true,
    },
    {
      id: 'github',
      label: {
        en: 'GitHub',
        zh: 'GitHub',
      },
      href: 'https://github.com/DiYaGo-zzh',
      displayText: '@DiYaGo-zzh',
      external: true,
    },
  ],
};

export const RESEARCH_INTERESTS: ResearchInterest[] = [
  {
    id: 'ov-vod',
    title: {
      en: 'Open-Vocabulary Video Object Detection',
      zh: '开放词汇视频目标检测',
    },
    description: {
      en: 'Extending video object detection beyond fixed closed-set categories by aligning spatio-temporal visual representations with vision-language semantics.',
      zh: '通过将时空视觉表征与视觉-语言语义对齐，突破固定封闭类别限制，实现开放词汇场景下的视频目标检测。',
    },
    keywords: ['Open-Vocabulary', 'Video Understanding', 'Object Detection'],
  },
  {
    id: 'knowledge-distillation',
    title: {
      en: 'Knowledge Distillation',
      zh: '知识蒸馏',
    },
    description: {
      en: 'Transferring rich representations from large foundation models into compact, efficient architectures for downstream perception tasks.',
      zh: '将大规模基础模型中的丰富语义与表征能力迁移至轻量高效网络，服务下游视觉感知任务。',
    },
    keywords: ['Model Compression', 'Representation Transfer', 'Efficiency'],
  },
  {
    id: 'computer-vision',
    title: {
      en: 'Computer Vision',
      zh: '计算机视觉',
    },
    description: {
      en: 'Exploring robust, generalizable visual perception across dynamic video streams and open-world environments.',
      zh: '面向动态视频流与开放世界环境，探索稳健、泛化能力强的视觉感知方法。',
    },
    keywords: ['Visual Perception', 'Multimodal Learning', 'Video Analysis'],
  },
];

export const RECENT_NEWS: NewsItem[] = [
  {
    id: 'news-phd-2026',
    date: '2026-09',
    dateLabel: {
      en: 'Sep 2026',
      zh: '2026.09',
    },
    tag: {
      en: 'Milestone',
      zh: '学业进展',
    },
    content: {
      en: 'Transitioned into the Ph.D. program via the successive Master–Ph.D. track at the School of Informatics (National Pilot School of Software), Xiamen University.',
      zh: '通过硕博连读继续在厦门大学信息学院（国家示范性软件学院）攻读博士学位。',
    },
  },
  {
    id: 'news-scholarship-2025',
    date: '2025-10',
    dateLabel: {
      en: 'Oct 2025',
      zh: '2025.10',
    },
    tag: {
      en: 'Honor',
      zh: '荣誉获奖',
    },
    content: {
      en: 'Awarded the National Scholarship for Graduate Students (2025).',
      zh: '荣获 2025 年研究生国家奖学金。',
    },
  },
  {
    id: 'news-acmmm-2025',
    date: '2025-07-05',
    dateLabel: {
      en: 'Jul 2025',
      zh: '2025.07',
    },
    tag: {
      en: 'Publication',
      zh: '论文录用',
    },
    content: {
      en: 'Our paper "OV-VOD: Open-Vocabulary Video Object Detection" was accepted by ACM MM 2025!',
      zh: '论文《OV-VOD: Open-Vocabulary Video Object Detection》被 ACM MM 2025 录用！',
    },
    link: {
      label: {
        en: 'Paper PDF',
        zh: '查看论文',
      },
      href: 'https://openreview.net/pdf?id=c0dhHpvHIM',
    },
  },
];

export const HONORS: HonorItem[] = [
  {
    id: 'national-scholarship-2025',
    year: '2025.10',
    title: {
      en: 'National Scholarship for Graduate Students',
      zh: '研究生国家奖学金',
    },
    issuer: {
      en: "Ministry of Education of the People's Republic of China",
      zh: '中华人民共和国教育部',
    },
    level: {
      en: 'National Honor',
      zh: '国家级荣誉',
    },
    description: {
      en: 'Awarded to outstanding graduate students in recognition of academic excellence and research achievements.',
      zh: '授予在学术科研与综合素质方面表现突出的研究生，为研究生阶段最高荣誉之一。',
    },
  },
];

export const PUBLICATIONS: PublicationItem[] = [
  {
    id: 'zheng2025ovvod',
    title: 'OV-VOD: Open-Vocabulary Video Object Detection',
    authors: [
      { name: 'Zhihong Zheng', isMe: true },
      { name: 'Yang Cao' },
      { name: 'Junlong Gao' },
      { name: 'Hanzi Wang', isCorresponding: true },
    ],
    venue: 'Proceedings of the 33rd ACM International Conference on Multimedia (ACM MM)',
    venueShort: 'ACM MM 2025',
    year: 2025,
    pages: '489-498',
    doi: '10.1145/3746027.3755402',
    doiUrl: 'https://doi.org/10.1145/3746027.3755402',
    pdfUrl: 'https://openreview.net/pdf?id=c0dhHpvHIM',
    category: 'conference',
    summary: {
      en: 'We are the first to explore the task setting and evaluation benchmark for video object detection under the open-vocabulary paradigm, and we also propose a new baseline method for open-vocabulary video object detection.',
      zh: '本文首次探索了开放词汇范式下的视频目标检测任务设定与评测基准，并提出了一种全新的开放词汇视频目标检测基线方法。',
    },
    bibtex: `@inproceedings{zheng2025ovvod,
  title     = {OV-VOD: Open-Vocabulary Video Object Detection},
  author    = {Zheng, Zhihong and Cao, Yang and Gao, Junlong and Wang, Hanzi},
  booktitle = {Proceedings of the 33rd ACM International Conference on Multimedia (ACM MM)},
  pages     = {489--498},
  year      = {2025},
  doi       = {10.1145/3746027.3755402},
  url       = {https://doi.org/10.1145/3746027.3755402}
}`,
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'xmu-phd',
    period: {
      en: 'Sep 2026 – Present',
      zh: '2026年9月 – 至今',
    },
    degree: {
      en: 'Ph.D. Student (Successive M.S.–Ph.D. Track)',
      zh: '博士研究生（硕博连读）',
    },
    major: {
      en: 'Key Laboratory of Multimedia Trusted Perception and Efficient Computing (MOE) & Fujian Key Laboratory of Urban Intelligent Sensing and Computing',
      zh: '多媒体可信感知与高效计算教育部重点实验室 · 福建省城市智能感知与计算重点实验室',
    },
    institution: {
      en: 'School of Informatics (National Pilot School of Software), Xiamen University',
      zh: '厦门大学信息学院（国家示范性软件学院）',
    },
    advisor: {
      name: {
        en: 'Prof. Hanzi Wang',
        zh: '王菡子 教授',
      },
      url: 'https://pami.xmu.edu.cn/hanzi/',
    },
  },
  {
    id: 'xmu-ms',
    period: {
      en: 'Sep 2024 – Jun 2026',
      zh: '2024年9月 – 2026年6月',
    },
    degree: {
      en: 'M.S. Student',
      zh: '硕士研究生',
    },
    major: {
      en: 'Key Laboratory of Multimedia Trusted Perception and Efficient Computing (MOE) & Fujian Key Laboratory of Urban Intelligent Sensing and Computing',
      zh: '多媒体可信感知与高效计算教育部重点实验室 · 福建省城市智能感知与计算重点实验室',
    },
    institution: {
      en: 'Institute of Artificial Intelligence (now School of Artificial Intelligence), Xiamen University',
      zh: '厦门大学人工智能研究院（现人工智能学院）',
    },
    advisor: {
      name: {
        en: 'Prof. Hanzi Wang',
        zh: '王菡子 教授',
      },
      url: 'https://pami.xmu.edu.cn/hanzi/',
    },
  },
  {
    id: 'jxau-bs',
    period: {
      en: 'Sep 2020 – Jun 2024',
      zh: '2020年9月 – 2024年6月',
    },
    degree: {
      en: 'B.S.',
      zh: '本科 / 学士',
    },
    major: {
      en: 'School of Software',
      zh: '软件学院',
    },
    institution: {
      en: 'Jiangxi Agricultural University',
      zh: '江西农业大学',
    },
    advisor: {
      name: {
        en: 'Prof. Wenbin Qian',
        zh: '钱文彬 教授',
      },
      url: 'https://ruanjianxy.jxau.edu.cn/info/1017/1170.htm',
    },
  },
];
