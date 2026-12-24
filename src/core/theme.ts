export type PaletteId = 'indigo' | 'emerald' | 'rose' | 'amber' | 'ocean';

export interface PaletteMeta {
  id: PaletteId;
  label: string;
  description: string;
  themeColor: string;
  swatch: {
    primary: string;
    secondary: string;
    background: string;
  };
}

export const THEME_ID = 'glassmorphism' as const;
export const PALETTE_STORAGE_KEY = 'mabu.palette';
export const PALETTE_EVENT = 'mabu:palettechange';
export const DEFAULT_PALETTE: PaletteId = 'indigo';

export const PALETTES: readonly PaletteMeta[] = [
  {
    id: 'indigo',
    label: 'Indigo',
    description: 'Kaca ungu kebiruan dengan aksen lavender dan biru lembut.',
    themeColor: '#eef2ff',
    swatch: { primary: '#6366f1', secondary: '#8b5cf6', background: '#eef2ff' },
  },
  {
    id: 'emerald',
    label: 'Zamrud',
    description: 'Kaca hijau segar dengan aksen toska dan biru langit.',
    themeColor: '#ecfdf5',
    swatch: { primary: '#10b981', secondary: '#14b8a6', background: '#ecfdf5' },
  },
  {
    id: 'rose',
    label: 'Mawar',
    description: 'Kaca merah muda hangat dengan aksen magenta dan senja.',
    themeColor: '#fff1f2',
    swatch: { primary: '#ec4899', secondary: '#c026d3', background: '#fff1f2' },
  },
  {
    id: 'amber',
    label: 'Mentari',
    description: 'Kaca kuning keemasan dengan aksen jingga dan madu.',
    themeColor: '#fffbeb',
    swatch: { primary: '#f59e0b', secondary: '#fb923c', background: '#fffbeb' },
  },
  {
    id: 'ocean',
    label: 'Samudra',
    description: 'Kaca biru laut dengan aksen sian dan biru es.',
    themeColor: '#f0f9ff',
    swatch: { primary: '#0ea5e9', secondary: '#06b6d4', background: '#f0f9ff' },
  },
];

interface PaletteTokens {
  primaryRgb: string;
  primary: string;
  primaryDark: string;
  primaryDeep: string;
  secondaryRgb: string;
  secondary: string;
  secondaryDark: string;
  ink: string;
  textSecondary: string;
  textTertiary: string;
  background: string;
  bg1: string;
  bg2: string;
  bg3: string;
  glow1Rgb: string;
  glow2Rgb: string;
  glow3Rgb: string;
  shadowRgb: string;
}

const PALETTE_TOKENS: Record<PaletteId, PaletteTokens> = {
  indigo: {
    primaryRgb: '99, 102, 241',
    primary: '#6366f1',
    primaryDark: '#4f46e5',
    primaryDeep: '#4338ca',
    secondaryRgb: '139, 92, 246',
    secondary: '#8b5cf6',
    secondaryDark: '#7c3aed',
    ink: '#1e1b4b',
    textSecondary: '#4c4a6a',
    textTertiary: '#6b6890',
    background: '#eef2ff',
    bg1: '#eef2ff',
    bg2: '#fdf2f8',
    bg3: '#ecfeff',
    glow1Rgb: '129, 140, 248',
    glow2Rgb: '244, 114, 182',
    glow3Rgb: '34, 211, 238',
    shadowRgb: '49, 46, 129',
  },
  emerald: {
    primaryRgb: '16, 185, 129',
    primary: '#10b981',
    primaryDark: '#059669',
    primaryDeep: '#047857',
    secondaryRgb: '20, 184, 166',
    secondary: '#14b8a6',
    secondaryDark: '#0d9488',
    ink: '#10352b',
    textSecondary: '#3f5f55',
    textTertiary: '#648077',
    background: '#ecfdf5',
    bg1: '#ecfdf5',
    bg2: '#f0fdfa',
    bg3: '#eff6ff',
    glow1Rgb: '52, 211, 153',
    glow2Rgb: '45, 212, 191',
    glow3Rgb: '125, 211, 252',
    shadowRgb: '6, 78, 59',
  },
  rose: {
    primaryRgb: '236, 72, 153',
    primary: '#ec4899',
    primaryDark: '#db2777',
    primaryDeep: '#be185d',
    secondaryRgb: '192, 38, 211',
    secondary: '#c026d3',
    secondaryDark: '#a21caf',
    ink: '#3b0a24',
    textSecondary: '#6b4353',
    textTertiary: '#8a6474',
    background: '#fff1f2',
    bg1: '#fff1f2',
    bg2: '#fdf2f8',
    bg3: '#fff7ed',
    glow1Rgb: '251, 113, 133',
    glow2Rgb: '244, 114, 182',
    glow3Rgb: '251, 191, 36',
    shadowRgb: '136, 19, 55',
  },
  amber: {
    primaryRgb: '245, 158, 11',
    primary: '#f59e0b',
    primaryDark: '#d97706',
    primaryDeep: '#b45309',
    secondaryRgb: '251, 146, 60',
    secondary: '#fb923c',
    secondaryDark: '#ea580c',
    ink: '#3b2606',
    textSecondary: '#6b5635',
    textTertiary: '#8a7555',
    background: '#fffbeb',
    bg1: '#fffbeb',
    bg2: '#fff7ed',
    bg3: '#fefce8',
    glow1Rgb: '251, 191, 36',
    glow2Rgb: '251, 146, 60',
    glow3Rgb: '253, 224, 71',
    shadowRgb: '120, 53, 15',
  },
  ocean: {
    primaryRgb: '14, 165, 233',
    primary: '#0ea5e9',
    primaryDark: '#0284c7',
    primaryDeep: '#0369a1',
    secondaryRgb: '6, 182, 212',
    secondary: '#06b6d4',
    secondaryDark: '#0891b2',
    ink: '#0c2d48',
    textSecondary: '#3f5d75',
    textTertiary: '#648096',
    background: '#f0f9ff',
    bg1: '#f0f9ff',
    bg2: '#ecfeff',
    bg3: '#eff6ff',
    glow1Rgb: '56, 189, 248',
    glow2Rgb: '34, 211, 238',
    glow3Rgb: '129, 140, 248',
    shadowRgb: '12, 74, 110',
  },
};

const CSS_VARIABLE_MAP: Record<keyof PaletteTokens, string> = {
  primaryRgb: '--palette-primary-rgb',
  primary: '--palette-primary',
  primaryDark: '--palette-primary-dark',
  primaryDeep: '--palette-primary-deep',
  secondaryRgb: '--palette-secondary-rgb',
  secondary: '--palette-secondary',
  secondaryDark: '--palette-secondary-dark',
  ink: '--palette-ink',
  textSecondary: '--palette-text-secondary',
  textTertiary: '--palette-text-tertiary',
  background: '--palette-bg',
  bg1: '--palette-bg-1',
  bg2: '--palette-bg-2',
  bg3: '--palette-bg-3',
  glow1Rgb: '--palette-glow-1-rgb',
  glow2Rgb: '--palette-glow-2-rgb',
  glow3Rgb: '--palette-glow-3-rgb',
  shadowRgb: '--palette-shadow-rgb',
};

export function isPaletteId(value: unknown): value is PaletteId {
  return typeof value === 'string' && PALETTES.some((palette) => palette.id === value);
}

export function paletteMeta(id: PaletteId): PaletteMeta {
  return PALETTES.find((palette) => palette.id === id) ?? PALETTES[0]!;
}

export function getStoredPalette(): PaletteId {
  if (typeof window === 'undefined') return DEFAULT_PALETTE;
  try {
    const stored = window.localStorage.getItem(PALETTE_STORAGE_KEY);
    return isPaletteId(stored) ? stored : DEFAULT_PALETTE;
  } catch {
    return DEFAULT_PALETTE;
  }
}

function applyPaletteVariables(id: PaletteId): void {
  if (typeof document === 'undefined') return;
  const tokens = PALETTE_TOKENS[id];
  const style = document.documentElement.style;
  for (const key of Object.keys(tokens) as (keyof PaletteTokens)[]) {
    style.setProperty(CSS_VARIABLE_MAP[key], tokens[key]);
  }
}

export interface ApplyPaletteOptions {
  persist?: boolean;
}

export function applyPalette(palette: PaletteId, options: ApplyPaletteOptions = {}): void {
  const target = isPaletteId(palette) ? palette : DEFAULT_PALETTE;
  const meta = paletteMeta(target);
  if (typeof document !== 'undefined') {
    document.documentElement.dataset.theme = THEME_ID;
    document.documentElement.dataset.palette = target;
    applyPaletteVariables(target);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', meta.themeColor);
  }
  if (options.persist !== false && typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(PALETTE_STORAGE_KEY, target);
    } catch {
      // Penyimpanan lokal bisa diblokir; palet tetap berlaku untuk sesi ini.
    }
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent<PaletteId>(PALETTE_EVENT, { detail: target }));
  }
}

export function nextPalette(current: PaletteId): PaletteId {
  const index = PALETTES.findIndex((palette) => palette.id === current);
  return PALETTES[(index + 1) % PALETTES.length]?.id ?? DEFAULT_PALETTE;
}

export function cyclePalette(current: PaletteId = getStoredPalette()): PaletteId {
  const next = nextPalette(current);
  applyPalette(next);
  return next;
}

let initialized = false;

export function initTheme(): PaletteId {
  const palette = getStoredPalette();
  applyPalette(palette, { persist: false });
  if (!initialized && typeof window !== 'undefined') {
    initialized = true;
    window.addEventListener('storage', (event) => {
      if (event.key !== PALETTE_STORAGE_KEY) return;
      const next = isPaletteId(event.newValue) ? event.newValue : DEFAULT_PALETTE;
      applyPalette(next, { persist: false });
    });
  }
  return palette;
}
