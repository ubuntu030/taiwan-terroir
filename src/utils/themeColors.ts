import type { ThemeId } from '../context/ThemeContext';
import type { HistoricalEraProfile } from '../data/historicalEras';

interface RgbColor {
  r: number;
  g: number;
  b: number;
}

interface HslColor {
  h: number;
  s: number;
  l: number;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

function parseHex(hex: string): RgbColor | null {
  const clean = hex.trim().replace(/^#/, '');
  if (/^[0-9a-fA-F]{3}$/.test(clean)) {
    return {
      r: parseInt(clean[0] + clean[0], 16),
      g: parseInt(clean[1] + clean[1], 16),
      b: parseInt(clean[2] + clean[2], 16),
    };
  }
  if (/^[0-9a-fA-F]{6}$/.test(clean)) {
    return {
      r: parseInt(clean.slice(0, 2), 16),
      g: parseInt(clean.slice(2, 4), 16),
      b: parseInt(clean.slice(4, 6), 16),
    };
  }
  return null;
}

function rgbToHex({ r, g, b }: RgbColor): string {
  const toHex = (n: number) => Math.round(clamp(n, 0, 255)).toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function rgbToHsl({ r, g, b }: RgbColor): HslColor {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const delta = max - min;
  const l = (max + min) / 2;

  if (delta === 0) {
    return { h: 0, s: 0, l };
  }

  const s = l > 0.5 ? delta / (2 - max - min) : delta / (max + min);
  let h = 0;

  if (max === rn) {
    h = (gn - bn) / delta + (gn < bn ? 6 : 0);
  } else if (max === gn) {
    h = (bn - rn) / delta + 2;
  } else {
    h = (rn - gn) / delta + 4;
  }
  h /= 6;

  return { h, s, l };
}

function hslToRgb({ h, s, l }: HslColor): RgbColor {
  if (s === 0) {
    const val = Math.round(l * 255);
    return { r: val, g: val, b: val };
  }

  const hue2rgb = (p: number, q: number, t: number) => {
    let tn = t;
    if (tn < 0) tn += 1;
    if (tn > 1) tn -= 1;
    if (tn < 1 / 6) return p + (q - p) * 6 * tn;
    if (tn < 1 / 2) return q;
    if (tn < 2 / 3) return p + (q - p) * (2 / 3 - tn) * 6;
    return p;
  };

  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;

  return {
    r: Math.round(hue2rgb(p, q, h + 1 / 3) * 255),
    g: Math.round(hue2rgb(p, q, h) * 255),
    b: Math.round(hue2rgb(p, q, h - 1 / 3) * 255),
  };
}

function hslToHex(hsl: HslColor): string {
  return rgbToHex(hslToRgb(hsl));
}

export function mixHex(hexA: string, hexB: string, weightB: number): string {
  const a = parseHex(hexA);
  const b = parseHex(hexB);
  if (!a || !b) return hexA;
  const w = clamp(weightB, 0, 1);
  return rgbToHex({
    r: a.r * (1 - w) + b.r * w,
    g: a.g * (1 - w) + b.g * w,
    b: a.b * (1 - w) + b.b * w,
  });
}

/**
 * Converts a hex color into an rgba() CSS string with explicit alpha.
 */
export function hexWithAlpha(hex: string, alpha: number): string {
  const rgb = parseHex(hex);
  const a = clamp(alpha, 0, 1);
  if (!rgb) {
    return `color-mix(in srgb, ${hex} ${Math.round(a * 100)}%, transparent)`;
  }
  return `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${a})`;
}

/**
 * Adapts a county or historical-region accent color to maintain WCAG contrast
 * and tonal harmony on the active theme's surface and map canvas.
 */
export function adaptAccentColor(hex: string, theme: ThemeId): string {
  if (theme === 'washi') return hex;
  if (theme === 'archival') {
    return mixHex(hex, '#5A3A1E', 0.14);
  }

  const rgb = parseHex(hex);
  if (!rgb) return hex;
  const hsl = rgbToHsl(rgb);
  return hslToHex({
    h: hsl.h,
    s: clamp(hsl.s, 0.34, 0.62),
    l: clamp(hsl.l * 0.45 + 0.5, 0.66, 0.76),
  });
}

/**
 * Adapts a light-mode map polygon fill color for aged parchment or dark nocturne cartography.
 */
export function adaptMapFill(hex: string, theme: ThemeId): string {
  if (theme === 'washi') return hex;
  if (theme === 'archival') {
    return mixHex(hex, '#DFCDAE', 0.28);
  }

  const rgb = parseHex(hex);
  if (!rgb) return hex;
  const hsl = rgbToHsl(rgb);
  return hslToHex({
    h: hsl.h,
    s: clamp(hsl.s, 0.14, 0.28),
    l: clamp(0.2 + (hsl.l - 0.78) * 0.32, 0.2, 0.27),
  });
}

/**
 * Adapts historical sea routes, boundaries, railways, and indigenous trail strokes.
 */
export function adaptOverlayLineColor(hex: string, theme: ThemeId): string {
  if (theme === 'washi') return hex;
  if (theme === 'archival') {
    return mixHex(hex, '#6B4220', 0.16);
  }

  const rgb = parseHex(hex);
  if (!rgb) return hex;
  const hsl = rgbToHsl(rgb);
  return hslToHex({
    h: hsl.h,
    s: clamp(hsl.s, 0.4, 0.68),
    l: clamp(0.64 + (1 - hsl.l) * 0.08, 0.64, 0.74),
  });
}

/**
 * Adapts an entire HistoricalEraProfile palette to the active reading theme.
 */
export function adaptEraPalette(
  palette: HistoricalEraProfile['palette'],
  theme: ThemeId
): HistoricalEraProfile['palette'] {
  if (theme === 'washi') return palette;

  if (theme === 'archival') {
    return {
      canvasBg: mixHex(palette.canvasBg, '#E6D6BC', 0.42),
      borderColor: mixHex(palette.borderColor, '#B7A287', 0.35),
      gridColor: mixHex(palette.gridColor, '#C9B596', 0.35),
      inkColor: '#2B2118',
      highlightColor: adaptAccentColor(palette.highlightColor, 'archival'),
    };
  }

  return {
    canvasBg: mixHex(palette.canvasBg, '#121B17', 0.88),
    borderColor: '#2E4037',
    gridColor: '#283931',
    inkColor: '#D8D1C4',
    highlightColor: adaptAccentColor(palette.highlightColor, 'nocturne'),
  };
}
