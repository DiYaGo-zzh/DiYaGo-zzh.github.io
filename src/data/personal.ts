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
    en: 'Away from training logs and experiments, I spend time chasing coastal twilight in Xiamen, hiking misty ridges, and noticing how light reshapes quiet places.',
    zh: '在实验与论文之外，我喜欢在厦门的海岸线等待日落与蓝调时刻，走进雾气缭绕的山谷，用镜头保留光影变化与安静的瞬间。',
  },
};

export const HOBBIES: HobbyItem[] = [
  {
    id: 'landscape-photography',
    icon: 'camera',
    title: {
      en: 'Landscape Photography',
      zh: '风光摄影',
    },
    subtitle: {
      en: 'Natural light, slow shutters & atmospheric depth',
      zh: '自然光影、慢门长曝与空气透视感',
    },
    description: {
      en: 'Drawn to coastlines at dusk, layered mountain mist at dawn, and night skies above quiet ridges—waiting patiently for fleeting color and clean compositions.',
      zh: '偏爱暮色中的海岸线、破晓时分流动的山岚以及高山之上的清澈星空，享受耐心等待光线落下的过程。',
    },
    tags: [
      { en: 'Coastal Twilight', zh: '海滨暮色' },
      { en: 'Long Exposure', zh: '长曝光' },
      { en: 'Astrophotography', zh: '星空夜景' },
    ],
  },
  {
    id: 'trail-wandering',
    icon: 'compass',
    title: {
      en: 'Hiking & Coastal Walks',
      zh: '徒步与看海',
    },
    subtitle: {
      en: 'Slow routes along trails and seafronts',
      zh: '用脚步丈量山径与海湾',
    },
    description: {
      en: 'Walking unfamiliar ridgelines or familiar island ring roads is my favorite way to clear the mind and reset perspective between research milestones.',
      zh: '在研究间隙沿着环岛海岸线散步或登上山脊，是清空思绪、重新找回节奏的最好方式。',
    },
    tags: [
      { en: 'Ridgelines', zh: '山脊徒步' },
      { en: 'Island Roads', zh: '环岛漫步' },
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
      en: 'Observing how films and visual essays use shadow, grain, and spatial rhythm—and bringing that quiet discipline into photography and interface design.',
      zh: '着迷于电影与视觉散文中对阴影、留白和空间节奏的运用，并把这种克制的审美延续到日常摄影与网页设计中。',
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
      en: 'Clean typography, EXIF workflows & calm software',
      zh: '排版美学、EXIF 整理与简洁工具',
    },
    description: {
      en: 'Building lightweight personal utilities, organizing metadata pipelines, and refining small digital spaces that feel calm, fast, and uncluttered.',
      zh: '喜欢折腾轻量个人小工具、梳理图片元数据工作流，打磨快速、安静、没有多余噪音的数字空间。',
    },
    tags: [
      { en: 'Typography', zh: '排版' },
      { en: 'EXIF Pipeline', zh: 'EXIF 工作流' },
    ],
  },
];

export const FIELD_NOTES: FieldNote[] = [
  {
    id: 'note-blue-hour-coast',
    date: '2026-08',
    location: {
      en: 'Xiamen Coastline',
      zh: '厦门海岸线',
    },
    title: {
      en: 'The Ten Minutes After Sunset',
      zh: '日落后的十分钟',
    },
    excerpt: {
      en: 'Right after the sun dips behind the islands, the sea stops glaring and starts acting like a mirror—holding warm terracotta clouds on one side and cool slate indigo on the other.',
      zh: '太阳沉入海岛之后的那十分钟，海面不再刺眼，而是像镜面一样同时承接暖橘色的余晖与冷冽的蓝调天光。',
    },
    tag: {
      en: 'Coastal Light',
      zh: '海滨光影',
    },
  },
  {
    id: 'note-dawn-mist',
    date: '2026-05',
    location: {
      en: 'Highland Ridge',
      zh: '山间高地',
    },
    title: {
      en: 'When Fog Draws the Depth Map',
      zh: '当薄雾勾勒出景深',
    },
    excerpt: {
      en: 'Morning haze simplifies noisy mountain terrain into clean ink-wash layers. Every ridge separates naturally by contrast alone, reminding me why atmospheric perspective matters in both vision and art.',
      zh: '清晨山雾会把繁杂的山体简化为层层叠叠的水墨轮廓。仅靠对比度衰减就能自然拉开前后景深，这也是自然界最迷人的视觉层次。',
    },
    tag: {
      en: 'Mountain Dawn',
      zh: '晨雾山峦',
    },
  },
  {
    id: 'note-rainy-harbor',
    date: '2026-03',
    location: {
      en: 'Harbor Promenade',
      zh: '港口夜色',
    },
    title: {
      en: 'Reflections on Wet Stone',
      zh: '雨后石板路上的倒影',
    },
    excerpt: {
      en: 'Rainy evenings double the city lights. A wet pavement turns ordinary streetlamps and harbor beacons into vertical brushstrokes across dark slate.',
      zh: '雨夜会让城市的灯光翻倍。被雨水浸润的石板地面把寻常路灯与港湾灯塔拉成深色画布上纵向延伸的笔触。',
    },
    tag: {
      en: 'Rainy Night',
      zh: '雨夜街头',
    },
  },
];
