import type { LocalizedText, PhotoCategory, PhotoItem } from '../types/site';

export const GALLERY_CATEGORIES: { id: PhotoCategory; label: LocalizedText }[] = [
  {
    id: 'all',
    label: { en: 'All', zh: '全部' },
  },
  {
    id: 'coast',
    label: { en: 'Coast', zh: '海岸' },
  },
  {
    id: 'mountain',
    label: { en: 'Mountain', zh: '山峦' },
  },
  {
    id: 'night',
    label: { en: 'Night', zh: '星空' },
  },
  {
    id: 'urban',
    label: { en: 'City', zh: '城市' },
  },
];

export const PHOTOS: PhotoItem[] = [
  {
    id: 'xiamen-sunset-coast',
    src: '/photos/samples/xiamen-sunset-coast.svg',
    width: 1200,
    height: 800,
    category: 'coast',
    title: {
      en: 'Island Dusk & Tidal Glow',
      zh: '屿海暮色与潮汐余晖',
    },
    location: {
      en: 'Xiamen Coastline (Sample Scene)',
      zh: '厦门海滨（示例场景）',
    },
    date: '2026-08-18',
    story: {
      en: 'Terracotta twilight lingering over calm island silhouettes while the receding tide mirrors a narrow band of warm evening light.',
      zh: '暮色在岛屿剪影后缓缓铺开，退潮后的平静海湾映出一道温暖的金色光带。',
    },
    exif: {
      camera: 'Full-Frame Mirrorless',
      lens: '24–70mm f/2.8',
      focalLength: '35mm',
      aperture: 'f/8.0',
      shutter: '1/15s',
      iso: '100',
    },
    isSample: true,
  },
  {
    id: 'misty-peaks-dawn',
    src: '/photos/samples/misty-peaks-dawn.svg',
    width: 900,
    height: 1200,
    category: 'mountain',
    title: {
      en: 'Layered Mist at First Light',
      zh: '破晓千峰与流岚',
    },
    location: {
      en: 'Eastern Ridges (Sample Scene)',
      zh: '晨雾山脊（示例场景）',
    },
    date: '2026-06-04',
    story: {
      en: 'Vertical portrait composition capturing drifting valley fog between steep granite crests just as dawn warms the upper ridges.',
      zh: '竖幅构图记录清晨山谷间流动的云雾，初升曦光为远方群峰染上一层淡暖色。',
    },
    exif: {
      camera: 'Full-Frame Mirrorless',
      lens: '70–200mm f/4',
      focalLength: '105mm',
      aperture: 'f/9.0',
      shutter: '1/125s',
      iso: '200',
    },
    isSample: true,
  },
  {
    id: 'alpine-starry-ridge',
    src: '/photos/samples/alpine-starry-ridge.svg',
    width: 1200,
    height: 800,
    category: 'night',
    title: {
      en: 'Starlight Over the Glacial Ridge',
      zh: '冰川山脊上的银河微光',
    },
    location: {
      en: 'Alpine Pass (Sample Scene)',
      zh: '高山垭口（示例场景）',
    },
    date: '2026-05-19',
    story: {
      en: 'Clear high-altitude midnight sky arcing above jagged snow peaks, with faint constellation reflections resting on the glacial tarn.',
      zh: '高海拔深夜清澈天幕下的雪峰剪影，星辰微光倒映在静谧的高山海子之中。',
    },
    exif: {
      camera: 'Full-Frame Mirrorless',
      lens: '14mm f/1.8',
      focalLength: '14mm',
      aperture: 'f/1.8',
      shutter: '15s',
      iso: '3200',
    },
    isSample: true,
  },
  {
    id: 'rainy-harbor-lights',
    src: '/photos/samples/rainy-harbor-lights.svg',
    width: 960,
    height: 1200,
    category: 'urban',
    title: {
      en: 'Rain-Washed Harbor Blue Hour',
      zh: '雨夜港湾与蓝调灯火',
    },
    location: {
      en: 'Harbor Waterfront (Sample Scene)',
      zh: '海港长堤（示例场景）',
    },
    date: '2026-03-27',
    story: {
      en: 'Soft rainfall blurs the boundary between suspension bridge beacons, distant city windows, and shimmering amber reflections along wet pavement.',
      zh: '细雨模糊了跨海大桥灯火与对岸楼宇窗光的边界，在湿润的临海步道拉出细长光影。',
    },
    exif: {
      camera: 'Full-Frame Mirrorless',
      lens: '50mm f/1.4',
      focalLength: '50mm',
      aperture: 'f/2.2',
      shutter: '1/40s',
      iso: '800',
    },
    isSample: true,
  },
  {
    id: 'golden-horizon',
    src: '/photos/samples/golden-horizon.svg',
    width: 1400,
    height: 600,
    category: 'coast',
    title: {
      en: 'Panoramic Golden Horizon',
      zh: '广角金辉海平线',
    },
    location: {
      en: 'Southern Headland (Sample Scene)',
      zh: '南端岬角（示例场景）',
    },
    date: '2026-02-11',
    story: {
      en: 'Wide panoramic sweep following high evening clouds and gentle surf lines stretching along a quiet coastal headland.',
      zh: '宽幅视角下的黄昏海岬，高空卷云与层层涌向沙滩的金色浪线彼此呼应。',
    },
    exif: {
      camera: 'Full-Frame Mirrorless',
      lens: '24mm f/1.4',
      focalLength: '24mm',
      aperture: 'f/11',
      shutter: '1/60s',
      iso: '100',
    },
    isSample: true,
  },
  {
    id: 'quiet-bamboo-valley',
    src: '/photos/samples/quiet-bamboo-valley.svg',
    width: 1200,
    height: 900,
    category: 'mountain',
    title: {
      en: 'After-Rain Bamboo Ravine',
      zh: '雨后翠谷竹影',
    },
    location: {
      en: 'Misty Bamboo Grove (Sample Scene)',
      zh: '幽篁山谷（示例场景）',
    },
    date: '2026-01-22',
    story: {
      en: 'Filtered silver mist drifting through layered bamboo stalks and a slender hillside waterfall after an early morning shower.',
      zh: '晨雨初歇后，薄雾在错落竹林间缓缓游走，远处山壁挂着一道细细的清泉。',
    },
    exif: {
      camera: 'Full-Frame Mirrorless',
      lens: '35mm f/1.4',
      focalLength: '35mm',
      aperture: 'f/5.6',
      shutter: '1/80s',
      iso: '400',
    },
    isSample: true,
  },
];
