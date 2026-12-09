# Testing

Status: **Realm filetests implemented and passing (4 Dec 2026). No TypeScript, Onyx or UI tests yet.** Never record a result that wasn't observed.

## How to run

`bash scripts/test-realms.sh` (Git Bash). It regenerates the test fixtures, copies `realms/r/*` into the gno source tree's `examples/` folder (needed on Windows; see the script) and runs `gno test`. Add `-update-golden-tests` to rewrite expected outputs, then **review `git diff realms/` line by line** before keeping them.

## Realm filetests (`realms/r/qlns/questline/z*_filetest.gno`)

| Test | What it proves |
| --- | --- |
| z1 journey | Full happy path: Quest 1 refused before voting, vote, double vote refused, Quest 1 done, Register, all 6 verifier checks pass, Progress JSON, both Render pages |
| z2 buggy | The unfixed starter fails Quest 3 at `the same address voted twice`, and the failure is recorded |
| z3 once | A wrong fix (one vote per poll from anyone) fails at `a different address could not vote` |
| z4 panic | A fix that panics aborts the whole transaction with the panic message (cannot be caught across realms) |
| z5 guards | Register before Quest 1, Prove before Register, calling Register/VerifyPoll/voterb directly, invalid and malicious Render paths, switching to a new app resets verification |

Test fixtures `pollfixed`, `pollonce`, `pollpanic` are generated from the starter by `realms/make-fixture.mjs` so they can't drift from it.

## Layers

| Layer | Tool | Covers |
| --- | --- | --- |
| Realm unit/filetests | `gno test` (gno v1.8.0) | `pollref`, `questline` (Q1 check, Register gate, verifier pass/fail cases incl. double vote, wrong namespace, panicking code), `voterb`, starter template (both the buggy and fixed versions) |
| TypeScript unit | Vitest | tx result decoding, quest-file schema validation, guide prompt assembly, drip eligibility logic |
| Onyx integration | Node script (`scripts/e2e-onyx.mjs`) | key → drip → deploy → Register → Prove, against the live testnet; records tx hashes |
| End-to-end UI | Playwright (if disk allows) against local `gnodev` | full journey in a browser; desktop + mobile viewports |
| Manual | checklist below | visual polish, copy, responsive layouts, guide behaviour |

## Manual checklist (to be expanded)

- [ ] New visitor understands the product within 10 s on the landing page
- [ ] Practice key creation explains itself; drip succeeds; export works
- [ ] Q1 vote appears on the live poll page; quest completes only after chain confirms
- [ ] Q2 deploy with a compile error shows the chain's error and a guide explanation
- [ ] Q3 with the buggy code fails at "double vote" with a clear message; with the fix it passes
- [ ] Guide never claims success; offline hints appear without an API key
- [ ] 390px, 810px, 1200px, 1440px layouts; keyboard navigation; reduced motion

## Safe test setup

- Testnet keys only, created specifically for testing. Never reuse personal or mainnet keys.
- Local development runs against `gnodev` (local chain, pre-funded keys) wherever possible to avoid testnet spam.

## Results log

| Date | Suite | Result | Notes |
| --- | --- | --- | --- |
| 1 Dec 2026 | research grading spike (13 filetests, gno v1.8.0) | 13/13 pass | `research/gno-grading-spike/run_verify.log` |
| 9 Dec 2026 | Browser journey (`web/scripts/browser-journey.mjs`, headless Chromium) against https://questline-chi-one.vercel.app | pass | Key → top-up → vote → Quest 1 → edit code → deploy → live after ~35 s → Register → Prove PASS, in 58 s. Same run locally also passed. First local run failed: the browser sent package files unsorted (chain error `has unsorted files`); fixed |
| 9 Dec 2026 | Onyx end-to-end journey (`scripts/e2e-onyx.mjs`) | pass | New key → drip → vote → CompleteExplore → deploy app → Register → Prove = PASS (6/6 checks) → Progress verified. Learner spent 1.77 GNOT. Two earlier runs failed on my side (drip gas limit too low; a local DNS blip), fixed in the script. Hashes in `deployments/onyx.json` |
| 9 Dec 2026 | `scripts/check-setup.mjs` | pass | Both keys funded (200 GNOT each); Groq `openai/gpt-oss-120b` and Gemini `gemini-flash-lite-latest` answered; `gemini-flash-latest` returned 503 |
| 4 Dec 2026 | realm filetests z1–z5 (gno v1.8.0, commit fc79041) | 5/5 pass | Gas for the whole z1 journey: 4.7M. Storage added: learner app ~3.0 KB, questline ~2.5 KB, pollref 183 B |
| 3 Dec 2026 | read-only gno-js-client 4.0.0 probe against Onyx | pass: status, render, eval, file list, function signatures, storage price, random wallet | probe in session scratch; to be re-created as `scripts/` in Phase 2 |
