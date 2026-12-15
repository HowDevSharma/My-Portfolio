# Night Studio Rebrand & Content Upgrade Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transform the portfolio into an original "Night Studio" dark editorial brand for Dev Sharma (Multimedia Designer & Studio Founder), removing all Marlo Finch template artifacts, dummy journal/playground pages, and disclaimers while keeping the robust Next.js layout, Lenis smooth scrolling, and interactive components.

**Architecture:** 
- **Content & Identity:** Update `src/content/site.ts` with sharpened business-outcome copy for Dev Sharma, and remove `/journal` and `/playground` from `nav`.
- **Cleanups:** Purge `projectDisclaimer` from `src/content/projects.ts` and `src/app/work/[slug]/page.tsx`, and delete unused journal/playground routes (`src/app/journal/`, `src/app/playground/`).
- **Dark Studio Theme:** Remap `@theme` in `src/app/globals.css` to a dark `#0A0A0A` canvas, `#EDEDED` ink, `#FF6B00` Solar Flare Orange accent, and Deep Teal `#0D5C5C` / `#14B8A6` secondary tones.
- **Typography:** Swap Google Fonts in `src/app/layout.tsx` to Syne (display), Plus Jakarta Sans (sans), JetBrains Mono (mono), and Caveat (hand) under existing CSS variable names.
- **Brand Mark:** Replace the finch mascot & template logo with a minimal geometric "DS" monogram mark in `src/components/layout/Nav.tsx`, `src/components/layout/Mascot.tsx`, and `src/app/icon.svg`.

**Tech Stack:** Next.js 16 App Router, React 19, Tailwind CSS v4, Motion, Lenis.

**Spec:** User prompt and founder-brand guidelines.

## Global Constraints
- Do not introduce raw hex values inside components; use `@theme` tokens or `src/lib/utils.ts` accent lookups.
- Maintain WCAG AA contrast across all dark mode cards, selection frames, and borders.
- Preserve Lenis smooth scrolling and existing motion physics.
- Run `npx tsc --noEmit` after edits to verify zero TypeScript errors.

## Review Focus
- **Contrast on dark backgrounds:** Ensuring text readability (`--color-ink` equivalents like `#EDEDED` and `--color-ink-2` `#A3A3A3`) across sticky notes, selection frames, and popover cards.
- **Dead links / Routes:** Ensuring no remaining links point to `/journal` or `/playground`.
- **Type safety:** Ensuring all custom font variables and accent types remain strictly typed.

---

### Task 1: Clean Up Routes, Navigation, and Disclaimers

**Files:**
- Modify: `src/content/site.ts` (Remove Journal & Playground from nav, update copy)
- Modify: `src/content/projects.ts` (Remove `projectDisclaimer`)
- Modify: `src/app/work/[slug]/page.tsx` (Remove disclaimer display)
- Delete: `src/app/journal/` and `src/app/playground/` (and associated components if unused)

- [ ] **Step 1: Remove `projectDisclaimer` from `src/content/projects.ts` and `src/app/work/[slug]/page.tsx`.**
- [ ] **Step 2: Update `src/content/site.ts` navigation (`nav`) to remove Journal and Playground.**
- [ ] **Step 3: Remove journal and playground directories.**
- [ ] **Step 4: Verify build with `npm run build` or `npx tsc --noEmit`.**

### Task 2: Implement "Night Studio" Dark Palette in `src/app/globals.css`

**Files:**
- Modify: `src/app/globals.css`

- [ ] **Step 1: Update `@theme` block with Night Studio dark tokens (`#0A0A0A` paper, `#171717` card, `#EDEDED` ink, `#FF6B00` tangerine/solar flare, `#14B8A6` teal/cyan accents, etc.).**
- [ ] **Step 2: Update `:root` color-scheme to dark.**
- [ ] **Step 3: Verify selection and focus states match the new dark palette.**

### Task 3: Upgrade Typography & Brand Mark ("DS" Monogram)

**Files:**
- Modify: `src/app/layout.tsx` (Swap Google fonts: Syne, Plus Jakarta Sans, JetBrains Mono, Caveat)
- Modify: `src/components/layout/Nav.tsx` (Replace template logo with DS monogram)
- Modify: `src/components/layout/Mascot.tsx` (Replace finch mascot with abstract geometric studio mark or streamlined minimal SVG)
- Modify: `src/app/icon.svg` (Update favicon to DS monogram)

- [ ] **Step 1: Update fonts in `layout.tsx`.**
- [ ] **Step 2: Update `Logo` and favicon.**
- [ ] **Step 3: Update `Mascot.tsx` to a clean studio mark.**

### Task 4: Sharpen Positioning & Copy in `src/content/site.ts`

**Files:**
- Modify: `src/content/site.ts`

- [ ] **Step 1: Rewrite Hero headline, about bio, and services to emphasize business outcomes, growth, speed, and visual clarity for founders and lean teams.**
- [ ] **Step 2: Run `npx tsc --noEmit` and test the application.**
