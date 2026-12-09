# Gno integration

Status: **realms deployed to Onyx and a full learner journey verified there (9 Dec 2026).** Deployer namespace: `gno.land/r/g16hx9qj9jrhjekwagl937txl7ensh3rkyc7kjzd/`. Facts were checked on 1–4 Dec 2026.

## Network (verified live 3 Dec 2026)

| Item | Value | Source |
| --- | --- | --- |
| Chain | Onyx testnet, `onyx-1`; height ~1,603,288 on 3 Dec | live RPC `status` |
| RPC | `https://rpc.onyx.testnets.gno.land:443` | docs networks page, live |
| Web explorer | `https://onyx.testnets.gno.land/r/...` | live |
| Faucet | https://faucet.gno.land (hCaptcha; no API) | faucet-hub config |
| Gno version | v1.8.0-rc.1 on Onyx (same commit as v1.8.0) | repo `UPGRADES.md` |
| Storage price | 100 ugnot per byte | live `getStoragePrice()` |
| Package approval | Automatic: gpao typechecks, then enables the package (seconds) | gpas.onyx status page, gpao README |
| `maketx run` | Restricted to one seeded address | live param `vm:p:run_submitters` |
| Namespaces | Any address can deploy to `gno.land/{r,p}/<own g1 address>/...` | `r/sys/names` verifier |

## Concepts the product uses

- **Realms with persistent state.** Global variables are saved automatically.
- **Crossing functions and caller identity.** `cur.Previous()` tells you who is calling, and code can't fake it.
- **Render.** A realm's public page, shown in gnoweb and inside Questline.
- **Deploying to your own namespace.**
- **Realm-to-realm calls with function values.** The verifier pattern.

## Realms (implemented in `realms/`; deployer namespace `gno.land/r/<deployer>/`)

Source uses the placeholder namespace `gno.land/r/qlns/`. The deploy script rewrites every `r/qlns/` to the deployer's address before publishing. The starter app lives at `realms/r/g1jg8mtutu9khhfwc4nxmuhcpftf0pajdhfvsqf5/poll` (a test address) and is the single source the web app copies.

| Realm | Responsibility | Key functions |
| --- | --- | --- |
| `pollref` | The Town Square reference poll for Quest 1 (one question) | `Vote(cur, option) error`, `HasVoted(addr) bool`, `Votes() []int`, `Render` |
| `questline` | Progress records, the Quest 1 check, Quest 2 registration, the Quest 3 verifier | `CompleteExplore(cur) error` (user calls only), `Register(cur) error` (code calls only), `VerifyPoll(cur, create, vote, tally) string`, `Progress(addr) string` (JSON), `Render` (home, `u/<address>`) |
| `voterb` | A second, independent caller identity for the verifier; only `questline` may use it | `CastVote(cur, voteFn, pollID, option) error` |
| starter `poll` template | What the user copies, edits and deploys | `CreatePoll`, `Vote`, `Tally`, `Close`, `Register`, `Prove`, `Render` |

One shared `questline` realm keeps the system simple. Split it only if it grows past roughly 400 lines.

## Verified mechanism (VM spike, 1 Dec 2026)

See `research/gno-grading-spike/`. All 13 filetests pass on v1.8.0.

- **Passing functions to the verifier works.** Declare the parameter as `func(realm, ...) error` and call it with `fn(cross(cur), ...)`. It can also be forwarded to another realm.
- **The caller can't be faked.** Inside the learner's code, `cur.Previous()` is whichever realm made the `cross` call.
- **Panics end the whole transaction.** `recover()` can't catch a panic that crosses a realm boundary, so the starter template returns errors.
- **Gas is low.** About 52k gas per check, and about 0.45M for setup.

## Phase 2 checks

1. **Verified 9 Dec on Onyx.** Whole flow ran end to end (`scripts/e2e-onyx.mjs`): new key, drip, vote, CompleteExplore, deploy learner app, Register, Prove = PASS, Progress `verified: true`. Hashes in `deployments/onyx.json`.
2. **Verified 9 Dec** with a random key from `GnoWallet.createRandom()` in Node (the browser uses the same library; still to confirm in a browser). Learner app deploy: 7.26M gas. Pass an explicit fee: the client's default `gas_wanted` is 60,000, far too low.
3. ~~Reading the original signer in `Register`.~~ **No longer needed (4 Dec).** Only the owner of `gno.land/r/<address>/` can deploy there, so `Register` credits the address in the calling realm's path. The Gno security guide also warns against `chain/runtime/unsafe` next to `cur realm`.
4. **Verified 9 Dec:** a new realm becomes callable about **33–36 s** after its deploy transaction commits. The UI must show a "your app is going live" wait.
5. **Verified 9 Dec:** one full journey cost the learner **1.77 GNOT** (mostly storage deposits). Drip set to 3 GNOT, which leaves room to fix and redeploy once.

## Measured on Onyx (9 Dec 2026)

| Action | Gas used | Notes |
| --- | --- | --- |
| First transfer to a new account (drip) | 1.24M | needs a gas limit well above 1M |
| `CompleteExplore` | 1.7–4.1M | |
| `pollref.Vote` | 2.2M | |
| Deploy learner app (~3 KB) | 7.26M | |
| `Register` | 5.1M | |
| `Prove` (6 checks) | 7.2M | |
| Deploy `questline` (8.7 KB) | 13.6M | |

Gas price was 1 ugnot per 1,000 gas, so fees are tiny. Storage deposits dominate the cost.

**A returned error does not fail the transaction.** `CompleteExplore` before voting committed successfully, and its data was `(&(struct{("the Town Square poll has no vote from you yet" string)} errors.errorString) *errors.errorString)`. A nil error comes back as `(undefined)`. The web app must decode the result data, not only the transaction status.

## Verifier checks (Quest 3, in order)

1. `CreatePoll` makes a 2-option poll.
2. A vote for option 7 is refused (checked before the verifier votes, so `already voted` can't be the reason).
3. The verifier's first vote is accepted.
4. The verifier's second vote is refused.
5. `voterb` (a different address) can vote.
6. `Tally` is exactly `[1 1]`.

If the learner's code panics, the whole transaction fails and nothing is recorded; the web app must explain `return an error instead of panicking`.

## Known risks

- **The testnet may be reset** ("may be reset or unavailable at any time" — hackathon rules). The README must include a redeploy script.
- **Retention metrics count only "transactions that directly call your realm"**, a wording change seen 3 Dec. Quest 3 transactions call the user's realm, not ours. This matters only after the hackathon.
- **Drip-funded users may count as "team funded"** for the retention metrics. It doesn't affect judging.
