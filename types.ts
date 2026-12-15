export type UiLanguage = 'en' | 'am';
export type SpeechLanguage = 'auto' | 'am' | 'en';
export type VoiceName = 'Kore' | 'Puck' | 'Charon' | 'Fenrir' | 'Zephyr';
export type SpeechTone = 'clear' | 'calm' | 'warm' | 'news';
export type ThemeMode = 'light' | 'dark' | 'high-contrast';
export type TextScale = 'standard' | 'large' | 'xlarge';
export type SpeechEngine = 'studio' | 'browser';
export type ActiveView = 'reader' | 'scanner' | 'library';

export interface SavedDocument {
  id: string;
  title: string;
  content: string;
  language: 'am' | 'en' | 'mixed';
  updatedAt: string;
}

export interface SampleDocument {
  id: string;
  titleEn: string;
  titleAm: string;
  language: 'am' | 'en' | 'mixed';
  content: string;
}
