export type ThemeMode = 'light' | 'dark' | 'system';

export interface AppSettings {
  themeMode: ThemeMode;
  confirmDelete: boolean;
  soundEffects: boolean;
}
