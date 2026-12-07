# Design System: 住商明華河堤 115-116 報稅試算機
**Project ID:** 13768232728163675637

## 1. Visual Theme & Atmosphere
Warm editorial wealth-advisory aesthetic tailored for a trusted Taiwan real estate agency ("住商機構｜高雄明華河堤加盟店" × "遠展不動產"). Balanced density, spacious margins, crisp hairline dividers, and frosted-paper layered cards that inspire financial clarity, approachability, and trust for homebuyers and families calculating their 115 vs 116 ROC comprehensive income tax.

## 2. Color Palette & Roles
* **Deep Forest Emerald (#0F3D2E):** Primary brand color used for key headings, primary CTA buttons, active toggles, and sticky header accents.
* **Botanical Emerald (#1E5631):** Secondary supportive green for positive highlights, badges, and subtle active ring states.
* **Champagne Gold (#C9A45C):** Accent highlight reserved for tax savings badges, new-policy callouts, and premium brand flourishes.
* **Burnished Gold (#A8833B):** Rich gold for high-contrast numeric savings emphasis and badge borders on light backgrounds.
* **Warm Alabaster (#FBF9F4):** Primary page canvas background, soft paper warmth replacing stark clinical white.
* **Warm Stone Canvas (#F7F5F0):** Secondary surface layer for alternating full-width sections.
* **Warm Linen (#EFECE4):** Muted surface fill for input tracks, table headers, and inactive toggle backgrounds.
* **Pure Paper (#FFFFFF):** Elevated card surface for calculator inputs, summary dashboard, and breakdown tables.
* **Hairline Sand (#E2DDD2):** Subtle 1px structural border separating cards, rows, and form groups.
* **Charcoal Ink (#2B2B2B):** Primary high-contrast body text and numeric readout ink.
* **Muted Stone (#666662):** Secondary captions, helper descriptions, and legal notes.
* **Muted Terracotta (#C86432):** Gentle alert color used for wealth-threshold exclusion notices (排富條款) and bracket boundary warnings.

## 3. Typography Rules
* **Display & UI Sans:** Outfit paired with Noto Sans TC for clean Traditional Chinese readability. Headings use semibold/bold weights (600–700) with balanced line-heights.
* **Tabular Numbers:** JetBrains Mono and `font-variant-numeric: tabular-nums` on all currency figures, percentages, and threshold readouts so numbers align cleanly without jitter during slider updates.

## 4. Component Stylings
* **Buttons:** Subtly rounded corners (8px–12px), solid Deep Forest Emerald primary fills with smooth 200ms hover transitions, and crisp hairline-bordered secondary action pills.
* **Cards/Containers:** Pure Paper surfaces with 16px rounded corners, Hairline Sand 1px strokes, and whisper-soft diffused shadows.
* **Inputs/Forms:** Warm Alabaster or Pure Paper inputs with Hairline Sand strokes, visible field labels above every control, and tactile stepper buttons (`+` / `-`) sized at least 44×44px for mobile touch comfort.

## 5. Layout Principles
* **Desktop Split & Mobile Sticky Summary:** Two-column calculator grid on desktop (inputs on left, sticky live dashboard on right) collapsing cleanly into a single vertical column on mobile with a compact fixed bottom tax-savings bar.
* **Whitespace & Hierarchy:** Generous 24px–32px section padding, clear visual separation between scenario presets, interactive calculator, basic-living-expense floor visualizer, tax bracket chart, FAQ accordion, and brand footer.
