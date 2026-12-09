# Changelog

## 2026-12-09

- **Web app (first testable version)** in `web/`: Next.js 16.5, landing page, `/build` journey (practice key, 3 quests, chain results, Quest Guide), `/api/drip`, `/api/guide` (Groq → Gemini → offline hints).
- **Deployed to Vercel:** https://questline-chi-one.vercel.app. A full journey passes there in a headless browser.
- Fixed: packages must list files in name order (`has unsorted files`).
- Guide prompt tightened after it suggested code that wouldn't compile (fmt, string-keyed map).

- Founder funded the testnet keys and added free Groq and Gemini keys (decision D9 replaces the paid Claude guide).
- Added `scripts/check-setup.mjs`, `scripts/deploy.mjs`, `scripts/e2e-onyx.mjs`.
- **Deployed** voterb, pollref and questline to Onyx (cost 2.5 GNOT).
- **Verified on Onyx:** a full learner journey passes; realms become callable ~33–36 s after deploy; a journey costs a learner 1.77 GNOT; returned errors come back as tx data, not tx failures.
- Drip amount set to 3 GNOT.

## 2026-12-04

- Founder approved the plan; decisions D2–D7 accepted.
- Installed the toolchain durably in `C:\Users\Capzz\tools` (Go 1.25.9, gno and gnokey v1.8.0).
- Implemented realms `pollref`, `voterb`, `questline` and the starter `poll` app (with the deliberate double-vote bug).
- Added 5 filetests (journey, unfixed app, wrong fix, panicking fix, guard rails): **5/5 pass**.
- Design change: Quest 2 ownership comes from the realm's path, not `OriginCaller`.
- Verifier order fixed: the missing-option check runs before the verifier votes.
- Added `scripts/test-realms.sh`, `realms/make-fixture.mjs`, `.env.example`; added `QUESTLINE_DEPLOYER_MNEMONIC` to the deployment doc.

## 2026-12-03

- Created the repository and the git repo (nothing committed yet).
- Saved the founder's brief as `docs/master-build-prompt.md`.
- Archived the research and the verified grading spike in `research/`.
- Added the Phase 0–1 documents:
    - `CLAUDE.md`
    - product spec
    - architecture
    - Gno integration
    - design direction
    - decisions D1–D8
    - roadmap
    - testing
    - deployment
    - handoff
- Research checks:
    - Re-verified the hackathon page. It now reports 179 builds and 420 hackers.
    - The retention-metric wording changed (see `gno-integration.md`).
    - Ran a read-only gno-js-client 4.0.0 probe against Onyx, which passed.
    - Extracted design tokens from the Lume Stitches preview.
