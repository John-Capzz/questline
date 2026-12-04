# Architecture

Status: **Proposed** (3 Dec 2026). Nothing here is implemented yet.

## Overview

```mermaid
flowchart LR
  U[Browser: Next.js app<br/>practice key in localStorage] -->|signed txs via gno-js-client| RPC[(Onyx RPC<br/>onyx-1)]
  U -->|reads: Render, eval, file| RPC
  U -->|/api/guide| G[Guide route<br/>server only]
  U -->|/api/drip| D[Drip route<br/>server only]
  G -->|Anthropic SDK| C[Claude API]
  D -->|transferFunds from testnet drip key| RPC
  RPC --- R1[r/…/questline<br/>progress + verifier]
  RPC --- R2[r/…/pollref<br/>Town Square poll]
  RPC --- R3[r/…/voterb<br/>second identity]
  RPC --- R4[r/&lt;user&gt;/poll<br/>user's app]
```

## Where data lives

| Data | Location | Why |
| --- | --- | --- |
| Quest completion, verification results, the user's project path | **On-chain**, in the `questline` realm | It is the proof. The client can't fake it, and anyone can read it |
| The user's app (polls, votes) | **On-chain**, in the user's own realm | It is their product |
| Quest content (text, steps, hints) | Repo `content/quests/` | Static and versioned. Doesn't need to be on-chain |
| Draft code and UI state | Browser `localStorage` | Convenience only; losing it loses nothing proven |
| Practice key | Browser `localStorage`, exportable | Testnet only; no server ever sees it |
| AI conversations | Not stored | Privacy and simplicity |

There is no database and no user accounts. A user's address is their identity, and the chain is the record.

## Frontend (planned `web/`)

The app has six routes:

- `/`: landing page
- `/start`: project overview
- `/project/poll`: dashboard
- `/project/poll/quest/[id]`: quest workspace
- `/project/poll/result`: result page
- `/key`: export or reset the practice key

The quest workspace has five parts:

- a journey rail showing where you are;
- the task panel;
- a realm explorer (Render, source, function list, call form);
- the editor (CodeMirror);
- the guide panel.

All chain access goes through a single `lib/gno.ts` module. It reads with `GnoJSONRPCProvider.create(rpc)` and writes with `GnoWallet` (`callMethod`, `deployPackage`). Transaction results are decoded and passed on as typed success or error, never assumed.

## Server routes

**`POST /api/guide`**

- **Input:** quest id, the user's current code, and the latest *real* chain or verifier output.
- **What it does:** builds the prompt from the quest file, calls Claude, and streams the answer back.
- **Rate limit:** per IP, best-effort.
- **Secret:** `ANTHROPIC_API_KEY`, read on the server only.

**`POST /api/drip`**

- **Input:** an address.
- **What it does:** checks the address's balance on-chain, and sends a small testnet amount only if it is below a threshold. It is also rate-limited.
- **Secret:** `QUESTLINE_DRIP_MNEMONIC`, which is **testnet only**.

## Verification flow (Quest 3)

```mermaid
sequenceDiagram
  participant B as Browser (user key)
  participant P as r/<user>/poll
  participant Q as r/…/questline
  participant V as r/…/voterb
  B->>P: MsgCall Prove()
  P->>Q: VerifyPoll(cross(cur), CreatePoll, Vote, Tally)
  Q->>Q: caller must be r/<signer-address>/…
  Q->>P: CreatePoll / Vote as questline (must succeed)
  Q->>P: Vote again as questline (must return error)
  Q->>V: forward Vote → V votes as voterb (must succeed)
  Q->>P: Tally must equal expected counts
  Q-->>Q: record result for signer
  Q-->>B: "PASS: 4/4 checks" or the first failing check
```

**What is trusted:** the chain's caller identities and the verifier's own code (public on-chain).

**What is not trusted:** the browser, the AI, and anything the user's functions *say*. Results are checked by calling the functions again.

**Failure modes:**

- A failing check is recorded with its reason.
- If the user's code panics, the whole transaction aborts. Nothing is recorded, and the UI explains "your code crashed instead of returning an error".

**Duplicates and fraud:**

- Results are keyed by signer.
- Re-running is allowed, and the latest result is stored.
- Copying someone else's public code can't be detected. The milestone says "this address deployed a poll app that passed these checks", not "this person wrote it".

## AI integration

- A single guide, called on demand. It is not an agent loop, because each guide turn needs no tools of its own: the app supplies the context deterministically.
- **Model:** `claude-opus-5-5` (the default; see decision D6).
- **Settings:** adaptive thinking, effort `low` for chat speed, streaming, and server-side refusal fallback.

## Deployment

- **Web app:** Vercel or another Node host (decision D5).
- **Realms:** deployed with `gnokey` or a Node script using a deployer testnet key, under the deployer's address namespace.
- **Full details:** see `docs/deployment.md`.
