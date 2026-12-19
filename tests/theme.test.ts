import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  DEFAULT_THEME,
  THEMES,
  THEME_EVENT,
  THEME_STORAGE_KEY,
  applyTheme,
  cycleTheme,
  getStoredTheme,
  initTheme,
  isThemeId,
  nextTheme,
  themeMeta,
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
    documentElement: { dataset: {} as Record<string, string> },
    querySelector: vi.fn(() => meta),
  };
  vi.stubGlobal('window', win);
  vi.stubGlobal('document', doc);
  return { storage, meta, win, doc };
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('theme metadata', () => {
  it('menyediakan tiga tema dengan id unik', () => {
    expect(THEMES.map((theme) => theme.id)).toEqual([
      'brutalism',
      'minimalism',
      'glassmorphism',
    ]);
    expect(new Set(THEMES.map((theme) => theme.id)).size).toBe(THEMES.length);
  });

  it('memvalidasi id tema', () => {
    expect(isThemeId(DEFAULT_THEME)).toBe(true);
    expect(isThemeId('minimalism')).toBe(true);
    expect(isThemeId('unknown')).toBe(false);
    expect(isThemeId(null)).toBe(false);
  });

  it('mengembalikan metadata sesuai id atau fallback ke default', () => {
    expect(themeMeta('glassmorphism').label).toBe('Glassmorphism');
    expect(themeMeta('unknown' as never).id).toBe(DEFAULT_THEME);
  });

  it('memutar tema secara berurutan lalu kembali ke awal', () => {
    expect(nextTheme('brutalism')).toBe('minimalism');
    expect(nextTheme('minimalism')).toBe('glassmorphism');
    expect(nextTheme('glassmorphism')).toBe('brutalism');
  });
});

describe('theme persistence', () => {
  it('memakai tema default saat preferensi belum ada atau tidak valid', () => {
    stubBrowser({ [THEME_STORAGE_KEY]: 'tidak-ada' });
    expect(getStoredTheme()).toBe(DEFAULT_THEME);
  });

  it('menerapkan tema ke dokumen, meta theme-color, dan localStorage', () => {
    const { storage, meta, win, doc } = stubBrowser();
    const events: string[] = [];
    win.addEventListener(THEME_EVENT, (event) => {
      events.push((event as CustomEvent<string>).detail);
    });

    applyTheme('minimalism');

    expect(doc.documentElement.dataset.theme).toBe('minimalism');
    expect(meta.setAttribute).toHaveBeenCalledWith('content', '#F7F8FA');
    expect(storage.getItem(THEME_STORAGE_KEY)).toBe('minimalism');
    expect(events).toEqual(['minimalism']);
  });

  it('mode persist false tidak menimpa preferensi tersimpan', () => {
    const { storage, doc } = stubBrowser({ [THEME_STORAGE_KEY]: 'brutalism' });
    applyTheme('glassmorphism', { persist: false });
    expect(doc.documentElement.dataset.theme).toBe('glassmorphism');
    expect(storage.getItem(THEME_STORAGE_KEY)).toBe('brutalism');
  });

  it('cycleTheme berpindah tema dan menyimpannya', () => {
    const { storage, doc } = stubBrowser();
    expect(cycleTheme()).toBe('minimalism');
    expect(storage.getItem(THEME_STORAGE_KEY)).toBe('minimalism');
    expect(cycleTheme('glassmorphism')).toBe('brutalism');
    expect(doc.documentElement.dataset.theme).toBe('brutalism');
  });

  it('initTheme menerapkan tema tersimpan dan mengikuti perubahan tab lain', () => {
    const { doc, win, meta } = stubBrowser({ [THEME_STORAGE_KEY]: 'glassmorphism' });
    expect(initTheme()).toBe('glassmorphism');
    expect(doc.documentElement.dataset.theme).toBe('glassmorphism');
    expect(meta.setAttribute).toHaveBeenLastCalledWith('content', '#EEF2FF');

    const storageEvent = new Event('storage');
    Object.defineProperties(storageEvent, {
      key: { value: THEME_STORAGE_KEY },
      newValue: { value: 'minimalism' },
    });
    win.dispatchEvent(storageEvent);
    expect(doc.documentElement.dataset.theme).toBe('minimalism');
  });
});
