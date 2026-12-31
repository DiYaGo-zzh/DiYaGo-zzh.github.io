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
      en: 'Collecting quiet horizons, mountain mist, and fleeting light outside the lab.',
      zh: '在山海与夜色之间，记录实验室之外的片刻光线。',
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
      en: 'Showing local custom SVG sample artworks. Drop your real photos into public/photos/ and run npm run sync:photos to populate your gallery.',
      zh: '当前展示本地定制 SVG 示例画作。将真实摄影照片放入 public/photos/ 并运行 npm run sync:photos 即可快速替换为你的作品。',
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
