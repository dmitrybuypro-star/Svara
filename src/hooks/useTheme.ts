import { useCallback, useEffect, useState } from 'react';

/**
 * Theme management — applies `[data-theme]` and `[data-theme-variant]`
 * to `<body>` and persists the user's choice in localStorage. CSS variables
 * declared in `index.html` resolve against these attributes, so the entire
 * app reacts automatically.
 *
 * `pref` is the user's intent: 'system' (follow Telegram / OS), 'light',
 * or 'dark'. `active` is the resolved theme actually rendered.
 *
 * `oled` is an opt-in modifier that applies on top of dark, giving the
 * pure-black variant for AMOLED displays.
 */
export type ThemePref = 'system' | 'light' | 'dark';
export type ThemeName = 'light' | 'dark';

const STORAGE_PREF = 'svara_theme';
const STORAGE_VARIANT = 'svara_theme_variant';

const readPref = (): ThemePref => {
  try {
    const v = localStorage.getItem(STORAGE_PREF);
    if (v === 'light' || v === 'dark' || v === 'system') return v;
  } catch {
    // ignore
  }
  return 'system';
};

const readOled = (): boolean => {
  try {
    return localStorage.getItem(STORAGE_VARIANT) === 'oled';
  } catch {
    return false;
  }
};

const detectSystemTheme = (): ThemeName => {
  if (typeof window === 'undefined') return 'dark';
  const tg = (
    window as Window & {
      Telegram?: { WebApp?: { colorScheme?: string } };
    }
  ).Telegram?.WebApp;
  if (tg?.colorScheme) return tg.colorScheme === 'light' ? 'light' : 'dark';
  if (window.matchMedia?.('(prefers-color-scheme: light)').matches) return 'light';
  return 'dark';
};

const apply = (active: ThemeName, oled: boolean): void => {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  const body = document.body;
  root.dataset.theme = active;
  if (body) body.dataset.theme = active;
  const wantVariant = active === 'dark' && oled ? 'oled' : '';
  if (wantVariant) {
    root.dataset.themeVariant = wantVariant;
    if (body) body.dataset.themeVariant = wantVariant;
  } else {
    delete root.dataset.themeVariant;
    if (body) delete body.dataset.themeVariant;
  }
};

export interface UseThemeResult {
  pref: ThemePref;
  active: ThemeName;
  oled: boolean;
  setPref: (next: ThemePref) => void;
  setOled: (next: boolean) => void;
}

export function useTheme(): UseThemeResult {
  const [pref, setPrefState] = useState<ThemePref>(readPref);
  const [oled, setOledState] = useState<boolean>(readOled);
  const [active, setActive] = useState<ThemeName>(() =>
    pref === 'system' ? detectSystemTheme() : pref,
  );

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PREF, pref);
    } catch {
      // ignore
    }
    if (pref !== 'system') {
      setActive(pref);
      return;
    }
    const update = () => setActive(detectSystemTheme());
    update();
    const mq = window.matchMedia?.('(prefers-color-scheme: dark)');
    mq?.addEventListener?.('change', update);
    return () => {
      mq?.removeEventListener?.('change', update);
    };
  }, [pref]);

  useEffect(() => {
    try {
      if (oled) localStorage.setItem(STORAGE_VARIANT, 'oled');
      else localStorage.removeItem(STORAGE_VARIANT);
    } catch {
      // ignore
    }
  }, [oled]);

  useEffect(() => {
    apply(active, oled);
  }, [active, oled]);

  const setPref = useCallback((next: ThemePref) => setPrefState(next), []);
  const setOled = useCallback((next: boolean) => setOledState(next), []);

  return { pref, active, oled, setPref, setOled };
}
