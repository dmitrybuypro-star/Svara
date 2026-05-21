import { useTranslation } from 'react-i18next';

import { useTheme } from '@/hooks/useTheme';
import type { ThemePref } from '@/hooks/useTheme';

/**
 * ThemeToggle — three-segment switcher (System / Light / Dark) with an OLED
 * opt-in row that appears when Dark is active. Visual styling uses the
 * Svara_v143 tokens (`var(--bg2)`, `var(--text)`, etc.) so it tracks the
 * active theme.
 */
export function ThemeToggle() {
  const { t, i18n } = useTranslation('common');
  const { pref, active, oled, setPref, setOled } = useTheme();

  const isRu = i18n.language === 'ru';
  const labels: Record<ThemePref, string> = isRu
    ? { system: 'Системная', light: 'Светлая', dark: 'Тёмная' }
    : { system: 'System', light: 'Light', dark: 'Dark' };

  const segments: ThemePref[] = ['system', 'light', 'dark'];

  return (
    <div className="w-full">
      <h3 className="font-semibold text-[15px] text-text tracking-tighter leading-tight mb-2 text-left">
        {t('appearance', { defaultValue: isRu ? 'Внешний вид' : 'Appearance' })}
      </h3>
      <div
        className="flex items-center gap-1 p-1 rounded-[12px]"
        style={{ background: 'var(--input)' }}
      >
        {segments.map((seg) => {
          const isActive = pref === seg;
          return (
            <button
              key={seg}
              type="button"
              onClick={() => setPref(seg)}
              className="flex-1 h-[40px] rounded-[10px] text-[13px] font-semibold transition-colors"
              style={{
                background: isActive ? 'var(--accent)' : 'transparent',
                color: isActive ? '#fff' : 'var(--hint)',
              }}
            >
              {labels[seg]}
            </button>
          );
        })}
      </div>
      {active === 'dark' && (
        <button
          type="button"
          onClick={() => setOled(!oled)}
          className="mt-2 w-full h-[44px] px-3 rounded-[10px] flex items-center justify-between"
          style={{ background: 'var(--bg2)' }}
        >
          <span className="text-[13px] font-medium" style={{ color: 'var(--text)' }}>
            {isRu ? 'OLED-режим (чёрный фон)' : 'OLED mode (true black)'}
          </span>
          <span
            className="inline-block w-[36px] h-[20px] rounded-full transition-colors relative"
            style={{ background: oled ? 'var(--green)' : 'var(--toggle-off)' }}
          >
            <span
              className="absolute top-[2px] w-[16px] h-[16px] rounded-full bg-white transition-all"
              style={{ left: oled ? '18px' : '2px' }}
            />
          </span>
        </button>
      )}
    </div>
  );
}
