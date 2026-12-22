# Hero Grid Sway verification

verified_sha: ee2c2447223f578926946cfb25f53e71b37df381
**Verdict**: PASS
**Proofs**: `proofs.md` at ee2c244
**Verifier**: self-verified (degraded - no sub-agent)

## Findings

None - probed in headless Chromium: bent lines at 1280px and 375px, push around the mouse, 60 fps, static grid when reduced motion turns on, no drawing off screen, no sideways scroll at 375px, "Ver projetos" clickable

## Notes

- Author and verifier are the same session.
- The 60 fps were measured on the development machine, not on a phone.
