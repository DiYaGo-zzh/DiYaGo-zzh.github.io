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
    id: '01-alpine-sunrise-river',
    src: '/photos/gallery/01-alpine-sunrise-river.jpg',
    width: 1086,
    height: 724,
    category: 'mountain',
    title: {
      en: 'Golden Sunrise Over Snow Peaks & River',
      zh: '日照金山与奔涌河谷',
    },
    location: {
      en: 'Alpine Valley',
      zh: '雪山河谷',
    },
    story: {
      en: 'First sunlight catching the jagged snowy ridge high above shadowy valley walls, while cold glacier-fed rapids rush past dark boulders below.',
      zh: '清晨第一缕阳光点燃深谷之上的绵延雪峰，谷底冷冽的冰川急流正拍打巨石奔涌向前。',
    },
  },
  {
    id: '02-alpine-golden-peaks',
    src: '/photos/gallery/02-alpine-golden-peaks.jpg',
    width: 1086,
    height: 724,
    category: 'mountain',
    title: {
      en: 'Twin Peaks Lit by First Light',
      zh: '晨曦初染的雪峰群',
    },
    location: {
      en: 'Alpine Meadow',
      zh: '高原草甸',
    },
    story: {
      en: 'Warm amber dawn glow striking high rocky summits across a wide valley meadow as pastel rose clouds drift overhead.',
      zh: '开阔草甸尽头，高耸雪峰在微红朝云下染上金光，与尚处阴影中的山谷形成强烈冷暖对比。',
    },
  },
  {
    id: '03-alpine-pasture-peaks',
    src: '/photos/gallery/03-alpine-pasture-peaks.jpg',
    width: 1086,
    height: 724,
    category: 'mountain',
    title: {
      en: 'Grazing Beneath Golden Ridges',
      zh: '金顶下的林间牧场',
    },
    location: {
      en: 'Alpine Pasture',
      zh: '雪山牧场',
    },
    story: {
      en: 'Quiet morning life in a dry mountain pasture framed by dark branches while distant sunlit peaks rise sharply above the blue ridge.',
      zh: '枝影交错的高原牧场清晨，一抹金色日光正越过幽蓝近山落在远处陡峭雪峰之上。',
    },
  },
  {
    id: '04-alpine-lake-reflection',
    src: '/photos/gallery/04-alpine-lake-reflection.jpg',
    width: 1086,
    height: 724,
    category: 'mountain',
    title: {
      en: 'Calm Lake Facing Lit Summits',
      zh: '静湖遥望金山',
    },
    location: {
      en: 'Glacial Lake',
      zh: '雪山湖畔',
    },
    story: {
      en: 'From a pebble shoreline along a tranquil alpine lake, gentle ripples stretch toward forested slopes and distant sunlit summits.',
      zh: '站在碎石湖岸向深谷望去，细碎波光铺展向两岸冷杉山坡与远方闪耀着晨光的雪山尖峰。',
    },
  },
  {
    id: '05-alpine-lake-portrait',
    src: '/photos/gallery/05-alpine-lake-portrait.jpg',
    width: 724,
    height: 1086,
    category: 'mountain',
    title: {
      en: 'Rippling Waters & Sunlit Peak',
      zh: '碧波映照的金顶孤峰',
    },
    location: {
      en: 'Glacial Lake',
      zh: '雪山湖畔',
    },
    story: {
      en: 'Portrait framing emphasizing textured silver-blue lake ripples in the foreground beneath a high golden spire and soft dawn sky.',
      zh: '竖幅构图放大前景湖面的银蓝褶皱波纹，衬托远山之巅那一抹刚被朝霞唤醒的金色峰尖。',
    },
  },
  {
    id: '06-orion-nebula-m42',
    src: '/photos/gallery/06-orion-nebula-m42.jpg',
    width: 724,
    height: 1086,
    category: 'night',
    highlightBadge: {
      en: 'Deep Sky · M42',
      zh: '深空 · 猎户座大星云',
    },
    title: {
      en: 'Orion Nebula (M42)',
      zh: '猎户座大星云 (M42)',
    },
    location: {
      en: 'Deep Sky · Constellation Orion',
      zh: '深空 · 猎户座星区',
    },
    story: {
      en: 'Messier 42 (NGC 1976), a stellar nursery roughly 1,344 light-years away in Orion. Glowing clouds of ionized hydrogen surround the bright Trapezium cluster alongside the neighboring blue reflection dust of the Running Man Nebula, framed by crisp four-point star diffraction spikes.',
      zh: '距地球约 1,344 光年的猎户座大星云（M42 / NGC 1976）。电离氢气体在中央四边形星团的辐射下呈现瑰丽玫瑰色辉光，左侧伴随蓝色反射星云「奔跑者星云」，周围恒星在望远镜光学结构下绽放出锐利的十字星芒。',
    },
  },
  {
    id: '07-night-market-dusk',
    src: '/photos/gallery/07-night-market-dusk.jpg',
    width: 1024,
    height: 768,
    category: 'urban',
    title: {
      en: 'Warm String Lights at Twilight',
      zh: '晚霞与夜市暖灯',
    },
    location: {
      en: 'Evening Night Market',
      zh: '暮色夜市',
    },
    story: {
      en: 'Rows of warm filament bulbs strung above bustling evening market stalls, contrasting against a smooth amber-to-indigo dusk sky.',
      zh: '傍晚夜市上空交错垂落的暖黄串灯点亮人间烟火，与天际由琥珀渐变为深靛的晚霞互相映衬。',
    },
  },
  {
    id: '08-overcast-volcanic-coast',
    src: '/photos/gallery/08-overcast-volcanic-coast.jpg',
    width: 1024,
    height: 768,
    category: 'coast',
    title: {
      en: 'Basalt Shore Under Overcast Skies',
      zh: '阴云下的黑色玄武岩岸',
    },
    location: {
      en: 'Jeju Volcanic Coast',
      zh: '济州火山岩海岸',
    },
    story: {
      en: 'Jagged dark volcanic basalt formations meeting rolling white sea foam and a silver horizon under thick coastal cloud cover.',
      zh: '厚重阴云垂落海面，粗粝的黑色火山玄武岩礁石沿着海岸延展，迎接阵阵涌来的白色浪花。',
    },
  },
  {
    id: '09-seogwipo-street-sky',
    src: '/photos/gallery/09-seogwipo-street-sky.jpg',
    width: 768,
    height: 1024,
    category: 'urban',
    title: {
      en: 'Clear Blue Sky Over Seogwipo Street',
      zh: '西归浦街巷的晴空与行云',
    },
    location: {
      en: 'Seogwipo, Jeju',
      zh: '韩国济州 · 西归浦',
    },
    story: {
      en: 'Crisp blue sky and drifting cumulus clouds towering above a quiet intersection in Seogwipo along Budu-ro, Soam-ro, and Jungjeong-ro.',
      zh: '晴朗通透的蓝天与松散白云铺满街道上空，路牌标示着西归浦的 부두로、소암로 与 중정로 街角日常。',
    },
  },
  {
    id: '10-coastal-peak-meadow',
    src: '/photos/gallery/10-coastal-peak-meadow.jpg',
    width: 1024,
    height: 768,
    category: 'coast',
    title: {
      en: 'Coastal Meadow & Volcanic Peak',
      zh: '滨海草甸与火山丘峰',
    },
    location: {
      en: 'Jeju Coastline',
      zh: '济州海岸',
    },
    story: {
      en: 'Sweeping green coastal grassland curving along the surf toward a distinct flat-topped volcanic dome framed by broken afternoon clouds.',
      zh: '绵延海滨草甸顺着弧形海湾伸向远方平顶火山丘，云隙透出的微光甚至在山海间映出一抹淡虹。',
    },
  },
  {
    id: '11-coastal-village-bay',
    src: '/photos/gallery/11-coastal-village-bay.jpg',
    width: 1024,
    height: 768,
    category: 'coast',
    title: {
      en: 'Turquoise Bay & Seaside Village',
      zh: '湛蓝海湾与岸边村落',
    },
    location: {
      en: 'Jeju Coastline',
      zh: '济州海岸',
    },
    story: {
      en: 'Looking down over a wide azure bay and curving harbor jetty lined with coastal village roofs toward distant volcanic silhouettes.',
      zh: '从高处俯瞰湛蓝海湾与弧形防波堤，彩色屋顶的海岸村落沿弯道排开，望向彼岸的火山轮廓。',
    },
  },
  {
    id: '12-volcanic-sea-cliff',
    src: '/photos/gallery/12-volcanic-sea-cliff.jpg',
    width: 768,
    height: 1024,
    category: 'coast',
    title: {
      en: 'Stratified Tuff Sea Cliffs',
      zh: '层叠海蚀崖壁与浪花',
    },
    location: {
      en: 'Jeju Coastline',
      zh: '济州海岸',
    },
    story: {
      en: 'Vertical perspective down textured, honeycomb-weathered volcanic tuff cliffs plunging straight into deep teal ocean swells.',
      zh: '自海崖草坡边缘向下俯拍，历经海风与浪涛雕琢的层状火山凝灰岩崖壁直落深碧海面。',
    },
  },
  {
    id: '13-headland-ocean-waves',
    src: '/photos/gallery/13-headland-ocean-waves.jpg',
    width: 1024,
    height: 768,
    category: 'coast',
    title: {
      en: 'Grassy Headland Above Breaking Waves',
      zh: '海崖草坡与涌浪',
    },
    location: {
      en: 'Jeju Coastline',
      zh: '济州海岸',
    },
    story: {
      en: 'Windswept coastal grasses perched along the cliff edge overlooking stratified volcanic rock faces and churning turquoise surf below.',
      zh: '崖顶迎风起伏的绿色草丛作前景，将视线引向下方层叠峭壁与翻涌拍岸的翠蓝海水。',
    },
  },
  {
    id: '14-coastal-basalt-shore-luna',
    src: '/photos/gallery/14-coastal-basalt-shore-luna.jpg',
    width: 3840,
    height: 2160,
    category: 'coast',
    title: {
      en: 'White Surf Along Basalt Shore',
      zh: '拍打玄武岩岸的白色浪花',
    },
    location: {
      en: 'Jeju Coastline',
      zh: '济州海岸',
    },
    story: {
      en: 'Crisp surf foaming across black basalt reefs beside a seaside boardwalk and tree-lined coastal neighborhood.',
      zh: '清澈海浪不断拍上黑色玄武岩滩涂激起层层白沫，岸边蜿蜒着木栈步道与掩映在绿树中的海滨小屋。',
    },
    exif: {
      camera: '影石 Luna Ultra · Leica',
    },
  },
  {
    id: '15-coastal-bay-panorama-luna',
    src: '/photos/gallery/15-coastal-bay-panorama-luna.jpg',
    width: 3840,
    height: 2160,
    category: 'coast',
    title: {
      en: 'Wide Panorama of Coastal Bay & Hills',
      zh: '海岸村落与远山全景',
    },
    location: {
      en: 'Jeju Coastline',
      zh: '济州海岸',
    },
    story: {
      en: 'Broad 16:9 coastal view sweeping from turquoise wave breaks and volcanic stone breakwaters across seaside homes to twin green cones.',
      zh: '开阔 16:9 视角将碧海白浪、玄武岩礁堤、滨海民居与远方双峰绿丘尽收眼底。',
    },
    exif: {
      camera: '影石 Luna Ultra · Leica',
    },
  },
];
