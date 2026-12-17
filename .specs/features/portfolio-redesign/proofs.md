# portfolio-redesign proofs

**HEAD**: 5e71373
**Tree**: clean
**Shell**: /usr/bin/bash -o pipefail
**Result**: 44 pass, 10 fail

| Check | Proof | Result |
| --- | --- | --- |
| C1 | `browser captures/redesign-1280.running.png` | **not judged** (screens.md) |
| C2 | `browser captures/redesign-375.running.png` | **not judged** (screens.md) |
| C3 | `browser captures/menu-375.running.png` | **not judged** (screens.md) |
| C4 | `browser captures/projects-briefme-1280.running.png` | **not judged** (screens.md) |
| C5 | `browser captures/projects-formula-1280.running.png` | **not judged** (screens.md) |
| C6 | `browser captures/contact-success-1280.running.png` | **not judged** (screens.md) |
| C7 | `browser captures/contact-loading-1280.running.png` | **not judged** (screens.md) |
| C8 | `browser captures/contact-error-1280.running.png` | **not judged** (screens.md) |
| VIS-01 | `check C1` | **C1 not green** |
| VIS-02 | `check C2` | **C2 not green** |
| VIS-03 | `run all` | pass |
| HERO-04 | `run all` | pass |
| HERO-05 | `run all` | pass |
| ABOUT-03 | `run all` | pass |
| EXP-04 | `run all` | pass |
| EDU-02 | `run all` | pass |
| STUDY-04 | `run all` | pass |
| STACK-02 | `run all` | pass |
| FOOT-02 | `run all` | pass |
| PROJ-08 | `run all` | pass |
| PROJ-05 | `run all` | pass |
| PROJ-12 | `run all` | pass |
| PROJ-09 | `run all` | pass |
| PROJ-13 | `run all` | pass |
| PROJ-10 | `run all` | pass |
| PROJ-11 | `run all` | pass |
| PROJ-07 | `run all` | pass |
| CONTACT-04 | `run all` | pass |
| CONTACT-05 | `run all` | pass |
| CONTACT-06 | `run all` | pass |
| CONTACT-07 | `run all` | pass |
| NAV-02 | `run all` | pass |
| NAV-03 | `run all` | pass |
| NAV-04 | `run all` | pass |
| NAV-05 | `run all` | pass |
| NAV-06 | `run all` | pass |
| NAV-07 | `run all` | pass |
| NAV-08 | `run all` | pass |
| MEDIA-01 | `run all` | pass |
| MEDIA-02 | `run all` | pass |
| MEDIA-03 | `run all` | pass |
| MEDIA-04 | `run all` | pass |
| MEDIA-05 | `run all` | pass |
| MEDIA-06 | `run all` | pass |
| MEDIA-07 | `run all` | pass |
| MOT-01 | `run all` | pass |
| MOT-02 | `run all` | pass |
| MOT-03 | `run all` | pass |
| REPO-02 | `run all` | pass |
| REPO-03 | `run all` | pass |
| DOC-02 | `run all` | pass |
| Build | `npm run build` | pass |
| Build | `npm run lint` | pass |
| Build | `npx vitest run` | pass |

## Output

`Run all` - exit 0

```
 ✓ src/app.test.tsx > page structure and navigation > NAV-07 marks the link of the section on the reading line, and only that one 35ms
 ✓ src/app.test.tsx > page structure and navigation > NAV-08 the reading line scales from 0 to 1 with the scroll 31ms

 Test Files  9 passed (9)
      Tests  92 passed (92)
   Start at  10:19:34
   Duration  3.87s (environment 51%, tests 22%, import 14%, setup 9%, transform 3%)

Environment  jsdom was created 9 times · 9.05s total, 51% of tracked time
             create it once per worker with pool: 'vmThreads' (keeps per-file isolation) or isolate: false (shares it across files)
             learn more: https://vitest.dev/guide/improving-performance#test-environments

(!) Your Vite config uses features that are unsupported by `configLoader: 'native'`, which is planned to become the default in a future major version of Vite:
  - `__dirname` (vite.config.ts:11:25). Use `import.meta.dirname` instead
Set `VITE_CONFIG_NATIVE_IGNORE_WARNING=true` to suppress this warning.
```
