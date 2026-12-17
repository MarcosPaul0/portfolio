# single-page-portfolio proofs

**HEAD**: 860e15b
**Tree**: clean
**Shell**: /usr/bin/bash -o pipefail
**Result**: 38 pass, 0 fail

| Check | Proof | Result |
| --- | --- | --- |
| C1 | `walk (pictures kept in captures/page-1280.running.png and captures/page-375.running.png)` | pass (Walked) |
| PAGE-01 | `run all` | pass |
| PAGE-02 | `run all` | pass |
| PAGE-03 | `run all` | pass |
| PAGE-04 | `run all` | pass |
| HERO-01 | `run all` | pass |
| HERO-02 | `run all` | pass |
| HERO-03 | `run all` | pass |
| DS-01 | `run all` | pass |
| DS-02 | `run all` | pass |
| LINK-01 | `run all` | pass |
| DS-03 | `run all` | pass |
| DS-04 | `run all` | pass |
| DS-05 | `run all` | pass |
| NAV-01 | `run all` | pass |
| EXP-01 | `run all` | pass |
| EXP-02 | `run all` | pass |
| EXP-03 | `run all` | pass |
| EDU-01 | `run all` | pass |
| PROJ-01 | `run all` | pass |
| PROJ-02 | `run all` | pass |
| PROJ-03 | `run all` | pass |
| PROJ-04 | `run all` | pass |
| STUDY-01 | `run all` | pass |
| STUDY-02 | `run all` | pass |
| STUDY-03 | `run all` | pass |
| ABOUT-01 | `run all` | pass |
| ABOUT-02 | `run all` | pass |
| STACK-01 | `run all` | pass |
| CONTACT-01 | `run all` | pass |
| CONTACT-02 | `run all` | pass |
| CONTACT-03 | `run all` | pass |
| FOOT-01 | `run all` | pass |
| DOC-01 | `run all` | pass |
| REPO-01 | `run all` | pass |
| Build | `npm run build` | pass |
| Build | `npm run lint` | pass |
| Build | `npx vitest run` | pass |

## Output

`Run all` - exit 0

```
 ✓ src/app.test.tsx > study and stack > STACK-01 the stack section groups technologies under each category name 17ms
 ✓ src/app.test.tsx > page structure and navigation > PAGE-01 renders the sections in order: inicio, sobre, experiencia, projetos, estudos, stack, contato 12ms
 ✓ src/app.test.tsx > page structure and navigation > PAGE-02 each header menu item points at the section with that id 15ms
 ✓ src/app.test.tsx > page structure and navigation > PAGE-02 arriving with a hash scrolls that section into view 16ms
 ✓ src/app.test.tsx > page structure and navigation > PAGE-03 the /projects redirect lands scrolled on the projetos section 12ms
 ✓ src/app.test.tsx > page structure and navigation > NAV-01 below 640px the items hide behind "Abrir menu"; opening shows them and using one closes it 52ms

 Test Files  7 passed (7)
      Tests  48 passed (48)
   Start at  22:17:45
   Duration  1.89s (environment 66%, setup 13%, tests 11%, import 8%, transform 2%, worker 1%)

(!) Your Vite config uses features that are unsupported by `configLoader: 'native'`, which is planned to become the default in a future major version of Vite:
  - `__dirname` (vite.config.ts:11:25). Use `import.meta.dirname` instead
Set `VITE_CONFIG_NATIVE_IGNORE_WARNING=true` to suppress this warning.
```
