# Single-page Portfolio Design

**Spec**: `.specs/features/single-page-portfolio/spec.md`
**Status**: Approved
**Reviewed**: review.md

---

## Architecture Overview

Static SPA. All content is typed data returned by synchronous functions in `src/services/`. The ordering rules (experiences newest first, UniDash first among projects) and the period formatting run there, in plain functions the unit tests reach. Sections are presentational components in `src/pages/home/components/`. They compose a small set of shared design-system components in `src/components/`, and those consume only theme tokens from `src/index.css`.

```mermaid
graph TD
    R[routes.tsx] --> L[AppLayout]
    R -->|/projects| N["Navigate to /#projetos"]
    L --> H[Header: anchor nav + mobile menu]
    L --> HP[HomePage]
    L --> F[Footer]
    HP --> S1[HeroSection] & S2[AboutSection] & S3[ExperienceSection] & S4[ProjectsSection] & S5[StudySection] & S6[StackSection] & S7[ContactSection]
    S1 & S2 & S3 & S4 & S5 & S6 & S7 --> DS[Section / ExternalLink / Badge]
    S1 & S2 & S3 & S4 & S5 & S6 & S7 & H & F --> SV[services/profile.ts, services/projects.ts]
    DS --> T[tokens in src/index.css: --brand → --primary, --ring]
```

**Routing and hash scroll.** React Router does not scroll to a hash. `HomePage` calls `useScrollToHash()`. When `location.hash` changes, the hook runs `document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView({ behavior: 'smooth' })`. A sticky header would cover the target, so `html` gets `scroll-padding-top: var(--header-height)` in `src/index.css`, and `--header-height: 4rem` is the token the header's `h-(--header-height)` also uses. Nav items are plain `<a href="#id">` elements, so the browser handles the jump natively (PAGE-02). The hook covers arrival from the `/projects` redirect (PAGE-03).

---

## Code Reuse Analysis

### Existing Components to Leverage

| Component | Location | How to Use |
| --- | --- | --- |
| `Button` (shadcn) | `src/components/ui/button.tsx` | Mobile menu toggle (`variant="ghost" size="icon"`) |
| `Card` (shadcn) | `src/components/ui/card.tsx` | Project cards and experience entries |
| `cn()` | `src/lib/utils.ts` | Class merging in every new component |
| `ProjectCard` | `src/pages/projects/components/project-card.tsx` | Moves to `src/pages/home/components/project-card.tsx`; gains the "Destaque" label and links |
| `Project` type | `src/types/project.ts` | Extended with `featured?: boolean` |
| `getProjects` | `src/services/projects.ts` | Becomes synchronous and returns the ordered real list |
| `AppLayout`, `Header`, `Footer` | `src/components/layout/` | Rewritten in place |

Badge is added with `npx shadcn@latest add badge` and used for tags and the "Destaque" label.

### Removed

`src/pages/projects/` (`index.tsx`, `hooks/use-projects.ts`, `components/project-card.tsx` after the move) and `src/pages/home/components/skills-list.tsx`. After the move, the async `useProjects` hook has no consumer.

---

## Components

### Design-system layer (`src/components/`)

- **`Section`** (`src/components/section.tsx`). Renders `<section id={id} aria-labelledby={`${id}-title`}>` with the shared vertical rhythm, an optional eyebrow in `text-primary`, and an `h2` using the heading scale. Props: `{ id: string; title: string; eyebrow?: string; children: ReactNode; className?: string }`. Every page section except the hero uses it. The hero renders its own `<section id="inicio">` because it carries the `h1`.
- **`ExternalLink`** (`src/components/external-link.tsx`). Wraps `<a>`. When `href` starts with `http://` or `https://`, it always sets `target="_blank"` and `rel="noopener noreferrer"` (LINK-01). Callers cannot override either. Props: `ComponentProps<'a'> & { href: string }`. `mailto:` and `#` hrefs render without `target`. All social, project and contact links go through it.

### Layout (`src/components/layout/`)

- **`Header`**: sticky, `bg-background/80 backdrop-blur`. Shows the name as a link to `#inicio` and the nav items from `navItems` in `src/services/profile.ts` (`{ href: '#sobre', label: 'Sobre' }`, and so on). Width handling is pure CSS: the desktop `<nav>` has `hidden sm:flex`, and the toggle `Button` has `sm:hidden`, with `aria-label` "Abrir menu" / "Fechar menu", `aria-expanded` and `aria-controls="menu-mobile"`. Using it toggles `open` state, which renders `<nav id="menu-mobile">` with the items. Using an item sets `open=false` (NAV-01). jsdom applies no media queries, so the NAV-01 test asserts the toggle behavior (opens, item closes it) and the `hidden sm:flex` / `sm:hidden` classes that tie it to 640px.
- **`Footer`**: `© {new Date().getFullYear()} {profile.name}` (FOOT-01).
- **`AppLayout`**: unchanged structure; `main` max width stays `max-w-5xl`.

### Page (`src/pages/home/`)

`index.tsx` renders the seven sections in the PAGE-01 order. `hooks/use-scroll-to-hash.ts` holds the hook described above. The components each read from the services and render, with no local rules:

| Component | Reads | Notes |
| --- | --- | --- |
| `hero-section.tsx` | `getProfile()` | `h1` name, headline, photo `src/assets/marcos-paulo.jpg` (imported), LinkedIn and GitHub as `ExternalLink` with lucide icons and visible labels |
| `about-section.tsx` | `getProfile().about`, `.languages` | |
| `experience-section.tsx` | `getExperiences()`, `getEducation()` | Timeline list; period text from `formatPeriod` |
| `projects-section.tsx` + `project-card.tsx` | `getProjects()` | Empty list shows "Projetos em breve." (PROJ-03); featured card spans the full width |
| `study-section.tsx` | `getStudyTopics()` | id `estudos` |
| `stack-section.tsx` | `getStackGroups()` | |
| `contact-section.tsx` | `getContactLinks()` | |

The sections take optional props that default to the service data (`projects = getProjects()`). This lets a test render the empty state (PROJ-03) without mocking modules.

### Services and rules

- **`src/services/profile.ts`**: `getProfile(): Profile`, `getExperiences(): Experience[]` (sorted by `start` desc, a pure sort over the data), `getEducation(): Education[]`, `getStudyTopics(): StudyTopic[]`, `getStackGroups(): StackGroup[]`, `getContactLinks(): ContactLink[]`, and `navItems`.
- **`src/services/projects.ts`**: `getProjects(): Project[]` returns featured projects first, then the rest in data order. The sort is stable.
- **`src/lib/format-period.ts`**: `formatPeriod(start: string, end?: string): string`. Takes `YYYY-MM` and returns `"jan 2022 – atual"`. Months are written as lowercase pt-BR three-letter abbreviations, without the dot (`jan fev mar abr mai jun jul ago set out nov dez`).

---

## Data Models

`src/types/profile.ts` (shared between services and sections):

```typescript
export type Profile = {
  name: string            // "Marcos Paulo"
  headline: string        // HERO-01 text, verbatim
  location: string        // "Itajubá, MG"
  photoAlt: string        // "Foto de Marcos Paulo"
  about: string[]         // 1–3 paragraphs (ABOUT-01)
  languages: { name: string; level: string }[]
}
export type Experience = { company: string; role: string; start: string; end?: string; achievements: string[] } // 1–4 achievements
export type Education = { course: string; institution: string; startYear: number; endYear: number }
export type StudyTopic = { name: string; description: string }
export type StackGroup = { category: string; items: string[] }
export type ContactLink = { kind: 'linkedin' | 'github' | 'email'; label: string; href: string }
```

`src/types/project.ts`: add `featured?: boolean`. `repositoryUrl` and `liveUrl` stay as they are.

The about and achievement text is rewritten only from facts in `Profile.pdf` and the GitHub API reading recorded in spec.md Sources. Contact data comes from Q15 and Q7. The phone number is never in the data.

---

## Design tokens (DS-01..05)

- `index.html`: `<html lang="pt-BR" class="dark">` (DS-01). The light `:root` block is removed. `:root` holds only the dark values, and `.dark` is no longer needed as a separate block. `@custom-variant dark` stays so shadcn `dark:` utilities keep resolving.
- `--brand: oklch(0.77 0.15 163)` (emerald). `--primary: var(--brand)`, `--ring: var(--brand)`, `--primary-foreground: oklch(0.16 0.02 163)`. The `--chart-*` and sidebar tokens that reference the old blue are dropped, because nothing uses them (DS-03).
- Neutral surfaces use near-black with a slight brand tint: `--background: oklch(0.145 0.005 163)`, `--card: oklch(0.185 0.006 163)`, `--muted-foreground: oklch(0.72 0.01 163)` (DS-02).
- Typography: `--font-sans` stays Geist. `--font-heading` stays tied to it, so a heading-font change is one line. Spacing uses the Tailwind scale only (DS-05).

**Guards as tests** (`src/design-system.test.ts`):
- DS-02 parses `src/index.css`, converts the `oklch()` values of the named tokens to sRGB, and asserts a WCAG contrast of at least 4.5.
- DS-03 asserts that `--brand` is declared exactly once, that `--primary` and `--ring` are `var(--brand)`, and that no other token repeats the brand literal.
- DS-04 and DS-05 glob `src/**/*.{ts,tsx}`, excluding tests and `src/components/ui/**` (shadcn output, folder rule 2, which consumes the same tokens). They fail on Tailwind palette color classes, hex, `rgb(`, `hsl(` and `oklch(` literals, any class token containing `[` (arbitrary values, properties and variants alike), and `style=` props. The one exception is the token reference syntax `h-(--header-height)` (parentheses, not brackets), which reads a token.
- DS-01 is a static check in `src/repo.test.ts`: `index.html` has `<html lang="pt-BR" class="dark">`.

---

## Error Handling

The only "failure" is empty data (PROJ-03) and an experience with no end date (EXP-02). Both are criteria. No network calls.

---

## Must never

| # | Mechanism |
| --- | --- |
| N1 | `skills-list.tsx` and the template hero text are deleted. The PAGE-04 test renders the full app at `/` and asserts both strings are absent. |
| N2 | Every external anchor is `ExternalLink`, which forces `target`/`rel`. The LINK-01 test renders the full app and asserts every `a[href^="http"]` has both attributes, so a raw `<a>` added later also fails it. |
| N3 | Dark-only tokens with no light `:root` block, plus the `class="dark"` on `<html>`. The DS-02 contrast test runs on the parsed tokens. |
| N4 | The phone number is never written into `src/`. The CONTACT-02 test renders the full app and asserts that the text and every `href` contain neither `35997713375` nor that digit sequence with formatting (`/3\D*5\D*9\D*9\D*7\D*7\D*1\D*3\D*3\D*7\D*5/`). |
| N5 | `Profile.pdf` is in `.gitignore` before the first `git add`. The REPO-01 test reads `.gitignore` and runs `git log --all --format=%H -- Profile.pdf`, expecting empty output. |

---

## Risks & Concerns

| Concern | Location (file:line) | Impact | Mitigation |
| --- | --- | --- | --- |
| No test runner, no git | `package.json:6-11`; repo root | The slice gates and commits cannot run | S1 adds Vitest 5 (peer `vite ^8` matches `vite ^8.4.3`), jsdom and Testing Library, plus `git init` with a baseline commit before S1 |
| `tsc -b` type-checks test files under `src` | `tsconfig.app.json:28` (`include: ["src"]`) | Tests using `node:fs`/`child_process` and jest-dom matchers break the build | Tests import from `vitest` explicitly; add `"node"` to `tsconfig.app.json` `types`; `src/test/setup.ts` imports `@testing-library/jest-dom/vitest`, and tsc sees it because it is under `src` |
| `Profile.pdf` holds phone and email in the working tree | `Profile.pdf` | Leaks if committed | Order before any commit: append `Profile.pdf` to `.gitignore`, `git init -b main`, check that `git status --ignored --porcelain` lists `!! Profile.pdf`, then `git add -A` and the baseline commit, then branch `feat/single-page-portfolio` (N5) |
| Async `getProjects` and `useProjects` loading state | `src/services/projects.ts:14`, `src/pages/projects/hooks/use-projects.ts` | Dead after the move | Deleted with the projects page |

---

## Tech Decisions

| Decision | Choice | Rationale |
| --- | --- | --- |
| Content source | Typed static data in `src/services/`, sync functions | No backend; folder rule 5 keeps data in services; sync removes loading states nobody needs |
| Test runner | Vitest 5 + jsdom + @testing-library/react + user-event + jest-dom | Native to Vite; Q8 approved |
| Test location | Colocated `*.test.ts(x)` next to the file; repo-wide guards in `src/design-system.test.ts` and `src/app.test.tsx` | Folder rules say nothing about tests; colocation keeps page-scoped tests in the page |
| Photo | GitHub avatar downloaded once to `src/assets/marcos-paulo.jpg` (`?s=460`) | Q11; imported so Vite fingerprints it |
| Theme switch | None; class `dark` hard-coded | Out of scope; DS-01 |
| Vitest config | `vite.config.ts` imports `defineConfig` from `vitest/config` and adds `test: { environment: 'jsdom', setupFiles: ['./src/test/setup.ts'] }`; `src/test/setup.ts` imports `@testing-library/jest-dom/vitest`, stubs `Element.prototype.scrollIntoView` (jsdom lacks it) and runs `cleanup` after each test | One config; `tsconfig.node.json` type-checks it with vitest's types |
| LinkedIn copy | `docs/linkedin.md` with a `## Título` and a `## Sobre` section, from the facts in spec Sources only. `src/repo.test.ts` asserts both headings, a non-empty body under each, "AI Engineer" in the title, and no phone digits (DOC-01) | Q17 |
