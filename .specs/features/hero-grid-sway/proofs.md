# hero-grid-sway proofs

**HEAD**: ee2c244
**Tree**: clean
**Shell**: /usr/bin/bash -o pipefail
**Result**: 12 pass, 0 fail

| Check | Proof | Result |
| --- | --- | --- |
| GRID-01 | `run hero-grid` | pass |
| GRID-02 | `run hero-grid` | pass |
| GRID-03 | `run hero-grid` | pass |
| GRID-04 | `run hero-grid` | pass |
| GRID-05 | `run hero-grid` | pass |
| GRID-06 | `run hero-grid` | pass |
| GRID-07 | `run hero-grid` | pass |
| GRID-08 | `run hero-grid` | pass |
| GRID-09 | `run hero-grid` | pass |
| GRID-10 | `run hero-grid` | pass |
| GRID-11 | `run hero-grid` | pass |
| Build | `npm run lint && npm run build` | pass |

## Output

`Run hero-grid` - exit 0

```
 ✓ src/app.test.tsx > page structure and navigation > NAV-07 marks the link of the section on the reading line, and only that one 44ms
 ✓ src/app.test.tsx > page structure and navigation > NAV-08 the reading line scales from 0 to 1 with the scroll 44ms

 Test Files  10 passed (10)
      Tests  110 passed (110)
   Start at  10:25:26
   Duration  6.87s (environment 47%, tests 29%, import 15%, setup 7%, transform 1%)

Environment  jsdom was created 10 times · 16.87s total, 47% of tracked time
             create it once per worker with pool: 'vmThreads' (keeps per-file isolation) or isolate: false (shares it across files)
             learn more: https://vitest.dev/guide/improving-performance#test-environments

(!) Your Vite config uses features that are unsupported by `configLoader: 'native'`, which is planned to become the default in a future major version of Vite:
  - `__dirname` (vite.config.ts:11:25). Use `import.meta.dirname` instead
Set `VITE_CONFIG_NATIVE_IGNORE_WARNING=true` to suppress this warning.
```
