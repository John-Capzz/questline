# Session handoff

## Session: 9 Dec 2026 (later), first web app live

### Completed and verified

- `web/` Next.js app built and deployed: https://questline-chi-one.vercel.app (Vercel project `questline`).
- Full journey passes in headless Chromium against production in 58 s (`web/scripts/browser-journey.mjs`).
- Browser key generation and `deployPackage` now verified in a real browser (closes the last Phase 2 unknown).

### Known gaps (next)

- Code editor is a plain textarea (CodeMirror planned).
- Landing page is simple; brand illustration, guide character and motion not done (Phase 3).
- Drip route has only in-memory rate limits; concurrent top-ups could collide on the drip key's sequence number.
- No Vitest unit tests yet; no mobile-width check yet.
- Each browser test run spends ~3 GNOT from the drip key (drip ≈ 185 GNOT left).

## Session: 9 Dec 2026, Phase 2 complete

### Completed and verified

- Keys funded by the founder; free Groq and Gemini keys added and tested (`scripts/check-setup.mjs`).
- Realms **deployed** to Onyx under `gno.land/r/g16hx9qj9jrhjekwagl937txl7ensh3rkyc7kjzd/` (see `docs/deployment.md`).
- A full learner journey **passed on Onyx** (`scripts/e2e-onyx.mjs`); measurements in `docs/gno-integration.md`.

### Balances after this session (testnet)

- Deployer ~197.5 GNOT; drip ~192 GNOT (three journey runs, two of which stopped early).

### Next steps (Phase 3–4)

1. Next.js app in `web/`: landing, practice key (createRandom + `/api/drip`), Quest 1–3 screens reading `Progress` from the chain.
2. `/api/guide`: Groq → Gemini → offline hints; say which source answered.
3. Quest content files in `content/quests/`.
4. Decode tx result data in the UI (returned errors are not tx failures). Show a ~35 s "going live" wait after deploy.
5. Confirm in a real browser that `GnoWallet.createRandom` and `deployPackage` work (verified in Node only).

### Founder to-dos

- Vercel account (Continue with GitHub, Hobby) before ~13 Dec.
- 2–3 testers for 13–15 Dec; time for the demo video 15–17 Dec.

## Session: 4 Dec 2026, Phase 2 (in progress)

### Completed

- Founder approved the plan ("let's move on"); D2–D7 accepted.
- Toolchain installed durably (see `CLAUDE.md` → Commands). Disk now has ~31 GB free.
- Realms **implemented and tested locally**: `pollref`, `voterb`, `questline`, starter `poll`.

### Tested

| Test | Result |
| --- | --- |
| `bash scripts/test-realms.sh` (5 filetests, gno v1.8.0) | 5/5 pass, outputs reviewed line by line |

### Not done / not verified

- Nothing deployed to Onyx. Unverified items 1, 2, 4, 5 in `docs/gno-integration.md` remain.
- The deploy script that rewrites `r/qlns/` to the deployer namespace isn't written.
- No web app, no guide prototype.

### Blockers (founder)

1. **Fund the testnet keys** at faucet.gno.land (Onyx). Keys were created 4 Dec by `scripts/create-keys.mjs` (phrases only in `.env.local`):
    - deployer `g16hx9qj9jrhjekwagl937txl7ensh3rkyc7kjzd`
    - drip `g1fwszylflp22canud88kl8tm8hgyxlrcm4fjsvz`
2. Free `GROQ_API_KEY` and `GEMINI_API_KEY` in `.env.local` (decision D9, 9 Dec: no paid API). Never enable billing on those accounts.
3. Vercel account (needed ~13 Dec). GitHub repo done: https://github.com/John-Capzz/questline (public; first push 4 Dec).

### Next steps

1. `scripts/deploy.mjs`: read `.env.local`, rewrite `gno.land/r/qlns/` → `gno.land/r/<deployer>/`, deploy voterb → pollref → questline with gno-js-client; record tx hashes.
2. `scripts/e2e-onyx.mjs`: random key → fund from drip → vote → CompleteExplore → deploy the fixed starter → Register → Prove; record hashes, gas and the deploy-to-callable delay.
3. Can be started before keys arrive: Next.js scaffold, quest content files, brand (Phase 3).

## Session: 3 Dec 2026, Phase 0–1

### Completed

- Repository audit:
    - The folder holds only docs and research.
    - There is no app code and no package.json yet.
    - Git was initialised; there are no commits.
- Verified against live sources:
    - The hackathon rules.
    - Onyx RPC behaviour, through gno-js-client 4.0.0 (read-only).
    - The design reference, from the Lume Stitches preview's HTML and CSS.
- Wrote every planning document listed in `CLAUDE.md`.

### Tested

| Test | Result |
| --- | --- |
| Read-only Onyx probe (status, Render, eval, files, function signatures, storage price, random wallet) | Passed |
| Research spike filetests (from 1 Dec) | 13/13 passed |

### Not done

All product code. The work is blocked on the founder approving the plan.

### Blockers

1. **Founder approval** of decisions D2–D7 (`docs/decisions.md`).
2. **Founder-supplied items.** Never share secrets in chat.
    - Testnet deployer and drip keys, funded via the faucet captcha.
    - An Anthropic API key, set in the environment.
    - A hosting account.
    - A public GitHub repository.
3. **Disk space.** C: has 13 GB free.
4. **The gno toolchain is temporary.** The working `gno.exe` and portable Go only exist in the session's temporary scratch folder. Phase 2 must install them durably, e.g. `go install` at tag v1.8.0 into a tools folder.

### Next steps (Phase 2, after approval)

1. Install Go 1.25 and gno, gnokey and gnodev at v1.8.0 in a durable location. Record the commands in `CLAUDE.md`.
2. Write `realms/`:
    - `pollref`
    - `voterb`
    - `questline`
    - the starter `poll`, in buggy and fixed versions
3. Write their filetests, and get `gno test` passing.
4. Write `scripts/e2e-onyx.mjs`: random key → drip → deploy starter → Register → Prove on Onyx. Record the transaction hashes.
5. Make one `/api/guide` prototype call with the real key from the environment.
