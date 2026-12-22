# Single-page Portfolio Tasks

**Approved**: 2026-12-16 - user: "aprovadas"
**Slice gate**: `npx vitest run --reporter=verbose`
**Run all**: `npx vitest run --reporter=verbose`
**Build**: `npm run build; npm run lint; npx vitest run`

Before S1, outside any slice (design.md Risks, N5): append `Profile.pdf` to `.gitignore`, `git init -b main`, confirm `!! Profile.pdf` in `git status --ignored --porcelain`, baseline commit of the existing project, branch `feat/single-page-portfolio`, then one `chore` commit adding the test runner (Vitest 5, jsdom, Testing Library, `vite.config.ts` `test` block, `src/test/setup.ts`, `node` types) so the `**Build**:` line runs green before S1.

## Slices

- [x] **S1** Hero on the dark theme, from the profile service, with the test runner in place - HERO-01, HERO-03, DS-01, PAGE-04
  Where: `index.html`; `src/types/profile.ts`; `src/services/profile.ts`; `src/assets/marcos-paulo.jpg`; `src/pages/home/components/hero-section.tsx`; delete `skills-list.tsx`; `src/app.test.tsx`; `src/repo.test.ts`
- [x] **S2** Design tokens and the guards that keep them - DS-02..05
  Where: `src/index.css` (dark-only `:root`, `--brand`, `--header-height`, `scroll-padding-top`); `src/design-system.test.ts`
- [x] **S3** External links, hero social links and footer - LINK-01, HERO-02, FOOT-01
  Where: `src/components/external-link.tsx`, `src/components/layout/footer.tsx`
- [x] **S4** Contact section - CONTACT-01..03
  Where: `src/components/section.tsx`, `src/pages/home/components/contact-section.tsx`
- [x] **S5** About and languages - ABOUT-01, ABOUT-02
- [x] **S6** Experience timeline and education - EXP-01..03, EDU-01
  (EDU-01 moved here from S5: its criterion places education inside the `experiencia` section, which S6 creates)
  Where: `src/lib/format-period.ts`, `src/pages/home/components/experience-section.tsx`
- [x] **S7** Projects with UniDash featured; `/projects` page removed and redirected - PROJ-01..04, PAGE-03
  (PAGE-03 moved here from S9: deleting the page needs the redirect in the same commit)
  Where: `npx shadcn@latest add badge`; `src/services/projects.ts`, `src/types/project.ts`; move `project-card.tsx` to the home page; delete `src/pages/projects/`
- [x] **S8** Study and stack sections - STUDY-01..03, STACK-01
- [x] **S9** Page order, anchor navigation, mobile menu and scroll to the hash - PAGE-01, PAGE-02, NAV-01
  Where: `src/components/layout/header.tsx`, `src/pages/home/hooks/use-scroll-to-hash.ts`, `src/routes.tsx`
- [x] **S10** LinkedIn copy and the repository guard - DOC-01, REPO-01
  Where: `docs/linkedin.md`, `src/repo.test.ts`

## Checks

**C1** - The page reads well on dark at 375px and 1280px wide: no horizontal scroll, the hero photo and name in the first screen, and the emerald accent on eyebrows, links and the featured badge (DS-02)
Proof: walk (pictures kept in captures/page-1280.running.png and captures/page-375.running.png)

## Handoff

**Settled mid-build:** none
**Dispatched:** Verifier at HEAD 339a2b8 (no capture binds, so no screens sub-agent) - returned PASS
**Walked:** 2026-12-16, `npm run build` + `vite preview` at http://localhost:4173/, chrome-headless-shell screenshots at 1280px and 375px wide (no sign-in, static data). P1 hero: name, headline, location, GitHub photo with emerald ring and LinkedIn/GitHub buttons in the first screen at both widths. P1 experience/projects: HVEX timeline with 4 achievements and UNIFEI degree; UniDash full-width card with "Destaque" badge, then BriefMe, Fórmula Mágica B3, Autoria Store with "Código" links. P2: study topics grid, stack grouped by category, contact cards (LinkedIn, GitHub, e-mail), footer "© 2026 Marcos Paulo". At 375px the header shows the menu toggle instead of the items and nothing overflows sideways; at 1280px the six anchor items show. C1 holds.
