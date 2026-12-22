# Project State

## Decisions

### AD-001
- **Decision**: The site is dark-only; every color, font and radius comes from tokens in `src/index.css`, and the accent derives from a single `--brand` token. Components never use palette classes, color literals, arbitrary values or `style`.
- **Reason**: The user wants a dark design system where "fácil de mudar os estilos e cores para todos os componentes" (single-page-portfolio Q4, Q14). Tests enforce it (DS-03..05).
- **Status**: active

### AD-002
- **Decision**: Portfolio content is typed static data returned by synchronous functions in `src/services/`; ordering and formatting rules live there, not in components.
- **Reason**: There is no backend. Folder rule 5 puts data in services, and the rules stay reachable by unit tests.
- **Status**: active

### AD-003
- **Decision**: Motion uses only the four duration and three easing tokens in `src/index.css`, through CSS and the View Transitions API. Every animation answers an action or shows a state; no animation library, no scroll reveal.
- **Reason**: The user's motion system (`portfolio-redesign/source/Microinteracoes.dc.html`) binds all components.
- **Exception**: the study cards fade in on scroll (`blur-fade`), asked by the user on 2026-12-17 (portfolio-redesign Q6). It is CSS plus `useInView`, with no animation library.
- **Exception**: the hero grid sways all the time and moves away from the mouse (`HeroGrid`), asked by the user on 2026-12-22 (hero-grid-sway Q2, Q5: "com reação ao mouse", "segue a recomendação"). It is a canvas, with no animation library, and stops with reduced motion or off screen.
- **Trade-off**: Complex choreography would need a new decision.
- **Scope**: every component
- **Date**: 2026-12-17
- **Status**: active

### AD-004 (active)
- **Decision**: The about section has no language card. It shows the statement at full width and the other two texts side by side, titled "O que eu trago" and "Para onde vou".
- **Reason**: The user asked on 2026-12-22: "agora remova o card de idiomas e melhore essa sessão". The layout and the titles were delegated.
- **Scope**: `sobre` section; departs from the redesign captures
- **Date**: 2026-12-22
- **Status**: active

## Testing

> From `package.json` and `vite.config.ts`. Vitest was chosen and approved by the user in single-page-portfolio Q8 (2026-12-16). There was no test runner before.

| Code layer | Test type | Depth | Location | Command |
| --- | --- | --- | --- | --- |
| Services / lib (data, ordering, formatting) | unit | 1:1 to criteria; every edge case | colocated `*.test.ts` | `npx vitest run <file>` |
| Components / pages / routes | component (jsdom + Testing Library) | each criterion on what the user sees; full-app render for page-wide invariants | colocated `*.test.tsx`; `src/app.test.tsx` | `npx vitest run <file>` |
| Design tokens / repo invariants | static checks over files | each DS/REPO criterion | `src/design-system.test.ts`, `src/repo.test.ts` | `npx vitest run <file>` |
| Config, types | none | build gate only (`npm run build`, `npm run lint`) | - | - |

## Handoff

- **Feature**: `.specs/features/portfolio-redesign`
- **Phase / Slice**: Execute, after S8 - verification
- **Completed**: S1 to S8; every requirement test and the build pass
- **In-progress**: none
- **Next step**: ask the user to accept the `differs` rows of `screens.md`, quote the answer in the Finding cells, then rerun `check_proofs.py` and `validate_verification.py`
- **Blockers**: that answer; an independent Verifier runs only if the user asks for a sub-agent
- **Uncommitted files**: none
- **Branch**: `feat/single-page-portfolio`, not pushed (no remote). The phone number is in local git history (commits before 860e15b) - rewrite before any push if the user agrees.
- **Also done**: `.specs/features/hero-grid-sway` (2026-12-22), built and self-verified; nothing pending
