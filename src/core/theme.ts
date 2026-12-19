export type ThemeId = 'brutalism' | 'minimalism' | 'glassmorphism';

export interface ThemeMeta {
  id: ThemeId;
  label: string;
  description: string;
  themeColor: string;
}

export const THEME_STORAGE_KEY = 'manka.theme';
export const THEME_EVENT = 'manka:themechange';
export const DEFAULT_THEME: ThemeId = 'brutalism';

export const THEMES: readonly ThemeMeta[] = [
  {
    id: 'brutalism',
    label: 'Neo-Brutalism',
    description: 'Border hitam tebal, hard shadow, sudut tajam, dan warna blok berani.',
    themeColor: '#FFF4DC',
  },
  {
    id: 'minimalism',
    label: 'Minimalism',
    description: 'Ruang lega, garis halus, sudut membulat, dan bayangan lembut.',
    themeColor: '#F7F8FA',
  },
  {
    id: 'glassmorphism',
    label: 'Glassmorphism',
    description: 'Panel kaca transparan dengan blur, gradien lembut, dan aksen bercahaya.',
    themeColor: '#EEF2FF',
  },
];

export function isThemeId(value: unknown): value is ThemeId {
  return typeof value === 'string' && THEMES.some((theme) => theme.id === value);
}

export function themeMeta(id: ThemeId): ThemeMeta {
  return THEMES.find((theme) => theme.id === id) ?? THEMES[0]!;
}

export function getStoredTheme(): ThemeId {
  if (typeof window === 'undefined') return DEFAULT_THEME;
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    return isThemeId(stored) ? stored : DEFAULT_THEME;
  } catch {
    return DEFAULT_THEME;
  }
}

export interface ApplyThemeOptions {
  persist?: boolean;
}

export function applyTheme(theme: ThemeId, options: ApplyThemeOptions = {}): void {
  const target = isThemeId(theme) ? theme : DEFAULT_THEME;
  const meta = themeMeta(target);
  if (typeof document !== 'undefined') {
    document.documentElement.dataset.theme = target;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', meta.themeColor);
  }
  if (options.persist !== false && typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, target);
    } catch {
      // Penyimpanan lokal bisa diblokir; tema tetap berlaku untuk sesi ini.
    }
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent<ThemeId>(THEME_EVENT, { detail: target }));
  }
}

export function nextTheme(current: ThemeId): ThemeId {
  const index = THEMES.findIndex((theme) => theme.id === current);
  return THEMES[(index + 1) % THEMES.length]?.id ?? DEFAULT_THEME;
}

export function cycleTheme(current: ThemeId = getStoredTheme()): ThemeId {
  const next = nextTheme(current);
  applyTheme(next);
  return next;
}

let initialized = false;

export function initTheme(): ThemeId {
  const theme = getStoredTheme();
  applyTheme(theme, { persist: false });
  if (!initialized && typeof window !== 'undefined') {
    initialized = true;
    window.addEventListener('storage', (event) => {
      if (event.key !== THEME_STORAGE_KEY) return;
      const next = isThemeId(event.newValue) ? event.newValue : DEFAULT_THEME;
      applyTheme(next, { persist: false });
    });
  }
  return theme;
}
