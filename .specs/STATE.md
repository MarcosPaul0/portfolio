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
- **Trade-off**: Complex choreography would need a new decision.
- **Scope**: every component
- **Date**: 2026-12-17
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

Feature `single-page-portfolio` done 2026-12-16 on branch `feat/single-page-portfolio`: 10 slices committed, check_proofs 38/38, Verifier PASS, validate_verification exit 0. Not pushed (no remote). The phone number is in local git history (commits before 860e15b) - rewrite before any push if the user agrees.
