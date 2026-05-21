/**
 * Haptic feedback helpers — ported from Svara_v143 with the telegram.ts
 * dependency inlined to avoid pulling the rest of the v143 service layer.
 */

const STORAGE_VIBRATION_KEY = 'svara_vibration';

interface TelegramHapticFeedback {
  impactOccurred?: (style: 'light' | 'medium' | 'heavy' | 'rigid' | 'soft') => void;
  selectionChanged?: () => void;
  notificationOccurred?: (type: 'error' | 'success' | 'warning') => void;
}

interface TelegramWebAppGlobal {
  HapticFeedback?: TelegramHapticFeedback;
}

const getTelegramHaptics = (): TelegramHapticFeedback | null => {
  if (typeof window === 'undefined') return null;
  const tg = (window as Window & {
    Telegram?: { WebApp?: TelegramWebAppGlobal };
  }).Telegram?.WebApp;
  return tg?.HapticFeedback ?? null;
};

const isAndroid = (): boolean => {
  if (typeof navigator === 'undefined') return false;
  return /Android/i.test(navigator.userAgent ?? '');
};

const vibrationDisabled = (): boolean => {
  try {
    return localStorage.getItem(STORAGE_VIBRATION_KEY) === 'off';
  } catch {
    return false;
  }
};

const webVibrate = (pattern: number | number[]): boolean => {
  if (typeof navigator === 'undefined' || typeof navigator.vibrate !== 'function') return false;
  try {
    navigator.vibrate(pattern);
    return true;
  } catch {
    return false;
  }
};

export const hapticTap = (): void => {
  if (vibrationDisabled()) return;
  const haptics = getTelegramHaptics();
  let firedTelegram = false;

  if (haptics) {
    try {
      if (typeof haptics.impactOccurred === 'function') {
        haptics.impactOccurred('light');
        firedTelegram = true;
      } else if (typeof haptics.selectionChanged === 'function') {
        haptics.selectionChanged();
        firedTelegram = true;
      }
    } catch {
      // ignore
    }
  }

  if (!firedTelegram || isAndroid()) webVibrate(15);
};

export const hapticSuccess = (): void => {
  if (vibrationDisabled()) return;
  const haptics = getTelegramHaptics();
  let firedTelegram = false;

  if (haptics?.notificationOccurred) {
    try {
      haptics.notificationOccurred('success');
      firedTelegram = true;
    } catch {
      // ignore
    }
  }

  if (!firedTelegram || isAndroid()) webVibrate([35, 60, 35]);
};
