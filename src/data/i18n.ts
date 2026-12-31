import type { LocalizedText } from '../types/site';

interface UiCopySchema {
  nav: {
    academic: LocalizedText;
    personal: LocalizedText;
    about: LocalizedText;
    news: LocalizedText;
    publications: LocalizedText;
    honors: LocalizedText;
    education: LocalizedText;
    gallery: LocalizedText;
    hobbies: LocalizedText;
    notes: LocalizedText;
    toggleLanguage: LocalizedText;
    themeLight: LocalizedText;
    themeDark: LocalizedText;
    themeSystem: LocalizedText;
  };
  academic: {
    aboutHeading: LocalizedText;
    newsHeading: LocalizedText;
    interestsHeading: LocalizedText;
    honorsHeading: LocalizedText;
    publicationsHeading: LocalizedText;
    educationHeading: LocalizedText;
    advisorPrefix: LocalizedText;
    correspondingAuthor: LocalizedText;
    paperPdf: LocalizedText;
    paperDoi: LocalizedText;
    paperCode: LocalizedText;
    paperProject: LocalizedText;
    bibtex: LocalizedText;
    copyBibtex: LocalizedText;
    copied: LocalizedText;
    close: LocalizedText;
    explorePersonalCta: LocalizedText;
  };
  personal: {
    spaceEyebrow: LocalizedText;
    galleryHeading: LocalizedText;
    gallerySubheading: LocalizedText;
    hobbiesHeading: LocalizedText;
    notesHeading: LocalizedText;
    sampleBadge: LocalizedText;
    sampleNotice: LocalizedText;
    liveBadge: LocalizedText;
    locationLabel: LocalizedText;
    coordinatesLabel: LocalizedText;
    openMap: LocalizedText;
    pauseLive: LocalizedText;
    playLive: LocalizedText;
    deviceInfo: LocalizedText;
    noExifYet: LocalizedText;
    photoCountUnit: LocalizedText;
    previousPhoto: LocalizedText;
    nextPhoto: LocalizedText;
    cameraInfo: LocalizedText;
    escToClose: LocalizedText;
    backToAcademicCta: LocalizedText;
  };
  footer: {
    copyright: LocalizedText;
    publicAccessNote: LocalizedText;
    switchToPersonal: LocalizedText;
    switchToAcademic: LocalizedText;
  };
}

export const UI_COPY: UiCopySchema = {
  nav: {
    academic: {
      en: 'Academic',
      zh: '学术主页',
    },
    personal: {
      en: 'Life & Gallery',
      zh: '生活与摄影',
    },
    about: {
      en: 'About',
      zh: '简介',
    },
    news: {
      en: 'News',
      zh: '动态',
    },
    publications: {
      en: 'Publications',
      zh: '论文',
    },
    honors: {
      en: 'Honors',
      zh: '荣誉',
    },
    education: {
      en: 'Education',
      zh: '教育',
    },
    gallery: {
      en: 'Gallery',
      zh: '影集',
    },
    hobbies: {
      en: 'Hobbies',
      zh: '热爱',
    },
    notes: {
      en: 'Field Notes',
      zh: '随笔',
    },
    toggleLanguage: {
      en: 'Switch to Chinese',
      zh: '切换为英文',
    },
    themeLight: {
      en: 'Light',
      zh: '浅色',
    },
    themeDark: {
      en: 'Dark',
      zh: '深色',
    },
    themeSystem: {
      en: 'System',
      zh: '跟随系统',
    },
  },
  academic: {
    aboutHeading: {
      en: 'About',
      zh: '个人简介',
    },
    newsHeading: {
      en: 'Recent News',
      zh: '近期动态',
    },
    interestsHeading: {
      en: 'Research Interests',
      zh: '研究方向',
    },
    honorsHeading: {
      en: 'Honors & Awards',
      zh: '荣誉奖项',
    },
    publicationsHeading: {
      en: 'Publications',
      zh: '学术论文',
    },
    educationHeading: {
      en: 'Education',
      zh: '教育背景',
    },
    advisorPrefix: {
      en: 'Advisor:',
      zh: '导师：',
    },
    correspondingAuthor: {
      en: '* Corresponding author',
      zh: '* 通讯作者',
    },
    paperPdf: {
      en: 'Paper PDF',
      zh: '论文全文',
    },
    paperDoi: {
      en: 'DOI',
      zh: 'DOI',
    },
    paperCode: {
      en: 'Code',
      zh: '代码',
    },
    paperProject: {
      en: 'Project',
      zh: '项目主页',
    },
    bibtex: {
      en: 'BibTeX',
      zh: 'BibTeX',
    },
    copyBibtex: {
      en: 'Copy BibTeX',
      zh: '复制 BibTeX',
    },
    copied: {
      en: 'Copied!',
      zh: '已复制',
    },
    close: {
      en: 'Close',
      zh: '关闭',
    },
    explorePersonalCta: {
      en: 'Step Beyond Research — Visit Life & Landscape Gallery',
      zh: '科研之外：前往生活与风光摄影空间',
    },
  },
  personal: {
    spaceEyebrow: {
      en: 'Life & Lens · Personal Space',
      zh: '生活与镜头 · 个人空间',
    },
    galleryHeading: {
      en: 'Landscape Gallery',
      zh: '风光影集',
    },
    gallerySubheading: {
      en: 'Alpenglow over snow peaks, volcanic coastlines, evening streets, and deep-sky light.',
      zh: '雪山日落金山、火山岩海岸、暮色街市，以及深空里的星云微光。',
    },
    hobbiesHeading: {
      en: 'Hobbies & Pursuits',
      zh: '兴趣与热爱',
    },
    notesHeading: {
      en: 'Field Notes',
      zh: '旅途随笔',
    },
    sampleBadge: {
      en: 'Sample Placeholder',
      zh: '示例占位',
    },
    sampleNotice: {
      en: 'Curated across 28 frames: iPhone 17 Pro Live Photos with auto-play motion loops and GPS coordinates, Nikon Z DX Nyingchi sunset alpenglow frames, 影石 Luna Ultra coastal panoramas, and Orion Nebula (M42) deep-sky astrophotography. Drop new unmodified exports into public/photos/incoming/ and run npm run sync:photos to generate web assets.',
      zh: '精选 28 幅作品：包含支持自动循环播放与 GPS 定位的 iPhone 17 Pro 实况照片、Nikon Z DX 林芝雪山日落金山系列、影石 Luna Ultra 海岸全景与猎户座大星云（M42）深空摄影。将新原图导出至 public/photos/incoming/ 后运行 npm run sync:photos 即可生成轻量网页素材。',
    },
    liveBadge: {
      en: 'LIVE',
      zh: '实况',
    },
    locationLabel: {
      en: 'Location',
      zh: '拍摄地点',
    },
    coordinatesLabel: {
      en: 'Coordinates',
      zh: '经纬度',
    },
    openMap: {
      en: 'View Map',
      zh: '查看地图',
    },
    pauseLive: {
      en: 'Pause Live',
      zh: '暂停动图',
    },
    playLive: {
      en: 'Play Live',
      zh: '播放动图',
    },
    deviceInfo: {
      en: 'Device & Parameters',
      zh: '拍摄设备与参数',
    },
    noExifYet: {
      en: 'Original EXIF/GPS pending unmodified export',
      zh: '待导入未修改原图以读取完整拍摄参数与定位',
    },
    photoCountUnit: {
      en: 'frames',
      zh: '幅作品',
    },
    previousPhoto: {
      en: 'Previous',
      zh: '上一张',
    },
    nextPhoto: {
      en: 'Next',
      zh: '下一张',
    },
    cameraInfo: {
      en: 'Camera & Exposure',
      zh: '器材与曝光参数',
    },
    escToClose: {
      en: 'Press Esc to close · Use arrow keys to browse',
      zh: '按 Esc 关闭 · 左右方向键切换作品',
    },
    backToAcademicCta: {
      en: 'Return to Academic Homepage',
      zh: '返回学术主页',
    },
  },
  footer: {
    copyright: {
      en: '© 2026 Zhihong Zheng (DiYaGo). All rights reserved.',
      zh: '© 2026 郑智鸿 (DiYaGo). 保留所有权利。',
    },
    publicAccessNote: {
      en: 'DiYaGo · Xiamen University',
      zh: 'DiYaGo · 厦门大学',
    },
    switchToPersonal: {
      en: 'Life & Gallery',
      zh: '生活与摄影',
    },
    switchToAcademic: {
      en: 'Academic',
      zh: '学术主页',
    },
  },
};
