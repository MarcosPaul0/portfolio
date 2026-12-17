# Portfolio Redesign Design

**Spec**: `spec.md`. Visual values come from `source/*.dc.html`; this file says only where each thing lives.

## Architecture

Static React page (AD-002). Content and ordering rules stay in `src/services/`. All values stay in `src/index.css` as `@theme` tokens and `@utility` classes (AD-001), so components keep zero arbitrary values and no `style` prop. No animation library: CSS transitions, keyframes and the View Transitions API.

| Piece | Location | Notes |
| --- | --- | --- |
| Tokens, keyframes, reduced-motion block | `src/index.css` | breakpoints `wide` (901px) and `snug` (561px) mirror the design's 900/560 cuts; Geist Mono from `@fontsource-variable/geist-mono` |
| Button | `src/components/ui/button.tsx` | variants and sizes (44/40/36px) re-valued to the design; a pseudo-element extends the 36/40px ones to 44px (MOT-03); `aria-disabled` look |
| Section shell | `src/components/section.tsx` | numbered eyebrow, 44/34px title, 112px rhythm |
| Header | `src/components/layout/header.tsx` | `useActiveSection`, `useReadingProgress` in `src/components/layout/`-level hooks (`src/hooks/`) |
| Projects | `src/pages/home/components/projects-section.tsx`, `featured-project.tsx`, `project-tile.tsx` | selected id in state; order rule `featureProject(projects, id)` in `src/services/projects.ts` |
| Media | `project-media.tsx`, `project-illustration.tsx`, hook `use-project-preview.ts` | illustration is the poster; the video is layered over it once it plays |
| Mock videos | `src/assets/previews/<id>.webm` | recorded from the animated illustrations; `Project.previewVideo` points to them |
| Copy e-mail | `copy-email.tsx`, hook `use-copy-to-clipboard.ts` | state machine `idle / loading / success / error`, timers cleared on change and unmount |

## Data model

`Project` loses `description` and gains `problem`, `solution`, `result`, `slug`, `illustration` and optional `previewVideo`. `Experience.achievements` becomes `{ label, text }[]`.

## Must never

| # | Mechanism |
| --- | --- |
| N1 | The three `result` texts are fixed strings in `src/services/projects.ts`, written from the README; a test pins them and forbids digits in them |
| N2 | A full-page test rejects `[`, `]` and "Seu retrato" in the rendered text |
| N3 | `docs/github.md` is tested against `phonePattern` |
| N4 | `use-project-preview` reads `prefers-reduced-motion` and `hover: none`; in both the hover and focus handlers are inert and only the button plays |

## Risks & Concerns

| Concern | Location | Impact | Mitigation |
| --- | --- | --- | --- |
| jsdom has no media playback, IntersectionObserver, matchMedia or view transitions | `src/test/setup.ts` | tests crash | stubs in setup; components feature-detect; the walk covers the real browser |
| A failing view transition could leave the state unapplied | `projects-section.tsx` | card does not switch | `flushSync` inside the callback; without the API the state is set directly |
| The photo is 460x460 and the frame is 380px wide | `src/assets/marcos-paulo.jpg` | soft on high-density screens | `object-cover` now; a larger portrait swaps in by file |

## Tech Decisions

| Decision | Choice | Rationale |
| --- | --- | --- |
| Mock | real `.webm` files, not a CSS animation | exercises the same path the real videos will use |
| Motion rules | project-level, AD-003 in `.specs/STATE.md` | future components follow the same tokens |
