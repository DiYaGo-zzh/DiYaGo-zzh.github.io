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
    id: 'alpine-01-sunrise-river',
    src: '/photos/gallery/alpine-01-sunrise-river.jpg',
    width: 2200,
    height: 1467,
    category: 'mountain',
    date: '2025-12-13',
    title: {
      en: 'Namcha Barwa Sunset Alpenglow',
      zh: '南迦巴瓦峰日落金山',
    },
    location: {
      en: 'Sosong Village, Nyingchi',
      zh: '林芝 · 索松村',
    },
    story: {
      en: 'Facing Mount Namcha Barwa—"the spear piercing the sky"—across the surging Yarlung Tsangpo River as sunset gilds the towering snow peaks.',
      zh: '在奔腾的雅鲁藏布江畔，直面“刺破天际的长矛”南迦巴瓦峰，看落日余晖将巍峨雪峰群染成金色。',
    },
    exif: {
      lens: 'NIKKOR Z DX 16-50mm f/3.5-6.3 VR',
    },
  },
  {
    id: 'alpine-02-golden-peaks',
    src: '/photos/gallery/alpine-02-golden-peaks.jpg',
    width: 2200,
    height: 1467,
    category: 'mountain',
    date: '2025-12-15',
    title: {
      en: 'Basum Tso Peaks at Sunset',
      zh: '巴松措雪峰群',
    },
    location: {
      en: 'Songtsam Linka Basongcuo, Nyingchi',
      zh: '林芝 · 松赞巴松措林卡',
    },
    story: {
      en: 'Arriving at Basum Tso just before sunset, watching the lingering golden glow wash across the distant snow peaks and open valley meadow.',
      zh: '在日落前赶到巴松措边，于开阔草甸前欣赏日落金山的余晖将远处雪峰逐一染上金光。',
    },
    exif: {
      lens: 'NIKKOR Z DX 16-50mm f/3.5-6.3 VR',
    },
  },
  {
    id: 'alpine-03-pasture-peaks',
    src: '/photos/gallery/alpine-03-pasture-peaks.jpg',
    width: 2200,
    height: 1467,
    category: 'mountain',
    date: '2025-12-15',
    title: {
      en: 'Pasture Dusk Beneath Golden Summits',
      zh: '暮色牧场与雪峰金顶',
    },
    location: {
      en: 'Songtsam Linka Basongcuo, Nyingchi',
      zh: '林芝 · 松赞巴松措林卡',
    },
    story: {
      en: 'In the twilight pasture outside Songtsam Linka Basongcuo, dark branches and a grazing calf silhouette against distant steep summits catching the last sunset glow.',
      zh: '松赞巴松措林卡前的暮色牧场，林木枝影与低头觅食的小牛相伴，最后一道日落金光正越过幽蓝近山落在远方陡峭雪峰之上。',
    },
    exif: {
      lens: 'NIKKOR Z DX 16-50mm f/3.5-6.3 VR',
    },
  },
  {
    id: 'alpine-04-lake-reflection',
    src: '/photos/gallery/alpine-04-lake-reflection.jpg',
    width: 2200,
    height: 1467,
    category: 'mountain',
    date: '2025-12-15',
    title: {
      en: 'Basum Tso Shore & Sunset Glow',
      zh: '静湖遥望金山',
    },
    location: {
      en: 'Songtsam Linka Basongcuo, Nyingchi',
      zh: '林芝 · 松赞巴松措林卡',
    },
    story: {
      en: 'Standing on the pebble shoreline of Basum Tso in Nyingchi, looking across fine ripples toward spruce-lined slopes and snow spires lit by sunset.',
      zh: '站在林芝巴松措的碎石湖岸向深谷望去，细碎波光铺展向两岸森林山坡与远方闪耀着落日余晖的雪山尖峰。',
    },
    exif: {
      lens: 'NIKKOR Z DX 16-50mm f/3.5-6.3 VR',
    },
  },
  {
    id: 'alpine-05-lake-portrait',
    src: '/photos/gallery/alpine-05-lake-portrait.jpg',
    width: 1466,
    height: 2200,
    category: 'mountain',
    date: '2025-12-15',
    title: {
      en: 'Rippling Basum Tso & Final Spire Light',
      zh: '巴松措碧波与落日孤峰',
    },
    location: {
      en: 'Songtsam Linka Basongcuo, Nyingchi',
      zh: '林芝 · 松赞巴松措林卡',
    },
    story: {
      en: 'Portrait framing magnifying the textured silver-blue ripples of Basum Tso beneath a high golden spire bathed in the final light of dusk.',
      zh: '竖幅构图放大巴松措湖面的银蓝褶皱波纹，衬托远山之巅那一抹尚被落日余晖温柔照亮的金色峰尖。',
    },
    exif: {
      lens: 'NIKKOR Z DX 16-50mm f/3.5-6.3 VR',
    },
  },
  {
    id: 'astro-orion-nebula-m42',
    src: '/photos/gallery/astro-orion-nebula-m42.jpg',
    width: 2400,
    height: 1600,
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
      en: 'Full horizontal 3:2 framing of Messier 42 (NGC 1976), a stellar nursery roughly 1,344 light-years away, together with De Mairan’s Nebula (M43) and the blue reflection dust of the Running Man Nebula (NGC 1977) rising above. Ionized hydrogen clouds glow around the luminous Trapezium cluster, framed by crisp four-point star diffraction spikes.',
      zh: '3:2 横幅完整记录距地球约 1,344 光年的猎户座大星云（M42 / NGC 1976），同框呈现紧邻的 M43 以及上方呈幽蓝色的奔跑者星云（NGC 1977）。中央四边形星团点亮周围电离氢云气，折射出瑰丽玫瑰色辉光与锐利的十字星芒。',
    },
  },
  {
    id: 'motion-oedolgae-surf',
    src: '/photos/gallery/motion-oedolgae-surf.jpg',
    liveVideoSrc: '/photos/gallery/motion-oedolgae-surf.mp4',
    width: 1280,
    height: 720,
    category: 'coast',
    highlightBadge: {
      en: '4K Motion Clip',
      zh: '实景动态视频',
    },
    title: {
      en: 'Oedolgae Cliffs & Emerald Surf',
      zh: '独立岩峭壁与翡翠涌浪',
    },
    location: {
      en: 'Oedolgae & Hwangwuji, Seogwipo',
      zh: '西归浦 · 独立岩海岸',
    },
    story: {
      en: 'A 17-second seamless coastal motion sequence capturing emerald swells surging into dark volcanic sea stacks and pine-crowned basalt cliffs along Seogwipo’s shoreline.',
      zh: '17 秒连贯实景海浪动态片段，记录翡翠色涌浪拍入西归浦黑色火山岩海蚀柱与松林悬崖之间的瞬间。',
    },
  },
  {
    id: 'live-01-jeju-dodu-coast',
    src: '/photos/gallery/live-01-jeju-dodu-coast.jpg',
    liveVideoSrc: '/photos/gallery/live-01-jeju-dodu-coast.mp4',
    width: 2200,
    height: 1650,
    category: 'coast',
    date: '2026-10-24',
    coordinates: { lat: 33.509005, lon: 126.471297 },
    title: {
      en: 'Overcast Surf at Dodu-dong Coast',
      zh: '阴云下的道头洞火山岩岸',
    },
    location: {
      en: 'Dodu-dong Coast, Jeju',
      zh: '韩国济州 · 道头洞海岸',
    },
    story: {
      en: 'First walk along Jeju’s northern volcanic shoreline under silver cloud cover, watching white foam wash across jagged black basalt rocks.',
      zh: '抵达济州北海岸的初次漫步，厚重银灰云层下，白色浪花接连漫过嶙峋的黑色玄武岩滩涂。',
    },
    exif: {
      camera: 'Apple iPhone 17 Pro',
      lens: '24mm Main Camera',
      focalLength: '24mm',
      aperture: 'f/1.8',
      shutter: '1/849s',
      iso: 'ISO 80',
    },
  },
  {
    id: 'live-02-seogwipo-yerae-camp',
    src: '/photos/gallery/live-02-seogwipo-yerae-camp.jpg',
    liveVideoSrc: '/photos/gallery/live-02-seogwipo-yerae-camp.mp4',
    width: 2200,
    height: 1650,
    category: 'urban',
    date: '2026-10-24',
    coordinates: { lat: 33.267738, lon: 126.393905 },
    title: {
      en: 'Rain-Washed Courtyard in Yerae-dong',
      zh: '艺来洞细雨微湿的庭院',
    },
    location: {
      en: 'Yerae-dong, Seogwipo, Jeju',
      zh: '韩国济州 · 西归浦艺来洞',
    },
    story: {
      en: 'Damp volcanic stone garden, emerald lawn, and a canvas tent resting quietly beneath misty hills in Yerae-dong.',
      zh: '被细雨润湿的黑色火山石庭院与翠绿草坪，白色帐篷静静立在西归浦艺来洞的雾山微风里。',
    },
    exif: {
      camera: 'Apple iPhone 17 Pro',
      lens: '24mm Main Camera',
      focalLength: '24mm',
      aperture: 'f/1.8',
      shutter: '1/1174s',
      iso: 'ISO 80',
    },
  },
  {
    id: 'live-03-seogwipo-hwangwuji',
    src: '/photos/gallery/live-03-seogwipo-hwangwuji.jpg',
    liveVideoSrc: '/photos/gallery/live-03-seogwipo-hwangwuji.mp4',
    width: 2200,
    height: 1650,
    category: 'coast',
    date: '2026-10-25',
    coordinates: { lat: 33.241638, lon: 126.550225 },
    title: {
      en: 'Pine-Framed Offshore Islet at Hwangwuji',
      zh: '松枝框景里的黄牛地离岛',
    },
    location: {
      en: 'Hwangwuji Coast, Seogwipo',
      zh: '韩国济州 · 西归浦黄牛地海岸',
    },
    story: {
      en: 'Dark coastal pines naturally framing pale jade swells and a rugged offshore island off Hwangwuji Coast.',
      zh: '沿岸深色松枝自然构成前景画框，框住黄牛地海岸涌向礁石的淡翡翠色海浪与远处离岛。',
    },
    exif: {
      camera: 'Apple iPhone 17 Pro',
      lens: '48mm Fusion 2x',
      focalLength: '48mm',
      aperture: 'f/1.8',
      shutter: '1/4587s',
      iso: 'ISO 64',
    },
  },
  {
    id: 'live-04-seogwipo-olle7',
    src: '/photos/gallery/live-04-seogwipo-olle7.jpg',
    liveVideoSrc: '/photos/gallery/live-04-seogwipo-olle7.mp4',
    width: 2200,
    height: 1650,
    category: 'coast',
    date: '2026-10-25',
    coordinates: { lat: 33.239288, lon: 126.547342 },
    title: {
      en: 'Breaking Spray Along Olle Trail 7',
      zh: '偶来小路 7 号线的惊涛拍岸',
    },
    location: {
      en: 'Jeju Olle Trail 7, Seogwipo',
      zh: '韩国济州 · 西归浦偶来小路 7 号线',
    },
    story: {
      en: 'High white spray exploding against coastal basalt ledges along Olle Route 7, with Saeyeongyo Bridge visible across the bay.',
      zh: '沿偶来小路 7 号线前行，巨浪撞击黑色海礁激起数米白沫，远处港湾上的新缘桥在海雾中清晰可见。',
    },
    exif: {
      camera: 'Apple iPhone 17 Pro',
      lens: '35mm Main Camera',
      focalLength: '35mm',
      aperture: 'f/1.8',
      shutter: '1/3279s',
      iso: 'ISO 80',
    },
  },
  {
    id: 'live-05-seogwipo-street',
    src: '/photos/gallery/live-05-seogwipo-street.jpg',
    liveVideoSrc: '/photos/gallery/live-05-seogwipo-street.mp4',
    width: 1650,
    height: 2200,
    category: 'urban',
    date: '2026-10-26',
    coordinates: { lat: 33.245617, lon: 126.566400 },
    title: {
      en: 'Clear Blue Sky Over Seogwipo Street',
      zh: '西归浦街巷的晴空与行云',
    },
    location: {
      en: 'Jeongbang-dong, Seogwipo, Jeju',
      zh: '韩国济州 · 西归浦正房洞',
    },
    story: {
      en: 'Crisp blue morning sky and drifting cumulus clouds towering above a quiet intersection in Jeongbang-dong along Budu-ro, Soam-ro, and Jungjeong-ro.',
      zh: '晴朗通透的蓝天与松散白云铺满街道上空，路牌标示着西归浦正房洞的 부두로、소암로 与 중정로 街角日常。',
    },
    exif: {
      camera: 'Apple iPhone 17 Pro',
      lens: '24mm Main Camera',
      focalLength: '24mm',
      aperture: 'f/1.8',
      shutter: '1/4673s',
      iso: 'ISO 80',
    },
  },
  {
    id: 'live-06-sagye-black-sand',
    src: '/photos/gallery/live-06-sagye-black-sand.jpg',
    liveVideoSrc: '/photos/gallery/live-06-sagye-black-sand.mp4',
    width: 2200,
    height: 1650,
    category: 'coast',
    date: '2026-10-26',
    coordinates: { lat: 33.237225, lon: 126.317138 },
    title: {
      en: 'Sparkling Horizon at Sagye Black Sand Beach',
      zh: '沙溪里黑沙滩上的银光波影',
    },
    location: {
      en: 'Sagye Beach, Andeok, Seogwipo',
      zh: '韩国济州 · 西归浦沙溪里黑沙滩',
    },
    story: {
      en: 'Sunbeams breaking through dramatic ocean clouds to scatter silver highlights across wet volcanic black sand and twin channel beacons.',
      zh: '海面云层裂开处洒落炽烈天光，在湿润的黑色火山沙滩与远方两座航标灯柱之间铺出一条闪烁银带。',
    },
    exif: {
      camera: 'Apple iPhone 17 Pro',
      lens: '24mm Main Camera',
      focalLength: '24mm',
      aperture: 'f/1.8',
      shutter: '1/22727s',
      iso: 'ISO 80',
    },
  },
  {
    id: 'live-07-sagye-sea-cliff',
    src: '/photos/gallery/live-07-sagye-sea-cliff.jpg',
    liveVideoSrc: '/photos/gallery/live-07-sagye-sea-cliff.mp4',
    width: 1650,
    height: 2200,
    category: 'coast',
    date: '2026-10-26',
    coordinates: { lat: 33.236375, lon: 126.315262 },
    title: {
      en: 'Backlit Cliffs & Black Sand Cove',
      zh: '逆光海蚀崖与黑沙湾角',
    },
    location: {
      en: 'Sagye Sea Cliffs, Seogwipo',
      zh: '韩国济州 · 西归浦沙溪海蚀崖',
    },
    story: {
      en: 'Portrait look down onto foaming white surf meeting dark volcanic sand beneath steep, shadowed tuff cliffs at Sagye.',
      zh: '从沙溪崖坡俯拍逆光海面，亮银色海波在陡峭黑影崖壁下翻卷着雪白泡沫漫上黑沙滩。',
    },
    exif: {
      camera: 'Apple iPhone 17 Pro',
      lens: '48mm Fusion 2x',
      focalLength: '48mm',
      aperture: 'f/1.8',
      shutter: '1/13333s',
      iso: 'ISO 64',
    },
  },
  {
    id: 'live-08-yongmeori-bay',
    src: '/photos/gallery/live-08-yongmeori-bay.jpg',
    liveVideoSrc: '/photos/gallery/live-08-yongmeori-bay.mp4',
    width: 1650,
    height: 2200,
    category: 'coast',
    date: '2026-10-26',
    coordinates: { lat: 33.236088, lon: 126.314888 },
    title: {
      en: 'Sweeping Arc of Yongmeori Bay',
      zh: '龙头海岸的弯月形黑沙湾',
    },
    location: {
      en: 'Yongmeori Coast, Seogwipo',
      zh: '韩国济州 · 西归浦龙头海岸',
    },
    story: {
      en: 'Crisp foam lines tracing the curve of dark volcanic sand along Yongmeori Coast beneath piled bright clouds.',
      zh: '白色浪线顺着龙头海岸的弧形黑沙滩缓缓铺开，天际线之上堆叠着饱满明亮的海云。',
    },
    exif: {
      camera: 'Apple iPhone 17 Pro',
      lens: '24mm Main Camera',
      focalLength: '24mm',
      aperture: 'f/1.8',
      shutter: '1/11905s',
      iso: 'ISO 80',
    },
  },
  {
    id: 'live-09-sagye-meadow-sanbangsan',
    src: '/photos/gallery/live-09-sagye-meadow-sanbangsan.jpg',
    liveVideoSrc: '/photos/gallery/live-09-sagye-meadow-sanbangsan.mp4',
    width: 2200,
    height: 1650,
    category: 'coast',
    date: '2026-10-26',
    coordinates: { lat: 33.222375, lon: 126.296317 },
    title: {
      en: 'Sanbangsan & Faint Rainbow Cloud Over Sagye',
      zh: '偶来 10 号线遥望山房山与淡虹',
    },
    location: {
      en: 'Olle Route 10, Sagye-ri, Seogwipo',
      zh: '韩国济州 · 偶来小路 10 号线沙溪里',
    },
    story: {
      en: 'Coastal meadow stretching along Olle Route 10 toward Sanbangsan dome, where a faint rainbow glow brushes the cloud bank above the bay.',
      zh: '沿着偶来小路 10 号线的滨海草甸远望山房山穹丘，低垂云墙之间悄然浮现一抹淡彩虹光。',
    },
    exif: {
      camera: 'Apple iPhone 17 Pro',
      lens: '48mm Fusion 2x',
      focalLength: '48mm',
      aperture: 'f/1.8',
      shutter: '1/8772s',
      iso: 'ISO 64',
    },
  },
  {
    id: 'live-10-songaksan-bay',
    src: '/photos/gallery/live-10-songaksan-bay.jpg',
    liveVideoSrc: '/photos/gallery/live-10-songaksan-bay.mp4',
    width: 2200,
    height: 1650,
    category: 'coast',
    date: '2026-10-26',
    coordinates: { lat: 33.202678, lon: 126.292100 },
    title: {
      en: 'Deep Blue Waters From Songaksan Bay',
      zh: '松岳山湾望向山房山的湛蓝海域',
    },
    location: {
      en: 'Songaksan Bay, Daejeong, Seogwipo',
      zh: '韩国济州 · 西归浦大静邑松岳山湾',
    },
    story: {
      en: 'Looking back across deep cobalt swells from Songaksan ridge toward the volcanic silhouette of Sanbangsan and coastal village roofs.',
      zh: '从松岳山湾高处回望深邃湛蓝的海面，彼岸山房山轮廓挺立，沿岸屋舍在阳光下清晰可见。',
    },
    exif: {
      camera: 'Apple iPhone 17 Pro',
      lens: '24mm Main Camera',
      focalLength: '24mm',
      aperture: 'f/1.8',
      shutter: '1/6173s',
      iso: 'ISO 80',
    },
  },
  {
    id: 'live-11-songaksan-cliffs',
    src: '/photos/gallery/live-11-songaksan-cliffs.jpg',
    liveVideoSrc: '/photos/gallery/live-11-songaksan-cliffs.mp4',
    width: 1650,
    height: 2200,
    category: 'coast',
    date: '2026-10-26',
    coordinates: { lat: 33.197313, lon: 126.293638 },
    title: {
      en: 'Stratified Tuff Cliffs at Songaksan',
      zh: '松岳山层叠火山凝灰岩崖壁',
    },
    location: {
      en: 'Songaksan Cliffs, Seogwipo',
      zh: '韩国济州 · 西归浦松岳山海蚀崖',
    },
    story: {
      en: 'Vertical perspective down textured, honeycomb-weathered volcanic tuff cliffs plunging straight into deep teal ocean swells.',
      zh: '自海崖草坡边缘向下俯拍，历经海风与浪涛雕琢的层状火山凝灰岩崖壁直落深碧海面。',
    },
    exif: {
      camera: 'Apple iPhone 17 Pro',
      lens: '48mm Fusion 2x',
      focalLength: '48mm',
      aperture: 'f/1.8',
      shutter: '1/1100s',
      iso: 'ISO 64',
    },
  },
  {
    id: 'live-12-xiamen-tongan-bay',
    src: '/photos/gallery/live-12-xiamen-tongan-bay.jpg',
    liveVideoSrc: '/photos/gallery/live-12-xiamen-tongan-bay.mp4',
    width: 2200,
    height: 1650,
    category: 'coast',
    date: '2026-11-13',
    coordinates: { lat: 24.636397, lon: 118.186097 },
    title: {
      en: 'Cloud Mirrors Over Tong’an Bay',
      zh: '同安湾上的云影镜海',
    },
    location: {
      en: "Tong'an Bay, Xiang'an, Xiamen",
      zh: '中国福建 · 厦门翔安同安湾',
    },
    story: {
      en: 'Bright cumulus clouds drifting over calm jade waters and distant mountain ridges across Tong’an Bay in Xiamen.',
      zh: '清朗午后，成片白云倒映在风平浪静的厦门同安湾碧水之上，远处山峦与跨湾桥梁连成舒展天际线。',
    },
    exif: {
      camera: 'Apple iPhone 17 Pro',
      lens: '24mm Main Camera',
      focalLength: '24mm',
      aperture: 'f/1.8',
      shutter: '1/3279s',
      iso: 'ISO 80',
    },
  },
  {
    id: 'luna-01-jeju-coastal-bay',
    src: '/photos/gallery/luna-01-jeju-coastal-bay.jpg',
    width: 2200,
    height: 1238,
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
  {
    id: 'luna-02-basalt-surf',
    src: '/photos/gallery/luna-02-basalt-surf.jpg',
    width: 2200,
    height: 1238,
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
    id: 'luna-03-songaksan-trail',
    src: '/photos/gallery/luna-03-songaksan-trail.jpg',
    width: 2200,
    height: 1238,
    category: 'coast',
    title: {
      en: 'Stone Ridge Walkway at Songaksan',
      zh: '松岳山悬崖石径步道',
    },
    location: {
      en: 'Songaksan Trail, Seogwipo',
      zh: '西归浦 · 松岳山海滨步道',
    },
    story: {
      en: 'A flagstone trail and wooden rail winding along wind-swept coastal grass toward dramatic basalt sea headlands.',
      zh: '木栏与石板步道穿过摇曳海草，沿着松岳山崖顶一路延伸向深海悬崖观景台。',
    },
    exif: {
      camera: '影石 Luna Ultra · Leica',
    },
  },
  {
    id: 'luna-04-sanbangsan-dome',
    src: '/photos/gallery/luna-04-sanbangsan-dome.jpg',
    width: 2200,
    height: 1238,
    category: 'coast',
    title: {
      en: 'Sanbangsan Volcanic Dome Across the Bay',
      zh: '隔海远望山房山穹丘',
    },
    location: {
      en: 'Sanbangsan, Seogwipo',
      zh: '西归浦 · 山房山',
    },
    story: {
      en: 'Steep trachyte cliffs of Sanbangsan rising sheer above coastal villages and deep blue sea under layered bright clouds.',
      zh: '海湾彼岸拔地而起的山房山火山穹丘，陡峭岩壁下环绕着岸边村落与湛蓝海水。',
    },
    exif: {
      camera: '影石 Luna Ultra · Leica',
    },
  },
  {
    id: 'luna-05-sanbangsan-rainbow',
    src: '/photos/gallery/luna-05-sanbangsan-rainbow.jpg',
    width: 2200,
    height: 1238,
    category: 'coast',
    title: {
      en: 'Iridescent Cloud Ribbon Beside Sanbangsan',
      zh: '山房山与沙溪湾的云间淡虹',
    },
    location: {
      en: 'Sanbangsan & Sagye Bay, Seogwipo',
      zh: '西归浦 · 山房山与沙溪湾',
    },
    story: {
      en: 'Wide 16:9 frame capturing a delicate rainbow band resting inside low white clouds across Sagye Bay beside Sanbangsan.',
      zh: '16:9 广角捕捉沙溪湾上空低云里的一道柔和虹彩，在山房山雄浑岩壁旁显得格外轻盈。',
    },
    exif: {
      camera: '影石 Luna Ultra · Leica',
    },
  },
  {
    id: 'luna-06-oedolgae-stacks',
    src: '/photos/gallery/luna-06-oedolgae-stacks.jpg',
    width: 2200,
    height: 1238,
    category: 'coast',
    title: {
      en: 'Oedolgae & Hwangwuji Basalt Sea Stacks',
      zh: '独立岩与黄牛地黑礁群',
    },
    location: {
      en: 'Oedolgae & Hwangwuji, Seogwipo',
      zh: '西归浦 · 独立岩与黄牛地',
    },
    story: {
      en: 'Dark columnar basalt formations standing resilient against surging white surf beneath pine-lined sea cliffs.',
      zh: '黑色柱状玄武岩礁群矗立在翻腾白浪之中，身后是被翠绿海松覆盖的陡峭海蚀断崖。',
    },
    exif: {
      camera: '影石 Luna Ultra · Leica',
    },
  },
  {
    id: 'luna-07-hwangwuji-bridge',
    src: '/photos/gallery/luna-07-hwangwuji-bridge.jpg',
    width: 2200,
    height: 1238,
    category: 'coast',
    title: {
      en: 'Pine-Framed Cove & Saeyeongyo Bridge',
      zh: '松影海湾与新缘桥远景',
    },
    location: {
      en: 'Hwangwuji Coast, Seogwipo',
      zh: '西归浦 · 黄牛地海岸',
    },
    story: {
      en: 'Churning turquoise waves funneling past volcanic reefs while Saeyeongyo Bridge spans the harbor entrance in the mist.',
      zh: '翠绿涌浪穿过黑色礁石缝隙拍入港湾，远处新缘桥的弧形主塔在海风雾气里若隐若现。',
    },
    exif: {
      camera: '影石 Luna Ultra · Leica',
    },
  },
  {
    id: 'luna-08-oedolgae-waterfall',
    src: '/photos/gallery/luna-08-oedolgae-waterfall.jpg',
    width: 2200,
    height: 1238,
    category: 'coast',
    title: {
      en: 'Emerald Cove & Cliffside Coastal Cascade',
      zh: '翡翠海湾与崖壁飞瀑',
    },
    location: {
      en: 'Oedolgae Coast, Seogwipo',
      zh: '西归浦 · 独立岩海岸',
    },
    story: {
      en: 'A slender white waterfall tumbling down dark cliff rock directly toward swirling emerald ocean surf.',
      zh: '一道银白细瀑顺着湿润悬崖跌落进涌动的翡翠色海湾，海松与巨岩围绕出清冽层次。',
    },
    exif: {
      camera: '影石 Luna Ultra · Leica',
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
];
