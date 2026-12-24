import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  DEFAULT_PALETTE,
  PALETTES,
  PALETTE_EVENT,
  PALETTE_STORAGE_KEY,
  THEME_ID,
  applyPalette,
  cyclePalette,
  getStoredPalette,
  initTheme,
  isPaletteId,
  nextPalette,
  paletteMeta,
} from '@/core/theme';

function createStorage(initial: Record<string, string> = {}): Storage {
  const data = new Map(Object.entries(initial));
  return {
    get length() {
      return data.size;
    },
    clear: () => data.clear(),
    getItem: (key) => data.get(key) ?? null,
    key: (index) => Array.from(data.keys())[index] ?? null,
    removeItem: (key) => {
      data.delete(key);
    },
    setItem: (key, value) => {
      data.set(key, String(value));
    },
  };
}

function stubBrowser(initial: Record<string, string> = {}) {
  const storage = createStorage(initial);
  const meta = { setAttribute: vi.fn() };
  const win = Object.assign(new EventTarget(), { localStorage: storage });
  const doc = {
    documentElement: { dataset: {} as Record<string, string>, style: { setProperty: vi.fn() } },
    querySelector: vi.fn(() => meta),
  };
  vi.stubGlobal('window', win);
  vi.stubGlobal('document', doc);
  return { storage, meta, win, doc };
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('palette metadata', () => {
  it('menyediakan lima warna palet dengan id unik untuk Glassmorphism', () => {
    expect(THEME_ID).toBe('glassmorphism');
    expect(PALETTES.map((palette) => palette.id)).toEqual([
      'indigo',
      'emerald',
      'rose',
      'amber',
      'ocean',
    ]);
    expect(new Set(PALETTES.map((palette) => palette.id)).size).toBe(PALETTES.length);
  });

  it('memvalidasi id palet', () => {
    expect(isPaletteId(DEFAULT_PALETTE)).toBe(true);
    expect(isPaletteId('emerald')).toBe(true);
    expect(isPaletteId('brutalism')).toBe(false);
    expect(isPaletteId('unknown')).toBe(false);
    expect(isPaletteId(null)).toBe(false);
  });

  it('mengembalikan metadata sesuai id atau fallback ke default', () => {
    expect(paletteMeta('indigo').label).toBe('Indigo');
    expect(paletteMeta('unknown' as never).id).toBe(DEFAULT_PALETTE);
  });

  it('memutar warna palet secara berurutan lalu kembali ke awal', () => {
    expect(nextPalette('indigo')).toBe('emerald');
    expect(nextPalette('emerald')).toBe('rose');
    expect(nextPalette('rose')).toBe('amber');
    expect(nextPalette('amber')).toBe('ocean');
    expect(nextPalette('ocean')).toBe('indigo');
  });
});

describe('palette persistence', () => {
  it('memakai palet default saat preferensi belum ada atau tidak valid', () => {
    stubBrowser({ [PALETTE_STORAGE_KEY]: 'tidak-ada' });
    expect(getStoredPalette()).toBe(DEFAULT_PALETTE);
  });

  it('menerapkan palet, selalu memakai Glassmorphism, dan menyimpan preferensi', () => {
    const { storage, meta, win, doc } = stubBrowser();
    const events: string[] = [];
    win.addEventListener(PALETTE_EVENT, (event) => {
      events.push((event as CustomEvent<string>).detail);
    });

    applyPalette('emerald');

    expect(doc.documentElement.dataset.theme).toBe('glassmorphism');
    expect(doc.documentElement.dataset.palette).toBe('emerald');
    expect(doc.documentElement.style.setProperty).toHaveBeenCalledWith(
      '--palette-primary',
      '#10b981',
    );
    expect(meta.setAttribute).toHaveBeenCalledWith('content', '#ecfdf5');
    expect(storage.getItem(PALETTE_STORAGE_KEY)).toBe('emerald');
    expect(events).toEqual(['emerald']);
  });

  it('mode persist false tidak menimpa preferensi tersimpan', () => {
    const { storage, doc } = stubBrowser({ [PALETTE_STORAGE_KEY]: 'amber' });
    applyPalette('ocean', { persist: false });
    expect(doc.documentElement.dataset.palette).toBe('ocean');
    expect(storage.getItem(PALETTE_STORAGE_KEY)).toBe('amber');
  });

  it('cyclePalette berpindah palet dan menyimpannya', () => {
    const { storage, doc } = stubBrowser();
    expect(cyclePalette()).toBe('emerald');
    expect(storage.getItem(PALETTE_STORAGE_KEY)).toBe('emerald');
    expect(cyclePalette('ocean')).toBe('indigo');
    expect(doc.documentElement.dataset.palette).toBe('indigo');
    expect(doc.documentElement.dataset.theme).toBe('glassmorphism');
  });

  it('initTheme menerapkan palet tersimpan dan mengikuti perubahan tab lain', () => {
    const { doc, win, meta } = stubBrowser({ [PALETTE_STORAGE_KEY]: 'rose' });
    expect(initTheme()).toBe('rose');
    expect(doc.documentElement.dataset.theme).toBe('glassmorphism');
    expect(doc.documentElement.dataset.palette).toBe('rose');
    expect(meta.setAttribute).toHaveBeenLastCalledWith('content', '#fff1f2');

    const storageEvent = new Event('storage');
    Object.defineProperties(storageEvent, {
      key: { value: PALETTE_STORAGE_KEY },
      newValue: { value: 'ocean' },
    });
    win.dispatchEvent(storageEvent);
    expect(doc.documentElement.dataset.palette).toBe('ocean');
    expect(doc.documentElement.dataset.theme).toBe('glassmorphism');
  });
});
