# Design System Master File

> **LOGIC:** When building a specific page, first check `design-system/pages/[page-name].md`.
> If that file exists, its rules **override** this Master file.
> If not, strictly follow the rules below.

---

**Project:** Taiwan Terroir（島嶼風土誌）
**Updated:** 2026-12-08
**Category:** Cultural Atlas & Editorial Archive
**Style Direction:** Semantic Editorial Washi × Swiss Modernism 2.0（語意化風土編輯誌 × 多主題古今輿圖系統）

---

## Global Rules

### Semantic Token Architecture (`@theme inline` + `[data-theme]`)

All Tailwind utility colors (`bg-canvas`, `bg-surface`, `text-fg`, `border-line`, `bg-primary`, `text-accent`, etc.) resolve dynamically at runtime via `@theme inline` in [src/index.css](file:///e:/Coding/Javascript/ReactJS/taiwan-terroir/src/index.css) backed by `[data-theme]` CSS custom properties.

| Semantic Token | Tailwind Class Prefix | Purpose & Hierarchy |
|----------------|-----------------------|---------------------|
| `--theme-canvas` | `canvas` | Primary page canvas; intentionally darker/warmer than `surface` to frame editorial cards |
| `--theme-surface` | `surface` | Elevated primary cards, sticky detail panels, header bar, modals |
| `--theme-surface-subtle` | `surface-subtle` | Nested tiles, specialty cards, tags, search input inside `surface` |
| `--theme-fg` | `fg` | Primary headings & body copy (>10:1 contrast on `canvas`/`surface`) |
| `--theme-fg-muted` | `fg-muted` | Metadata, captions, secondary copy (>=4.5:1 AA contrast) |
| `--theme-fg-inverse` | `fg-inverse` | Text on filled `fg` chips (e.g., active gallery category pill) |
| `--theme-line` | `line` | 1px hairline grid dividers & card borders |
| `--theme-line-strong` | `line-strong` | Hover/active borders, modal frames & structural rules |
| `--theme-primary` | `primary` | Primary actions, active tabs, focus rings |
| `--theme-primary-hover` | `primary-hover` | Hover/pressed state for Primary surfaces |
| `--theme-on-primary` | `on-primary` | Text/icons on filled `primary` buttons (dark ink in Nocturne, ivory in light themes) |
| `--theme-accent` | `accent` | Modern mode highlight, active county pill, CTA accents |
| `--theme-accent-decorative` | `accent-decorative` | Decorative map strokes, Tropic of Cancer line, compass pointer |
| `--theme-on-accent` | `on-accent` | Text/icons on filled `accent` / `heritage` / `austronesian` surfaces |
| `--theme-heritage` | `heritage` | Historical eras, archival citations & timeline accents |
| `--theme-austronesian` | `austronesian` | Austronesian / Indigenous heritage badges & map markers |
| `--theme-destructive` | `destructive` | Error / clear states |
| `--theme-media-frame` | `media-frame` | Museum-dark stage for archival photos (preserved across all themes) |
| `--theme-on-media` | `on-media` | Overlay badges & navigation controls over archival photos |
| `--theme-scrim` | `scrim` | Modal backdrop scrim |

### Curated Theme Palettes

#### 1. 和紙日間 (`data-theme="washi"`, Light)
| Token | Hex | Notes |
|-------|-----|-------|
| `--theme-canvas` | `#EFEAE0` | Warm natural washi canvas (clear separation from `#FCF9F3`) |
| `--theme-surface` | `#FCF9F3` | Crisp editorial ivory panels |
| `--theme-surface-subtle` | `#F4EFE5` | Nested inset cards & chips |
| `--theme-fg` / `--theme-fg-muted` | `#1D2A23` / `#4E5D53` | Deep pine ink & muted sage (~6.2:1 on canvas) |
| `--theme-primary` / `--theme-on-primary` | `#234E3F` / `#FCF9F3` | Taiwan Forest Green (~8.9:1 contrast) |
| `--theme-accent` / `--theme-on-accent` | `#B34B24` / `#FCF9F3` | AA-tuned Terracotta (~5.1:1 contrast) |
| `--theme-heritage` / `--theme-austronesian` | `#755733` / `#8B3E2F` | Archival sepia & Austronesian earth |

#### 2. 古圖茶褐 (`data-theme="archival"`, Default · Sepia Cartography)
| Token | Hex | Notes |
|-------|-----|-------|
| `--theme-canvas` | `#E6DBC7` | Aged parchment desk canvas |
| `--theme-surface` | `#F4ECE0` | Warm vellum editorial panel |
| `--theme-surface-subtle` | `#ECE1CE` | Recessed archival note surface |
| `--theme-fg` / `--theme-fg-muted` | `#2B2118` / `#5F5041` | Iron-gall brown ink & warm umber |
| `--theme-primary` / `--theme-on-primary` | `#3B523F` / `#F8F2E7` | Muted botanical moss |
| `--theme-accent` / `--theme-on-accent` | `#9E3F1E` / `#F8F2E7` | Cinnabar seal vermilion |
| `--theme-heritage` / `--theme-austronesian` | `#6C4A24` / `#7E3224` | Antique map bronze & crimson |

#### 3. 夜讀墨青 (`data-theme="nocturne"`, Dark Reading Mode)
| Token | Hex | Notes |
|-------|-----|-------|
| `--theme-canvas` | `#0F1613` | Deep nocturnal pine-slate canvas |
| `--theme-surface` | `#17221D` | Elevated dark jade-charcoal card |
| `--theme-surface-subtle` | `#1F2D27` | Nested tiles & subtle inputs |
| `--theme-fg` / `--theme-fg-muted` | `#ECE6DA` / `#A4B1A8` | Soft warm ivory copy & misty sage metadata |
| `--theme-primary` / `--theme-on-primary` | `#6EB096` / `#0E1713` | Luminous celadon (~7.4:1 on surface; dark text on filled buttons) |
| `--theme-accent` / `--theme-on-accent` | `#E5835B` / `#14110E` | Warm kiln terracotta (~6.2:1 on surface) |
| `--theme-heritage` / `--theme-austronesian` | `#D7AC6F` / `#E4836F` | Brushed archival gold & coral earth |

### Multi-Layer Topographic Background & Surface Discipline

- **3-Layer Canvas Backdrop (`App.tsx` + `src/index.css`):**
  1. Base `--theme-canvas` with soft radial corner atmosphere (`--theme-glow-a`, `--theme-glow-b`).
  2. `.terroir-topo`: Fixed pointer-events-none CSS `mask-image` tile rendering low-contrast topographic contour curves and cartographic crosshair ticks tinted by `--theme-pattern-color` (automatically adapting across light, sepia, and dark themes).
  3. `.terroir-grain`: Subtle SVG `fractalNoise` paper texture at `--theme-grain-opacity`.
- **Elevation Rhythm:** Page `canvas` -> `surface` cards (`1px solid var(--theme-line)`) -> `surface-subtle` nested items. Reserve `shadow-editorial-md` / `lg` for sticky detail panels, floating map tooltips, and modals.

### Dynamic SVG Map & Data-Color Adaptation (`src/utils/themeColors.ts`)

County profiles (`src/data/taiwanCounties.ts`) and historical eras (`src/data/historicalEras.ts`) remain single-source light hex palettes. Components derive theme-aware colors dynamically without duplicating data tables:
- `adaptAccentColor(hex, theme)`: Preserves in `washi`, warms in `archival`, and lifts HSL lightness to `[0.66, 0.76]` in `nocturne` for WCAG AA contrast.
- `adaptMapFill(hex, theme)`: Preserves in `washi`, parchment-tints in `archival`, and maps to low-saturation dark cartographic slate `[0.20, 0.27]` in `nocturne`.
- `adaptOverlayLineColor(hex, theme)`: Ensures sea routes, 土牛紅線, railways, and indigenous trails stay legible across all 3 canvases.
- `adaptEraPalette(palette, theme)`: Adapts historical map canvas, grid, border, ink, and cartouche highlight colors per theme.
- **Anti-FOUC & Persistence (`index.html` + `src/context/ThemeContext.tsx`):** Synchronous `<head>` script reads `localStorage.getItem('taiwan-terroir-theme')` or defaults to `archival` before first paint.

### Typography

- **Chinese Heading / Editorial Serif:** `Noto Serif TC`, `Songti TC`, serif
- **English Display Serif:** `Cormorant Garamond`, Georgia, serif
- **Body / UI Sans:** `Noto Sans TC`, `-apple-system`, `BlinkMacSystemFont`, `Segoe UI`, sans-serif
- **Numeric Discipline:** Apply `font-variant-numeric: tabular-nums` on all years, era spans, counts, and map coordinates.

---

## Anti-Patterns (Do NOT Use)

- ❌ **Hardcoded hex values in `src/components/*.tsx`** — Always reference semantic Tailwind classes (`bg-canvas`, `bg-surface`, `text-fg`, `border-line`, etc.), `var(--theme-*)`, or `themeColors.ts` adapters.
- ❌ **Static `@theme` instead of `@theme inline`** — Dynamic `[data-theme]` switching with Tailwind opacity modifiers (`bg-surface/85`) requires `@theme inline`.
- ❌ **Mapping dark media frames to `bg-fg`** — Archival photos and modal scrims must use `bg-media-frame`, `text-on-media`, and `bg-scrim` so they remain dark-framed in both light and dark modes.
- ❌ **White text on `nocturne` primary/accent buttons** — Always pair filled `bg-primary` with `text-on-primary`, and `bg-accent` / `bg-heritage` / `bg-austronesian` with `text-on-accent`.
- ❌ **Missing `cursor-pointer` or `:focus-visible`** — Preserve accessible focus rings and pointer cursors across all controls.

---

## Pre-Delivery Checklist

- [x] Zero hardcoded hex colors in `src/components/*.tsx`
- [x] Semantic token architecture (`@theme inline` + 3 `[data-theme]` blocks) implemented
- [x] Multi-layer topographic + grain canvas background with canvas-vs-surface contrast
- [x] All 3 themes (`washi`, `archival`, `nocturne`) pass WCAG AA text & button contrast
- [x] Dynamic SVG map & data-color adaptation (`src/utils/themeColors.ts`) active
- [x] `prefers-reduced-motion` and `prefers-color-scheme` + anti-FOUC bootstrap verified
- [x] `tsc -b && vite build` passes cleanly
