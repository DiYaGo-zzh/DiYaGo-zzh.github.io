export type Locale = 'en' | 'zh';

export type ThemeMode = 'light' | 'dark' | 'system';

export type ResolvedTheme = 'light' | 'dark';

export type SiteSpace = 'academic' | 'personal';

export interface LocalizedText {
  en: string;
  zh: string;
}

export interface ProfileLink {
  id: 'email' | 'scholar' | 'orcid' | 'github' | 'cv';
  label: LocalizedText;
  href: string;
  displayText?: string;
  external?: boolean;
}

export interface NewsItem {
  id: string;
  date: string;
  dateLabel: LocalizedText;
  tag?: LocalizedText;
  content: LocalizedText;
  link?: {
    label: LocalizedText;
    href: string;
  };
}

export interface HonorItem {
  id: string;
  year: string;
  title: LocalizedText;
  issuer: LocalizedText;
  level?: LocalizedText;
  description?: LocalizedText;
}

export interface PublicationAuthor {
  name: string;
  isMe?: boolean;
  isCorresponding?: boolean;
}

export interface PublicationItem {
  id: string;
  title: string;
  authors: PublicationAuthor[];
  venue: string;
  venueShort: string;
  year: number;
  pages?: string;
  doi?: string;
  doiUrl?: string;
  pdfUrl?: string;
  codeUrl?: string;
  projectUrl?: string;
  category: 'conference' | 'journal' | 'preprint';
  summary: LocalizedText;
  bibtex: string;
}

export interface EducationItem {
  id: string;
  period: LocalizedText;
  degree: LocalizedText;
  major: LocalizedText;
  institution: LocalizedText;
  advisor?: {
    name: LocalizedText;
    url: string;
  };
  note?: LocalizedText;
}

export interface ResearchInterest {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  keywords: string[];
}

export interface HobbyItem {
  id: string;
  icon: 'camera' | 'compass' | 'film' | 'code' | 'book' | 'coffee';
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  tags: LocalizedText[];
}

export type PhotoCategory = 'all' | 'coast' | 'mountain' | 'night' | 'urban';

export interface PhotoExif {
  camera?: string;
  lens?: string;
  focalLength?: string;
  aperture?: string;
  shutter?: string;
  iso?: string;
}

export interface PhotoCoordinates {
  lat: number;
  lon: number;
}

export interface PhotoItem {
  id: string;
  src: string;
  liveVideoSrc?: string;
  width: number;
  height: number;
  category: Exclude<PhotoCategory, 'all'>;
  title: LocalizedText;
  location: LocalizedText;
  coordinates?: PhotoCoordinates;
  date?: string;
  story: LocalizedText;
  highlightBadge?: LocalizedText;
  exif?: PhotoExif;
  isSample?: boolean;
}

export interface FieldNote {
  id: string;
  date: string;
  location: LocalizedText;
  title: LocalizedText;
  excerpt: LocalizedText;
  tag: LocalizedText;
}
