# Product specification

Status: **Draft v1, waiting for founder approval** (3 Dec 2026).

## Vision

Take a developer from "I want to build something" to "I have a working app", one guided quest at a time. Every quest adds to the same real project, which keeps running after the quests end.

## First user

A developer who is comfortable with some programming language and curious about building on a blockchain, but has never used Gno. They may never have used a crypto wallet. They want to finish with something that works, not a certificate.

## Problem

Learning a new platform means:

- reading lots of docs;
- working out which example to follow;
- translating tutorials into a real project;
- debugging without knowing what went wrong.

Most tutorials end with an explanation. Most challenge sites end with an isolated exercise. Neither leaves you with a project you can keep building.

## Promise

In about 30 minutes, you'll have your own Community Poll app live on the Gno testnet. You'll understand every part you changed, and the chain will have confirmed that your app works.

## How this differs from Journeyman

[Journeyman](https://github.com/yayguru/journeyman) is the closest product we know of. It is an Onyx entry with 7 isolated function trials, ranks and SVG badges. Its live stats on 3 Dec 2026: 1 player, 5 attempts.

| | Journeyman | Questline |
| --- | --- | --- |
| Unit of work | Isolated trial (greet, fizzbuzz, …) | A quest that adds a feature to *your* project |
| Output | Rank and badge | A running app at your own address, plus a verified milestone |
| Exploration | None | Quest 1 is hands-on exploration of a live realm |
| Help | Failing test case | Failing test case **plus** an AI guide that explains it in context |
| Motivation | Rank up | Finish and extend your app |

We share one technique: a realm verifying a learner's deployed code by calling it. Our test spike proved that technique independently (`research/gno-grading-spike`). The product experience around it is what makes Questline different.

## The MVP project: Community Poll

**Why a poll.** Everyone understands it instantly. It shows every core Gno idea a beginner needs:

- **State that persists:** polls and votes are stored by the realm.
- **Caller identity:** one vote per person.
- **Permissions:** only the creator can close a poll.
- **Render:** the app has a public web page with no frontend code.
- **Verification:** the chain can test the rules.

**Alternatives considered:**

- An on-chain treasury needs real coin handling and more risky code.
- A proposal app is a bigger poll and adds scope without teaching more.

## Core journey

| Step | What the user does | What they see |
| --- | --- | --- |
| 0. Arrive | Reads the landing page; no sign-up | The promise, the guide character, a 3-step preview |
| 1. Start | Clicks "Build a Community Poll" | Project overview: what they'll build, 3 quests, about 30 min |
| 2. Practice key | Clicks "Create my practice key" when the first transaction is needed | A testnet key is made in the browser, Questline tops it up with free testnet coins, plain-English explainer |
| 3. Quest 1, Understand | Explores the live Town Square poll: reads its page, opens its code, casts a real vote | Their vote appears on the live page. Quest marked complete **by the chain** |
| 4. Quest 2, Build | Opens their own copy of the poll code. A bug lets anyone vote twice; they fix it with the guide's help, then deploy | Their app is live at `gno.land/r/<their-address>/poll`, linked to the Questline record |
| 5. Quest 3, Verify | Clicks "Ask the chain to check my app" | The verifier runs real calls against their app: create poll, vote, double vote (must fail), vote from a second identity (must succeed), tally. Pass or fail, step by step |
| 6. Result | Sees their project page | Their live app page, the code they changed, the on-chain record of verification, and "what's next" (the next quest idea) |

## Quest design

Each quest is a file in `content/quests/` (planned). It contains:

- `id`
- `title`
- `objective`
- `youWillLearn[]`
- `whyItMatters`
- `concepts[]`: glossary keys
- `steps[]`: markdown
- `task`: kind is `explore`, `edit-and-deploy` or `verify`
- `verification`: realm function and expected result
- `hints[]`: deterministic fallbacks
- `next`

New quests add a file. The engine is not rewritten.

| Quest | Learning outcome | Task | Verified by |
| --- | --- | --- | --- |
| 1 Understand | Realms hold state; functions change it; anyone can read the code | Read Render, read source, call `Vote` on the reference poll | `questline` realm checks the reference poll recorded a vote from this address (user call) |
| 2 Build | Caller identity (`cur.Previous()`) and validation with returned errors | Fix the starter `Vote` so each address votes once; deploy; call `Register` | Registration is accepted only from a realm under `gno.land/r/<signer>/`, so deployment by this user is proven on-chain |
| 3 Verify | How on-chain verification works; why errors beat panics | Call `Prove` on their own realm | The verifier realm calls their functions as itself and as a helper realm, and records the result |

## AI Quest Guide

**What it does:**

- explains concepts and code;
- breaks tasks into steps;
- explains chain errors (compile errors, failed calls) and verifier failures;
- gives hints in stages: nudge first, then closer, then the explicit fix only when asked.

**What it never does:**

- claims a deploy or pass happened;
- invents hashes or test results;
- edits the user's code silently.

Code suggestions appear as a diff the user applies. Guide text always appears in a visually distinct "Guide" style. Chain results appear only in "Verified by the chain" panels built from real responses.

**Without an API key:** labelled "Offline hints", using the quest's built-in hints.

## Out of scope for the MVP

- More than one project.
- Email or social login.
- Connecting Adena (planned as optional later).
- Mainnet.
- Points, XP, streaks, leaderboards or tokens.
- Community quests.
- Multi-agent AI.
- A full IDE.
- Server-side `gno test` sandboxes.
