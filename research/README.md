# Research archive

Research done before the Questline build. Nothing here is product code.

## Reports (claude.ai docs)

| Date | Report | What it covers |
| --- | --- | --- |
| 2026-12-01 | [Gnome Tavern Hackathon — Product Idea Research](https://claude.ai/artifact/R6quFjgrsKXmqMZ8RwA8X2) | Verified hackathon rules, Gno technology, ecosystem gaps, 26 scored ideas |
| 2026-12-01 | [Questline vs Apprentice's Trail — Evaluation](https://claude.ai/artifact/3zT9CPVvYYj9MTMsC9K2dk) | Head-to-head comparison; Journeyman competitor found |
| 2026-12-01 | [Gnome Tavern — Final Product Decision](https://claude.ai/artifact/BsyyLgEUZeMJ1YC2kLgxaE) | Re-verified rules (not an AI hackathon), competitor sweep, VM spike results |

## gno-grading-spike/

A feasibility test, run on 2026-12-01 against gnolang/gno `v1.8.0-rc.1` (commit `fc79041`, the version Onyx runs).

- **What it shows:**
    - A grader realm can receive a learner realm's crossing functions, call them as itself, and forward them to a second "attacker" realm. The learner's code sees the true caller through `cur.Previous()`.
    - All 13 filetests pass. See `RESULTS.md` and `run_verify.log`.
- **Relevance to Questline:** this is the proven pattern for verifying a learner's deployed code from a Questline realm. It also shows the key constraints:
    - Errors must be returned, not panicked, because `recover()` can't catch a panic across realms.
    - A grader can't tell who wrote the functions it is given.
- **Not yet tested:** the same flow on the live Onyx testnet.
- **To re-run:** copy `src/gno.land/r/spike` into a gnolang/gno checkout's `examples/gno.land/r/`, then from `examples/` run `gno test -v ./gno.land/r/spike/run`.
