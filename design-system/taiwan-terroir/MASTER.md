# Design System Master File

> **LOGIC:** When building a specific page, first check `design-system/pages/[page-name].md`.
> If that file exists, its rules **override** this Master file.
> If not, strictly follow the rules below.

---

**Project:** Taiwan Terroir（島嶼風土誌）
**Updated:** 2026-12-08
**Category:** Cultural Atlas & Editorial Archive
**Style Direction:** Editorial Washi × Swiss Modernism 2.0（和紙風土編輯誌 × 瑞士現代主義格線紀律）

---

## Global Rules

### Color Palette

| Role | Hex | CSS Variable | Contrast & Usage Notes |
|------|-----|--------------|------------------------|
| Background (Washi) | `#F7F3EB` | `--color-washi` | Page canvas with subtle radial atmosphere & grain |
| Surface / Card (Ivory) | `#FCF9F3` | `--color-ivory` | Elevated editorial cards, panels, modals |
| Foreground / Ink | `#1D2A23` | `--color-ink` | Primary headings & body copy (>12:1 on Washi/Ivory) |
| Muted Foreground | `#546258` | `--color-ink-muted` | Metadata, captions, secondary copy (~5.7:1 on Washi) |
| Primary (Forest) | `#234E3F` | `--color-forest` | Primary actions, active states, focus rings (~8.9:1 with `#FCF9F3`) |
| Primary Deep (Forest Deep) | `#1B3D31` | `--color-forest-deep` | Hover/pressed state for Forest surfaces |
| On Primary | `#FCF9F3` | `--color-on-forest` | Text/icons on Forest surfaces |
| Accent / CTA (Terracotta) | `#B34B24` | `--color-terracotta` | Tuned from `#C85A32` to pass WCAG AA 4.5:1 (~5.1:1 with `#FCF9F3`) |
| Decorative Terracotta | `#C85A32` | `--color-terracotta-warm` | Decorative map strokes, 1px rules, or large (>=18pt) display accents only |
| Historical Accent (Archival) | `#7A5C38` | `--color-archival` | Historical eras, indigenous archive badges & timelines (~5.8:1 on Ivory) |
| Austronesian Crimson Earth | `#8B3E2F` | `--color-austronesian` | Austronesian/Indigenous heritage accents (~7.1:1 with `#FCF9F3`) |
| Border (Sand) | `#DDD4C4` | `--color-sand` | 1px hairline grid dividers & card borders |
| Border Strong | `#C9BDAA` | `--color-sand-strong` | Hover/active borders & structural rules |
| Destructive | `#B91C1C` | `--color-destructive` | Error / clear states |

### Typography

- **Chinese Heading / Editorial Serif:** `Noto Serif TC`, `Songti TC`, serif
- **English Display Serif:** `Cormorant Garamond`, Georgia, serif
- **Body / UI Sans:** `Noto Sans TC`, `-apple-system`, `BlinkMacSystemFont`, `Segoe UI`, sans-serif
- **Numeric Discipline:** Apply `font-variant-numeric: tabular-nums` on all years, era spans, counts, and map coordinates.
- **Google Fonts:** [Cormorant Garamond + Noto Serif TC + Noto Sans TC](https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Noto+Sans+TC:wght@400;500;600&family=Noto+Serif+TC:wght@500;600;700;900&display=swap)

#### Modular Type Scale

| Role | Size / Line-Height | Tracking | Font |
|------|--------------------|----------|------|
| Masthead H1 | `30px`–`42px` / `1.2` | `0.06em` | `Noto Serif TC` (700) |
| Section H2 | `20px`–`24px` / `1.3` | `0.04em` | `Noto Serif TC` (600–700) |
| Card Title H3 | `16px`–`18px` / `1.4` | `0.02em` | `Noto Serif TC` (600) |
| Body | `14px`–`15px` / `1.65` | `0.01em` | `Noto Sans TC` (400–500) |
| Metadata / Eyebrow | `11px`–`12px` / `1.4` | `0.14em`–`0.2em` | `Cormorant Garamond` / `Noto Sans TC` |

### Spacing & Radius Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `--space-xs` | `4px` / `0.25rem` | Tight icon/label gaps |
| `--space-sm` | `8px` / `0.5rem` | Inline chip/button gaps |
| `--space-md` | `16px` / `1rem` | Standard card inner spacing |
| `--space-lg` | `24px` / `1.5rem` | Panel padding, grid gutters |
| `--space-xl` | `32px` / `2rem` | Section rhythm |
| `--space-2xl` | `48px` / `3rem` | Major chapter separation |
| `--radius-sm` | `4px` | Tags, compact archival badges |
| `--radius-md` | `8px` | Action buttons, inputs, thumbnails |
| `--radius-lg` | `12px` | Editorial cards, detail panels, modals |
| `--radius-pill` | `9999px` | Reserved strictly for filter chips & search input |

### Shadow Depths (Restrained Editorial Elevation)

| Level | Value | Usage |
|-------|-------|-------|
| `--shadow-sm` | `0 1px 2px rgba(29, 42, 35, 0.05)` | Subtle card lift |
| `--shadow-md` | `0 4px 12px rgba(29, 42, 35, 0.07)` | Sticky detail panel, hovered cards |
| `--shadow-lg` | `0 12px 28px rgba(29, 42, 35, 0.12)` | Lightbox modal, popovers |

---

## Style Guidelines (Swiss Modernism 2.0 × Editorial Atlas)

- **Grid System:** 12-column responsive grid (`max-w-[1380px]`), `7:5` split for interactive map (`lg:col-span-7`) + sticky detail panel (`lg:col-span-5`), followed by structured directory & archival gallery chapters separated by `1px` `--color-sand` hairline rules.
- **Surface Discipline:** Prefer crisp `1px solid var(--color-sand)` borders over heavy drop shadows. Reserve shadows for sticky/floating surfaces and modals.
- **Dual-Mode Clarity:** Modern 22-county mode anchors on `--color-forest` + `--color-terracotta`; Historical eras & indigenous archive mode shifts emphasis to `--color-archival` (`#7A5C38`) while keeping the shared Washi paper canvas.

---

## Anti-Patterns (Do NOT Use)

- ❌ **Hardcoded hex values in components** — Always reference `@theme` / CSS variables (`bg-washi`, `text-ink`, `border-sand`, etc.)
- ❌ **Low-contrast accent text** — Never place `#FCF9F3` / `#FFFFFF` small text on `#C85A32`; use `#B34B24`
- ❌ **Emojis as icons** — Use `lucide-react` SVG icons consistently
- ❌ **Missing `cursor: pointer`** — All clickable elements (`button`, interactive cards, map regions) must have `cursor-pointer`
- ❌ **Layout-shifting hovers** — Only scale media inside `overflow-hidden` frames; avoid scaling layout containers
- ❌ **Invisible focus states** — Preserve `:focus-visible` `2px solid var(--color-forest)` outline
- ❌ **Ignoring `prefers-reduced-motion`** — Keep `<MotionConfig reducedMotion="user">` and CSS `@media (prefers-reduced-motion: reduce)`

---

## Pre-Delivery Checklist

- [ ] Zero hardcoded hex colors in `src/components/*.tsx` (all migrated to theme tokens)
- [ ] All text & badge pairs pass WCAG AA 4.5:1 contrast (`#B34B24` / `#7A5C38` / `#234E3F`)
- [ ] Consistent `lucide-react` SVG icons; no raw emoji icons
- [ ] `cursor-pointer` on all interactive controls
- [ ] Smooth `150–300ms` transitions without layout shift
- [ ] Visible `:focus-visible` keyboard focus rings
- [ ] `prefers-reduced-motion` respected across CSS & Framer Motion
- [ ] Responsive verified at `375px`, `768px`, `1024px`, `1440px` with zero horizontal overflow
