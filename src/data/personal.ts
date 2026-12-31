import type { FieldNote, HobbyItem, LocalizedText } from '../types/site';

export interface PersonalProfile {
  title: LocalizedText;
  subtitle: LocalizedText;
  intro: LocalizedText;
}

export const PERSONAL_PROFILE: PersonalProfile = {
  title: {
    en: 'Through Quiet Light & Distant Ridges',
    zh: '于微光与山海之间',
  },
  subtitle: {
    en: 'Photography, coastal walks, and unhurried notes from life outside research.',
    zh: '记录科研之外的风光摄影、海岸漫步与片刻随笔。',
  },
  intro: {
    en: 'Away from training logs and experiments, I chase sunset alpenglow over Nyingchi snow peaks, walk volcanic coastlines across Jeju and Xiamen, wander evening markets, and point lenses toward deep-sky nebulae.',
    zh: '在实验与论文之外，我喜欢在林芝守候雪山的日落金山、沿着济州与厦门的海湾漫步、穿梭暮色夜市，也偶尔把镜头对准深空星云。',
  },
};

export const HOBBIES: HobbyItem[] = [
  {
    id: 'landscape-photography',
    icon: 'camera',
    title: {
      en: 'Landscape & Deep-Sky Photography',
      zh: '风光与深空摄影',
    },
    subtitle: {
      en: 'Nyingchi sunset alpenglow, surf-washed coasts & distant nebulae',
      zh: '林芝雪山日落金山、海蚀礁岸与深空星云',
    },
    description: {
      en: 'Drawn to Nyingchi ridges glowing gold at sunset on Nikon Z DX—from Namcha Barwa at Sosong Village to Basum Tso—alongside volcanic cliffs on iPhone 17 Pro & Luna Ultra and deep-sky exposures of the Orion Nebula.',
      zh: '偏爱用 Nikon Z DX 记录林芝雪山日落金山——从索松村远眺南迦巴瓦峰到巴松措暮色，用 iPhone 17 Pro 实况与影石 Luna Ultra 捕捉海岸浪花，以及深夜面向猎户座大星云等深空天体的长时间曝光。',
    },
    tags: [
      { en: 'Nyingchi Alpenglow', zh: '日落金山' },
      { en: 'Live Coasts', zh: '实况山海' },
      { en: 'Deep Sky · M42', zh: '深空摄影' },
    ],
  },
  {
    id: 'trail-wandering',
    icon: 'compass',
    title: {
      en: 'Mountain & Coastal Walks',
      zh: '山野与海岸漫步',
    },
    subtitle: {
      en: 'Slow routes along Nyingchi valleys, Olle trails & sea cliffs',
      zh: '沿着雅鲁藏布江谷、巴松措岸与偶来小路前行',
    },
    description: {
      en: 'Walking riverside paths in Sosong Village, quiet shores at Songtsam Linka Basongcuo, or coastal trails like Jeju Olle Routes 7 & 10 and Tong’an Bay is my favorite way to clear the mind between research milestones.',
      zh: '在研究间隙走过林芝索松村江畔与松赞巴松措林卡的静谧湖岸，或沿着济州偶来小路 7 号线、10 号线与厦门同安湾漫步，是清空思绪、重新找回节奏的最好方式。',
    },
    tags: [
      { en: 'Nyingchi & Basum Tso', zh: '林芝与巴松措' },
      { en: 'Olle & Bay Trails', zh: '海湾步道' },
    ],
  },
  {
    id: 'visual-storytelling',
    icon: 'film',
    title: {
      en: 'Cinema & Color Grading',
      zh: '影像与色彩叙事',
    },
    subtitle: {
      en: 'Framing, pacing & restrained tonal palettes',
      zh: '构图节奏与克制的色调表达',
    },
    description: {
      en: 'Observing how films and visual essays balance warm twilight highlights against deep slate shadows—and bringing that quiet discipline into photography and design.',
      zh: '着迷于电影与视觉散文中对暖色高光与冷调阴影的平衡，并把这种克制的审美延续到日常摄影与网页设计中。',
    },
    tags: [
      { en: 'Color Study', zh: '色彩情绪' },
      { en: 'Visual Essays', zh: '视觉随笔' },
    ],
  },
  {
    id: 'creative-tools',
    icon: 'code',
    title: {
      en: 'Craft & Minimal Tools',
      zh: '器物与极简工具',
    },
    subtitle: {
      en: 'Clean typography, EXIF/Live Photo workflows & calm software',
      zh: '排版美学、EXIF 与实况照片工作流',
    },
    description: {
      en: 'Building lightweight personal utilities, organizing EXIF, GPS, and Live Photo video pipelines, and refining small digital spaces that feel calm, fast, and uncluttered.',
      zh: '喜欢折腾轻量个人小工具、梳理图片 EXIF、GPS 与 Live Photo 视频处理脚本，打磨快速、安静、没有多余噪音的数字空间。',
    },
    tags: [
      { en: 'Typography', zh: '排版' },
      { en: 'EXIF & Live Pipeline', zh: 'EXIF 与实况流' },
    ],
  },
];

export const FIELD_NOTES: FieldNote[] = [
  {
    id: 'note-alpine-first-light',
    date: '2025-12',
    location: {
      en: 'Sosong Village & Basum Tso, Nyingchi',
      zh: '林芝 · 索松村与巴松措（松赞巴松措林卡）',
    },
    title: {
      en: 'Sunset Alpenglow from Namcha Barwa to Basum Tso',
      zh: '从南迦巴瓦峰到巴松措的日落金山',
    },
    excerpt: {
      en: 'Across the Yarlung Tsangpo River at Sosong Village and along the tranquil shores of Songtsam Linka Basongcuo, dusk turns cold indigo valley slopes golden—lingering longest on the highest snow spires before nightfall.',
      zh: '在林芝索松村隔着雅鲁藏布江守望“刺破天际的长矛”南迦巴瓦峰，也在松赞巴松措林卡静谧湖岸与暮色牧场前迎接日落金山——直到夜幕降临前，余晖仍温柔停留在最高雪峰尖端。',
    },
    tag: {
      en: 'Sunset Alpenglow',
      zh: '日落金山',
    },
  },
  {
    id: 'note-orion-deep-sky',
    date: 'M42 · NGC 1977',
    location: {
      en: 'Deep Sky · Orion Constellation',
      zh: '深空夜幕 · 猎户座星区',
    },
    title: {
      en: 'Gathering Photons from 1,344 Light-Years Away',
      zh: '收集来自一千三百余光年外的光子',
    },
    excerpt: {
      en: 'Pointing optics at Messier 42 trades instant street framing for patient tracking—letting rosy ionized hydrogen clouds and the blue Running Man Nebula emerge above the Trapezium cluster.',
      zh: '把镜头对准猎户座大星云，需要的不再是街头抓拍的敏捷，而是耐心的赤道仪跟踪——让玫瑰色的电离氢云气、M43 与上方的蓝色奔跑者星云从漆黑天幕中缓缓浮现。',
    },
    tag: {
      en: 'Deep Sky',
      zh: '深空摄影',
    },
  },
  {
    id: 'note-jeju-volcanic-shore',
    date: '2026-10',
    location: {
      en: 'Seogwipo & Sagye Coast, Jeju',
      zh: '韩国济州 · 西归浦与沙溪海岸',
    },
    title: {
      en: 'Basalt Cliffs, Live Tides & Iridescent Clouds',
      zh: '火山崖壁、实况潮声与虹彩流云',
    },
    excerpt: {
      en: 'Along Jeju Olle trails from Hwangwuji and Oedolgae to Yongmeori and Songaksan, shifting clouds turn black basalt surf from moody silver overcast to turquoise water beneath Sanbangsan.',
      zh: '从黄牛地、独立岩走到龙头海岸、沙溪黑沙滩与松岳山，海风与云层在几分钟内就能切换整片海湾的脾气——时而是银灰阴云下的白浪拍礁，时而是山房山畔清澈见底的碧水虹云。',
    },
    tag: {
      en: 'Volcanic Coast',
      zh: '海岛礁岸',
    },
  },
];
