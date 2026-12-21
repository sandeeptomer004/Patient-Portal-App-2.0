export type AppThemeId = 'blue' | 'teal' | 'indigo' | 'emerald' | 'plum';

export interface AppThemeOption {
  id: AppThemeId;
  label: string;
  primary: string;
  accent: string;
  soft: string;
}

export const APP_THEMES: AppThemeOption[] = [
  {
    id: 'blue',
    label: 'Royal Blue',
    primary: '#001630',
    accent: '#125db2',
    soft: '#EBF3FC',
  },
  {
    id: 'teal',
    label: 'Teal',
    primary: '#043933',
    accent: '#006B5E',
    soft: '#E6F4F2',
  },
  {
    id: 'indigo',
    label: 'Indigo',
    primary: '#1e1b4b',
    accent: '#4f46e5',
    soft: '#EEF2FF',
  },
  {
    id: 'emerald',
    label: 'Emerald',
    primary: '#064e3b',
    accent: '#059669',
    soft: '#ECFDF5',
  },
  {
    id: 'plum',
    label: 'Crimson',
    primary: '#4a0a1f',
    accent: '#b01e4a',
    soft: '#FDF2F5',
  },
];

export const DEFAULT_THEME_ID: AppThemeId = 'blue';
export const THEME_STORAGE_KEY = 'woodlands-app-theme';

export function isValidThemeId(val: string | null): val is AppThemeId {
  return APP_THEMES.some((t) => t.id === val);
}
