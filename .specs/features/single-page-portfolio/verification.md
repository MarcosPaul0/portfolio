# Single-page Portfolio verification

verified_sha: 339a2b8056422c9c2bfdf66d14aa72c723ded965
fix_pass_sha: 860e15bd4c5f49e4381ca4f66097bbbf53d58033
**Verdict**: PASS
**Proofs**: `proofs.md` at 339a2b8
**Verifier**: independent sub-agent (author != verifier)

## Findings

None - probes: production build to a temp dir grepped for the phone (`<telefone>` and formatted) and the old placeholders (no hit; "Portfólio" only in the meta description), every commit of every ref scanned for `Profile.pdf` (none), `src/assets/marcos-paulo.jpg` checked as a 460x460 JPEG imported by the hero.

## Notes

- N4/CONTACT-02 hold for the page and the build, but the phone number itself is committed in `.specs/features/single-page-portfolio/spec.md` (CONTACT-02) and `design.md` (N4 row). If the repo is public, the personal data N5 guards against is still in git history through the spec; consider quoting only a hash or the regex.
- EXP-01: the period is rendered with CSS `uppercase`, so it reads "JAN 2022 – ATUAL" on screen while the DOM text is "jan 2022 – atual" (the format the spec and EXP-03 quote). Cosmetic.
- LINK-01 relies on every link going through `ExternalLink`, which only treats `http(s)://` as another domain; protocol-relative (`//host`) hrefs would open in the same tab. None exist today.
- `src/components/ui/*` import `cn` from the npm package `cn` rather than `@/lib/utils` (pre-existing in button/card/input; the new badge.tsx follows it). Works, but differs from the shadcn convention in CLAUDE.md.
- Unknown routes (e.g. `/foo`) fall to React Router's default error page outside `AppLayout`; pre-existing and not covered by the spec.
