# Decision log

Format: date, decision, reason, alternatives, consequences, whether it can be revisited.

Status meanings:

- **Proposed:** waiting for founder approval.
- **Accepted:** approved.
- **Superseded:** replaced by a later decision.

---

### D1. The product is Questline, a guided project builder (Accepted)

- **Date:** 3 Dec 2026
- **Decision:** build Questline as set out in `docs/master-build-prompt.md`.
- **Reason:** this is the founder's decision.
- **Alternatives considered:** Breakwater (security break, fix, defend) was recommended in an earlier research doc; Apprentice's Trail; Challenge Arena.
- **Consequences:**
    - Questline overlaps Journeyman on technique.
    - It differs on experience: a connected project, exploration, and an AI guide.
- **Can be revisited?** No. The founder has chosen.

### D2. The MVP project is a Community Poll (Accepted 4 Dec 2026)

- **Decision:** build one poll project with three quests (Understand, Build, Verify).
- **Reason:**
    - It is instantly understood.
    - It covers state, caller identity, permissions, Render and verification.
    - It can be built in the time we have.
- **Alternatives considered:**
    - An on-chain treasury needs coin handling, which adds risk.
    - A proposal app adds scope without teaching more.
- **Can be revisited?** Yes, before Phase 4.

### D3. Users get a practice key in the browser; no accounts and no wallet needed (Accepted 4 Dec 2026)

- **Decision:** generate a testnet key in the browser (`GnoWallet.createRandom`) when the first transaction is needed. The server tops it up from a testnet drip key. Connecting Adena is a later option.
- **Reason:**
    - The brief says no wallet before the user sees the value.
    - Faucets need a captcha.
    - Progress is keyed by address on-chain, so no account system is needed.
- **Alternatives considered:**
    - Adena with social login: an extension install, and untested.
    - Email auth plus a server-held key: custodial, and needs new infrastructure.
- **Consequences:**
    - A drip key must be funded by the founder through the faucet captcha.
    - Clearing browser storage loses the key. We provide export.
    - Drip-funded addresses may count as "team funded" for the retention metrics.
- **Can be revisited?** Yes.

### D4. Next.js and TypeScript, with no database (Accepted 4 Dec 2026)

- **Decision:** a Next.js App Router app with Tailwind v4 tokens and CodeMirror 6. The chain is the system of record.
- **Reason:** we need server routes for the AI guide and the drip, and React fits the brief. A database adds no value when progress lives on-chain.
- **Alternatives considered:** Vite SPA plus a separate API (two deployables); a Monaco editor (too heavy).
- **Can be revisited?** Yes, early.

### D5. Hosting is Vercel's free tier (Accepted 4 Dec 2026; needs the founder's account)

- **Reason:** it is zero-config for Next.js, and free for a hackathon.
- **Alternatives considered:** Netlify, Render or Fly.
- **Consequences:** in-memory rate limits are best-effort on serverless.

### D6. The AI guide is one call to Claude Opus 5.5 (Superseded by D9, 9 Dec 2026)

- **Decision:** `claude-opus-5-5` through `@anthropic-ai/sdk`, server-side only. Adaptive thinking, effort `low`, streaming, server-side refusal fallback. One guide, not an agent loop and not multiple agents.
- **Reason:** context is supplied deterministically, so the guide needs no tools.
- **Consequences:** about $4 per million input tokens and $20 per million output. The founder may switch to a cheaper model (for example `claude-sonnet-5-5`); that is a cost choice.
- **Fallback:** labelled "Offline hints" from the quest files.
- **Can be revisited?** Yes.

### D7. Illustrations are original SVG with stitched textures, not 3D knitted renders (Accepted 4 Dec 2026)

- **Reason:** we have no image-generation or 3D tooling available, and we must not reuse the template's assets.
- **Alternatives considered:** commission a 3D artist; use an AI image tool if the founder enables one.
- **Can be revisited?** Yes. The founder can supply art at any time.

### D8. The verifier calls the user's deployed functions (Accepted)

- **Decision:** Quest 3 uses the realm-to-realm pattern verified in `research/gno-grading-spike`.
- **Reason:** it is the only approach found that checks real behaviour, with real caller identities, on-chain.
- **Consequences:** user code must return errors, not panic, and copied code can't be detected.

### D9. The AI guide uses free tiers: Groq, then Gemini, then offline hints (Accepted 9 Dec 2026)

- **Decision:** `/api/guide` stays one server-side call with no tools, but uses free API tiers. It tries Groq first. If Groq is rate-limited or down, it tries Google Gemini. If both fail, it shows the labelled "Offline hints" from the quest files. Keys: `GROQ_API_KEY`, `GEMINI_API_KEY` (both optional).
- **Reason:** the founder has no budget for a paid API. Free tiers are small, shared by every visitor, and change without notice. One report says Groq cuts its free tier to about 100 requests a day from 14 Dec; Gemini's free limits are unpublished and reported as low as 20 a day. No single free provider is reliable enough alone.
- **Alternatives considered:** Claude Opus 5.5 (D6; costs money); OpenRouter free models (similar limits); a model running in the browser (1–2 GB download, poor first impression).
- **Consequences:**
    - At busy times the guide falls back to offline hints. The UI says which source answered.
    - Free tiers may use prompts to improve the provider's models. We send only quest context, the learner's code (public on-chain anyway) and their question. The UI tells users not to paste secrets.
    - Never enable billing on these accounts, so they can't charge anything.
- **Can be revisited?** Yes. Switching to a paid model later is a config change.
