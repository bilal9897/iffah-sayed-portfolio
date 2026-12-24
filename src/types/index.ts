export type ThemeMode = 'light' | 'dark';

export interface StoryChapter {
  year: string;
  when: string;
  title: string;
  org: string;
  bullets: string[];
  isNow?: boolean;
}

export interface DoorInfo {
  id: number;
  slug: string;
  route: string;
  title: string;
  subtitle: string;
  color: string;
  colorDark: string;
  details: string[];
  isSecret?: boolean;
}

export interface ContactFormData {
  name: string;
  email: string;
  project: string;
  company?: string;
}

export interface SpringConfig {
  tension: number;
  friction: number;
  mass?: number;
}
