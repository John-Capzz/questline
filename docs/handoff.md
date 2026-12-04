# Session handoff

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

1. Two funded **testnet** keys (deployer, drip): send only the `g1…` addresses; put the mnemonics in `.env.local` (template: `.env.example`).
2. `ANTHROPIC_API_KEY` in `.env.local`, with a spend limit.
3. Public GitHub repo; Vercel account (needed ~13 Dec).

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
