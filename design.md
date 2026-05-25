# Design — GBG Consulting GmbH

A locked design system for this app. Every page redesign reads this file before
emitting code. Do not regenerate per page — extend or amend this file when the
system needs to grow.

<!-- Hallmark · genre: modern-minimal · macrostructure-families: Stat-Led / Long Document / Workbench
     tone: authoritative · audience: mid-sized German employers (HR directors, managing directors)
     use-case: book consultation · designed-as-app -->

## Genre
modern-minimal

## Macrostructure family

Pages share a family's shape; they vary only in component archetypes.

- Marketing pages (Home, Leistungen, UeberUns, Kontakt, BavCheck, Branchen): **Stat-Led** — leads with authority numbers, then editorial prose sections. One or two marketing pages may use **Long Document** as a variant if content is document-heavy.
- Content pages (Blog, BlogArtikel, Urteilsradar): **Long Document**
- App pages (Admin suite): **Workbench**

## Theme

```css
--color-paper:      oklch(98% 0.004 264);   /* blue-tinted off-white */
--color-paper-2:    oklch(94% 0.006 264);   /* section separator */
--color-paper-3:    oklch(90% 0.010 264);   /* card hover / inset */
--color-ink:        oklch(18% 0.100 264);   /* near-black, navy undertone */
--color-ink-2:      oklch(45% 0.050 264);   /* body text, captions */
--color-ink-3:      oklch(62% 0.030 264);   /* placeholder, disabled */
--color-rule:       oklch(90% 0.008 264);   /* dividers */
--color-accent:     oklch(52% 0.220 2);     /* brand magenta — ≤ 5 % per viewport */
--color-accent-ink: oklch(98% 0.004 264);   /* text on accent background */
--color-focus:      oklch(55% 0.180 264);   /* focus ring */
--color-surface:    oklch(100% 0.000 264);  /* card / modal surface */
```

Paper band: light (98 % L). Accent hue: warm/magenta (~2°). Display style: roman-serif.

## Typography

- Display: "Playfair Display", Georgia, serif — weight 700, style normal (italic on pull-quotes only)
- Body: "DM Sans", ui-sans-serif, system-ui, sans-serif — weight 400 (medium 500 for labels)
- Mono: ui-monospace, "JetBrains Mono", monospace — weight 400 (for rates, legal ref numbers)
- Display tracking: −0.02em
- Type scale anchor: `--text-display = clamp(2.25rem, 4.5vw, 3.75rem)`

```css
--text-xs:       0.75rem;
--text-sm:       0.875rem;
--text-base:     1rem;
--text-md:       1.125rem;
--text-lg:       1.375rem;
--text-xl:       1.75rem;
--text-2xl:      2.25rem;
--text-3xl:      2.75rem;
--text-display-s: clamp(1.875rem, 3.5vw, 2.75rem);
--text-display:  clamp(2.25rem, 4.5vw, 3.75rem);
```

## Spacing

4-point named scale. Pages use named tokens (`var(--space-md)`), never raw values.

```css
--space-3xs: 0.25rem;
--space-2xs: 0.5rem;
--space-xs:  0.75rem;
--space-sm:  1rem;
--space-md:  1.5rem;
--space-lg:  2rem;
--space-xl:  3rem;
--space-2xl: 4.5rem;
--space-3xl: 7rem;
--space-4xl: 10rem;
```

## Motion

- `--ease-out:    cubic-bezier(0.16, 1, 0.3, 1)`
- `--ease-in:     cubic-bezier(0.4, 0, 1, 1)`
- `--ease-in-out: cubic-bezier(0.45, 0, 0.55, 1)`
- `--dur-short:   180ms`
- `--dur-mid:     280ms`
- `--dur-long:    420ms`
- Reveal pattern: **fade-only** — `opacity 0 → 1`, 280ms, ease-out. No vertical slide.
- Reduced-motion fallback: opacity-only, ≤ 150ms. All `transform` reveals collapse.

## Microinteractions stance

- Silent success — no celebratory toasts, no confetti
- Hover delay: 800ms for tooltips; 0ms for focus tooltips
- Button press: `scale(1.01)` + `box-shadow` lift — not `scale(1.03)` bounce
- Copy-to-clipboard: replace icon with check for 2s, then restore silently
- Optimistic update + Undo over confirmation dialogs where possible
- Never animate `:focus-visible` ring appearance — shows instantly

## CTA voice

- Primary CTA: filled background `var(--color-accent)`, `border-radius: 4px`, padding `12px 24px`, DM Sans 500, "Ersteinschätzung anfragen" pattern. Never `border-radius: 9999px` (pill).
- Secondary CTA: text + `→` arrow, no border, `var(--color-ink)` ink, hover underline
- Ghost CTA (for dark sections): `1px solid var(--color-rule)`, transparent background, `var(--color-ink)`

## Nav archetype

Slim fixed bar. Wordmark left. Text links center-right. Primary CTA far right (rectangle, not pill).
Transparent over hero sections; white/paper background once scrolled past 40px.
Dropdown: plain white card, no rounded-xl, `4px` radius, `1px solid var(--color-rule)`.
Mobile: full-screen overlay in `--color-ink` with display-serif nav links.

## Footer archetype

Statement footer (Ft5). **Not** a 4-column link dump.
Structure:
1. One strong statement line in display type — pulls from the brand voice
2. Two columns below: left = Hamburg + Köln contact; right = service + legal links
3. Bottom bar: copyright left, Impressum + Datenschutz right

Background: `var(--color-ink)` — dark, with `var(--color-paper)` text.

## Per-page allowances

- Marketing pages MAY use enrichment (Tier-A CSS art only — no Lottie, no third-party illustrations).
- App pages MUST NOT use enrichment — function carries the page.
- Content pages: typography only.

## What pages MUST share

- The wordmark / logotype (GBG)
- The accent colour (`--color-accent`) and its ≤ 5% placement rule
- Playfair Display + DM Sans font pairing
- CTA voice (4px radius, padding rhythm, filled/text pattern)
- No `border-radius: 9999px` on any interactive element

## What pages MAY differ on

- Section rhythm and component archetypes within the Stat-Led family
- Hero treatment — typography-only vs. CSS-art enrichment
- Background band — paper / paper-2 alternation between sections

## Slop blacklist — never emit on this project

- `rounded-full` on buttons or nav CTAs
- `animate-ping` / `animate-bounce` decorative dots
- Sliding orbs on rails as hero visual
- `text-center max-w-3xl mx-auto mb-16` for every section heading
- `shadow-lg shadow-accent/20` glow on buttons
- 3-column cards with coloured left borders as the "problem/solution" structure
- Section numbers like `01 · THE TOUR` in uppercase mono-caps

---

## Exports

### tokens.css

```css
/* Hallmark · genre: modern-minimal · tone: authoritative
 * macrostructure-family: Stat-Led (marketing) · Long Document (content) · Workbench (app)
 * theme axes: light paper · roman-serif · warm magenta
 * designed-as-app
 */
:root {
  /* Colour */
  --color-paper:      oklch(98% 0.004 264);
  --color-paper-2:    oklch(94% 0.006 264);
  --color-paper-3:    oklch(90% 0.010 264);
  --color-ink:        oklch(18% 0.100 264);
  --color-ink-2:      oklch(45% 0.050 264);
  --color-ink-3:      oklch(62% 0.030 264);
  --color-rule:       oklch(90% 0.008 264);
  --color-accent:     oklch(52% 0.220 2);
  --color-accent-ink: oklch(98% 0.004 264);
  --color-focus:      oklch(55% 0.180 264);
  --color-surface:    oklch(100% 0.000 264);

  /* Typography */
  --font-display: "Playfair Display", Georgia, serif;
  --font-body:    "DM Sans", ui-sans-serif, system-ui, sans-serif;
  --font-mono:    ui-monospace, "JetBrains Mono", monospace;

  /* Type scale */
  --text-xs:        0.75rem;
  --text-sm:        0.875rem;
  --text-base:      1rem;
  --text-md:        1.125rem;
  --text-lg:        1.375rem;
  --text-xl:        1.75rem;
  --text-2xl:       2.25rem;
  --text-3xl:       2.75rem;
  --text-display-s: clamp(1.875rem, 3.5vw, 2.75rem);
  --text-display:   clamp(2.25rem, 4.5vw, 3.75rem);

  /* Spacing */
  --space-3xs: 0.25rem;
  --space-2xs: 0.5rem;
  --space-xs:  0.75rem;
  --space-sm:  1rem;
  --space-md:  1.5rem;
  --space-lg:  2rem;
  --space-xl:  3rem;
  --space-2xl: 4.5rem;
  --space-3xl: 7rem;
  --space-4xl: 10rem;

  /* Motion */
  --ease-out:    cubic-bezier(0.16, 1, 0.3, 1);
  --ease-in:     cubic-bezier(0.4, 0, 1, 1);
  --ease-in-out: cubic-bezier(0.45, 0, 0.55, 1);
  --dur-short:   180ms;
  --dur-mid:     280ms;
  --dur-long:    420ms;

  /* Radii */
  --radius-sm:   4px;
  --radius-md:   8px;
  --radius-lg:   12px;
  --radius-card: 8px;
  --radius-pill: 4px;   /* CTAs — NOT 9999px */
  --radius-input: 4px;
}
```

### Tailwind v4 `@theme`

```css
@theme {
  --color-paper:    oklch(98% 0.004 264);
  --color-ink:      oklch(18% 0.100 264);
  --color-ink-2:    oklch(45% 0.050 264);
  --color-rule:     oklch(90% 0.008 264);
  --color-accent:   oklch(52% 0.220 2);
  --color-focus:    oklch(55% 0.180 264);
  --color-surface:  oklch(100% 0.000 264);
  --font-display:   "Playfair Display", Georgia, serif;
  --font-body:      "DM Sans", ui-sans-serif, system-ui, sans-serif;
  --spacing-sm:     1rem;
  --spacing-md:     1.5rem;
  --spacing-lg:     2rem;
  --spacing-xl:     3rem;
  --spacing-2xl:    4.5rem;
  --text-display:   clamp(2.25rem, 4.5vw, 3.75rem);
  --ease-out:       cubic-bezier(0.16, 1, 0.3, 1);
}
```

### DTCG `tokens.json`

```json
{
  "color": {
    "paper":  { "$value": "oklch(98% 0.004 264)", "$type": "color" },
    "ink":    { "$value": "oklch(18% 0.100 264)", "$type": "color" },
    "accent": { "$value": "oklch(52% 0.220 2)",   "$type": "color" }
  },
  "font": {
    "display": { "$value": "Playfair Display", "$type": "fontFamily" },
    "body":    { "$value": "DM Sans",           "$type": "fontFamily" }
  },
  "space": {
    "md": { "$value": "1.5rem", "$type": "dimension" },
    "lg": { "$value": "2rem",   "$type": "dimension" }
  }
}
```

### shadcn/ui CSS variables

```css
:root {
  --background:         98% 0.004 264;
  --foreground:         18% 0.100 264;
  --primary:            52% 0.220 2;
  --primary-foreground: 98% 0.004 264;
  --muted:              90% 0.008 264;
  --muted-foreground:   45% 0.050 264;
  --border:             90% 0.008 264;
  --input:              90% 0.008 264;
  --ring:               55% 0.180 264;
  --radius:             4px;
}
```
