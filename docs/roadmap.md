# Roadmap

Deadline: **18 Dec 2026, 01:00 UTC.** Internal target: submit by **17 Dec, 18:00 UTC**.

Statuses:

- **Planned:** not started.
- **In progress:** being worked on.
- **Implemented:** code exists.
- **Tested:** automated tests pass.
- **Verified:** checked end to end.
- **Deployed:** live on Onyx or the web host.
- **Blocked:** waiting on something.

## Product definition

| Item | Status |
| --- | --- |
| Master brief saved | Verified |
| Product spec, architecture, Gno integration and design direction drafted | Implemented (awaiting approval) |
| Founder approval of the plan and decisions D2–D7 | **Blocked: waiting for the founder** |

## Phases

| Phase | Dates | Deliverables | Acceptance | Status |
| --- | --- | --- | --- | --- |
| 0. Audit | 3 Dec | Audit of the repo and environment | Written in the handoff | Verified |
| 1. Spec | 3 Dec | Docs set, decisions, quest outline | Founder approves | Implemented |
| 2. Technical proof | 4–5 Dec | Install the gno toolchain; reference realms and starter pass `gno test`; deploy to Onyx; Node script runs key → drip → deploy → Register → Prove on Onyx; one Claude guide call works | Every step observed on Onyx with transaction hashes recorded | Planned |
| 3. Brand and design system | 5–7 Dec | Logo, wordmark, symbol, favicon set, tokens, type, guide character, three key screen designs | Favicon legible at 16px; screens consistent | Planned |
| 4. Core vertical slice | 7–13 Dec | Landing → start → key → Q1 → Q2 → Q3 → result, all real; guide panel | A new user completes all 3 quests on Onyx unaided | Planned |
| 5. QA | 13–15 Dec | E2E and responsive checks, error states, fixes | Journey passes on desktop and mobile; no dead buttons | Planned |
| 6. Launch | 15–17 Dec | Web deploy, README, demo video, DoraHacks submission | Live links work from a clean browser | Planned |

## Future (not in the MVP)

- More quests in the poll project: deadlines, closing permissions, proposals.
- A second project.
- Connecting an Adena wallet.
- A mainnet path.
- Community-written quests.

## Dependencies and blockers

Things the founder must provide (never paste secrets into chat):

- A testnet deployer key and a drip key, both funded via faucet.gno.land.
- `ANTHROPIC_API_KEY` set in the host's environment.
- A Vercel account (or another host).
- A public GitHub repository.

**Disk space:** C: has 13 GB free (95% full). Dependencies plus the gno toolchain need about 3 GB.

## Risks

See `docs/gno-integration.md` (Not yet verified) and the plan's risk list in `docs/handoff.md`.
