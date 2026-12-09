import { Moon, ScrollText, Sun } from 'lucide-react';
import { THEME_OPTIONS, useTheme, type ThemeId } from '../context/ThemeContext';

const THEME_ICONS: Record<ThemeId, typeof Sun> = {
  washi: Sun,
  archival: ScrollText,
  nocturne: Moon,
};

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();

  return (
    <div
      role="radiogroup"
      aria-label="切換閱讀配色主題"
      className="inline-flex items-center gap-0.5 rounded-full border border-line bg-canvas/85 p-0.5 shadow-editorial-sm"
    >
      {THEME_OPTIONS.map((option) => {
        const active = theme === option.id;
        const Icon = THEME_ICONS[option.id];

        return (
          <button
            key={option.id}
            type="button"
            role="radio"
            aria-checked={active}
            title={`${option.label}：${option.description}`}
            onClick={() => setTheme(option.id)}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium tracking-[0.04em] transition-all duration-150 ${
              active
                ? 'bg-surface text-fg shadow-editorial-sm ring-1 ring-line-strong/70'
                : 'text-fg-muted hover:text-fg'
            }`}
          >
            <span
              className="inline-block h-2.5 w-2.5 shrink-0 rounded-full border"
              style={{
                backgroundColor: option.swatchCanvas,
                borderColor: option.swatchAccent,
              }}
              aria-hidden="true"
            />
            <Icon className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span>{option.shortLabel}</span>
          </button>
        );
      })}
    </div>
  );
}
