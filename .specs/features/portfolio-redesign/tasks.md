# Portfolio Redesign Tasks

**Approved**: 2026-12-17 - user: "Aprovadas"
**Slice gate**: `npx vitest run --reporter=verbose`
**Run all**: `npx vitest run --reporter=verbose`
**Build**: `npm run build; npm run lint; npx vitest run`

## Slices

- [x] **S1** Tokens, button, section shell, hero and footer - VIS-03, HERO-04, HERO-05, FOOT-02, MOT-01, MOT-02, MOT-03
- [x] **S2** Header: links, active section, reading progress and mobile menu - NAV-02..08
- [x] **S3** About, experience, study and stack - ABOUT-03, EXP-04, EDU-02, STUDY-04, STACK-02
- [x] **S4** Projects with the featured swap - PROJ-05, PROJ-07..13
- [x] **S5** Video previews with mocks - MEDIA-01..07
- [x] **S6** Contact with the copy button; whole page held to the captures - CONTACT-04..07, VIS-01, VIS-02
- [x] **S7** README, LICENSE and GitHub guide - REPO-02, REPO-03, DOC-02
- [x] **S8** Blur fade on the study cards, asked after the delivery - STUDY-05

## Checks

**C1** - The page at 1280px matches the capture (VIS-01)
Proof: browser captures/redesign-1280.running.png
**C2** - The page at 375px matches the capture (VIS-02)
Proof: browser captures/redesign-375.running.png
**C3** - The open menu matches the capture (NAV-04)
Proof: browser captures/menu-375.running.png
**C4** - BriefMe featured matches the capture (PROJ-09)
Proof: browser captures/projects-briefme-1280.running.png
**C5** - Fórmula Mágica B3 featured matches the capture (PROJ-13)
Proof: browser captures/projects-formula-1280.running.png
**C6** - The copied state matches the capture (CONTACT-04)
Proof: browser captures/contact-success-1280.running.png
**C7** - The loading state matches the capture (CONTACT-05)
Proof: browser captures/contact-loading-1280.running.png
**C8** - The error state matches the capture (CONTACT-06)
Proof: browser captures/contact-error-1280.running.png

## Handoff

**Settled mid-build:** none
**Dispatched:** none - the session does not spawn sub-agents unless the user asks; verification and screens were done inline (self-verified)
**Walked:** 2026-12-17, `npm run build` + `vite preview` at http://localhost:4173/, Chromium at 1280px and 375px (no sign-in, static data).
Page: `/` at 1280px and 375px beside the captures, no sideways scroll at 320, 375, 600, 901 and 1280px, console clean; the e-mail address stays on one line at every width from 320 to 1280px. Projects: "Ver BriefMe em destaque" and "Ver Fórmula Mágica B3 em destaque" swap the card, focus its title and announce it; two quick clicks end on the last one; Enter works. The featured card has focus after the swap, so its mock video is playing (MEDIA-02): the frame in the two project pictures is a video frame. Previews: hover plays and leaving pauses on the same frame; `preload` goes from none to auto on screen; blocked video files show "Prévia indisponível"; on a touch screen "Reproduzir prévia" plays without featuring the card; with reduced motion hover neither plays nor lifts. Copy: the real clipboard received the address and the button returned after 2s; success, loading and error pictures use a `navigator.clipboard.writeText` that resolves, never settles and rejects. Menu: opens at 375px, Esc returns the focus, an item scrolls to its section. Tab shows the 2px ring 3px away on every control. `/projects` lands on `#projetos`.
