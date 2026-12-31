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
    en: 'Away from training logs and experiments, I chase alpine sunrise along snowy ridges, walk volcanic coastlines across Jeju and Xiamen, wander evening markets, and point lenses toward deep-sky nebulae.',
    zh: '在实验与论文之外，我喜欢追逐雪山的日照金山、沿着济州与厦门的海湾漫步、穿梭暮色夜市，也偶尔把镜头对准深空星云。',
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
      en: 'Alpine first light, surf-washed coasts & distant nebulae',
      zh: '雪山晨曦、海蚀礁岸与深空星云',
    },
    description: {
      en: 'Drawn to alpine ridges catching sunrise on Nikon Z DX, volcanic cliffs and Live Photo tides on iPhone 17 Pro & Luna Ultra, and deep-sky exposures aimed at the Orion Nebula.',
      zh: '偏爱用 Nikon Z DX 记录雪山日照金山，用 iPhone 17 Pro 实况与影石 Luna Ultra 捕捉海岸浪花，以及深夜面向猎户座大星云等深空天体的长时间曝光。',
    },
    tags: [
      { en: 'Alpine Sunrise', zh: '日照金山' },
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
      en: 'Slow routes along glacial rivers, Olle trails & sea cliffs',
      zh: '沿着冰川河谷、偶来小路与海崖步道前行',
    },
    description: {
      en: 'Walking glacial valleys, quiet lakeshores, or coastal paths like Jeju Olle Routes 7 & 10 and Tong’an Bay is my favorite way to clear the mind between research milestones.',
      zh: '在研究间隙穿行于雪山河谷、静谧湖岸，或沿着济州偶来小路 7 号线、10 号线与厦门同安湾漫步，是清空思绪、重新找回节奏的最好方式。',
    },
    tags: [
      { en: 'Alpine Valleys', zh: '雪山河谷' },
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
      en: 'Alpine Valley & Glacial Lakes',
      zh: '雪山河谷与冰湖',
    },
    title: {
      en: 'Wait for the Ridge to Catch Fire',
      zh: '等待山脊亮起的那几分钟',
    },
    excerpt: {
      en: 'Before sunrise reaches the valley floor, the highest snow ridges already glow warm gold against cold indigo slopes—contrasting rushing glacial rapids below with still mirror-like lakes.',
      zh: '在阳光尚未落进山谷之前，高处的雪山尖峰已经率先燃起暖金色微光；下方冰川急流奔涌、静湖波光微漾，冷暖就在一瞬间拉开层次。',
    },
    tag: {
      en: 'Alpine Light',
      zh: '雪山晨光',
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
