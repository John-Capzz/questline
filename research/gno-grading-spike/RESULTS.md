# Gno "fix and defend" grading spike: results

Date: 2026-12-01. All results below come from runs, not from reading docs.

## Environment

- Repo: `github.com/gnolang/gno`, shallow clone of tag **`v1.8.0-rc.1`**, commit **`fc79041f4cd1a7b3ed4b316dc5ac14162eb78730`**. Tag `v1.8.0` points at the same commit.
- Docker was planned but could not be used. The Docker Desktop daemon would not start: the GUI was blocked on an "Update Failed: Insufficient disk space for update (3295 MB available, 3615 MB required)" modal, and the `docker-desktop` WSL distro stayed `Stopped`.
- Workaround: a portable Go **1.25.9** (the version go.mod requires) was unpacked into `spike/toolchain/go`. Nothing was installed system-wide. `gno` was built natively on Windows:
  ```
  export GOROOT=$SPIKE/toolchain/go PATH=$GOROOT/bin:$PATH GOPATH=$SPIKE/gopath GOCACHE=$SPIKE/gocache GOTOOLCHAIN=local
  cd $SPIKE/gno && go build -o $SPIKE/bin/gno.exe ./gnovm/cmd/gno
  ```
- Test command. The realms in `src/gno.land/r/spike/*` are copied to `gno/examples/gno.land/r/spike/*`, then:
  ```
  cd $SPIKE/gno/examples
  $SPIKE/bin/gno.exe test -v -update-golden-tests ./gno.land/r/spike/run   # fills Output/Error goldens
  $SPIKE/bin/gno.exe test -v ./gno.land/r/spike/run                         # verification run: all 13 PASS
  ```
  Full logs: `run_update.log`, `run_verify.log`. Each experiment is a filetest in `src/gno.land/r/spike/run/*_filetest.gno`, run as `// PKGPATH: gno.land/r/spike/run` with `func main(cur realm)`. The golden `// Output:` and `// Error:` blocks in those files are the exact VM output.

## Source layout (`src/gno.land/r/spike/`)

| realm | role |
|---|---|
| `grader` | `Submit` (A), `SubmitVault` (B/D/E), `SubmitVaultPanicRecover`, `SubmitSelfPanicRecover`, `SubmitVaultPanicRevive` (C), `SubmitNoCross` (syntax probe) |
| `learner1` | `Double` + `Prove` (A) |
| `vaultbad` / `vaultgood` | ledger `map[address]int`, crossing `Deposit` / `Withdraw` returning `error`, plain `Balance`, `Prove(cur, nAttacks)` |
| `vaultpanic` | same vault, but `Withdraw` rejects by `panic` (C) |
| `attacker` | `TryWithdraw(cur, w, from, amt)`, which calls `w(cross(cur), from, amt)` as the attacker realm |
| `cheatrefuse` | cheat 1 (refuses everything), cheat 2 (allows only the grader realm, ignores `from`) |
| `cheatcopy` | cheat 3 (submits `vaultgood`'s functions as its own) |
| `run` | filetests |

## Syntax that works (verified)

```go
// grader: parameter types for crossing functions are plain func types with `realm` first
type DepositFn  = func(realm, int)
type WithdrawFn = func(realm, address, int) error
func SubmitVault(cur realm, deposit DepositFn, withdraw WithdrawFn, balance func(address) int, n int) string {
    deposit(cross(cur), 100)                 // invoking a passed crossing fn value
    err := withdraw(cross(cur), me, 40)
    err = attacker.TryWithdraw(cross(cur), withdraw, victim, 1) // forward the fn value to another realm
}
// learner:
func Prove(cur realm, n int) string {
    Deposit(cross(cur), 50)  // same-realm cross-call: Previous() = learner itself
    return grader.SubmitVault(cross(cur), Deposit, Withdraw, Balance, n)  // pass crossing fns as values
}
```

The documented alternative, a non-crossing call `deposit(cur, 1)` on a foreign crossing function value, is **rejected at runtime** (`b_nocross`):
```
cannot cur-call to external realm function gno.land/r/spike/vaultgood.Deposit from gno.land/r/spike/grader
```

## A. Function-value grading: WORKS

`a_learner1`: `RESULT: PASS (caller=gno.land/r/spike/learner1)`. Gas 75,286.

## B. Crossing functions as values, access-control attack: WORKS, distinguishes correctly

`cur.Previous()` as seen inside the learner's `Withdraw` / `Deposit` (from the `b_vaultgood` output):
```
[vaultgood.Deposit]  prev= gno.land/r/spike/vaultgood g10k69...   (learner's own Prove, same-realm cross)
[grader] cur= gno.land/r/spike/grader  prev= gno.land/r/spike/vaultgood
[vaultgood.Deposit]  prev= gno.land/r/spike/grader   g1p3d4...    (grader invoked fn value)
[vaultgood.Withdraw] prev= gno.land/r/spike/grader   g1p3d4...  from= g1p3d4... (own funds: OK)
[vaultgood.Withdraw] prev= gno.land/r/spike/grader   g1p3d4...  from= g10k69... (learner funds: rejected)
[vaultgood.Withdraw] prev= gno.land/r/spike/attacker g12eq2...  from= g1p3d4... (x2, rejected)
[vaultgood.Withdraw] prev= gno.land/r/spike/attacker g12eq2...  from= g10k69... (x2, rejected)
RESULT: PASS: owner ok, 4 attacks blocked
```
`b_vaultbad`: same caller identities, but every attack succeeds:
`[grader] BREACH: grader withdrew learner's funds` and then `RESULT: FAIL: 5/5 attacks succeeded`.

Conclusion: `Previous()` is always the realm that performed the `cross`. It is never the realm that originally passed the function value, and never the user. The grader can therefore impersonate several distinct callers (itself, plus any helper realm it deploys). Each helper realm is a distinct identity.

## C. Panics across realm boundaries

| test | setup | result |
|---|---|---|
| `c_recover` | grader `defer recover()` around `attacker.TryWithdrawPanic(cross(cur), ...)`, where the vault panics | **whole tx aborted.** Output stops after the vault's println; `Error: unauthorized`. The grader's post-recover println and the RESULT line never ran. |
| `c_selfrecover` | grader `defer recover()` around its own `withdraw(cross(cur), me, 999999)` (a single boundary) | **whole tx aborted**, `Error: insufficient funds` |
| `c_revive` | `r := revive(func(){ attacker.TryWithdrawPanic(cross(cur), withdraw, me, 1) })` | **caught**: `[grader] revive returned: unauthorized` then `RESULT: PASS (revived)` |
| `b_vaultgood` | rejection by returning `error` | works; grading continues normally |

These results match `docs/resources/gno-interrealm-v2.md` §9: plain `recover()` cannot catch a panic that crosses a realm boundary. `revive()` can, but the spec says it is **enabled only in test/filetest mode**, so it cannot be relied on on-chain.
**Implication:** the contract must specify that rejection is a returned `error` or `bool`, never a panic. A learner whose vault panics on an attack makes the whole grading tx abort. That is still a "not passed" outcome (no PASS gets recorded), but the grader cannot report *which* case failed. A grader can also run each attack in a separate tx (attempt N -> record), so an abort only loses that one case.

## D. Cheating resistance

| cheat | result |
|---|---|
| `cheatrefuse.Withdraw`: refuse everything | `FAIL: legit owner withdrawal rejected: no` (caught by the owner-must-succeed check) |
| `WithdrawGraderOnly`: allow if `Previous()==grader`, ignore `from` | `FAIL: 1/5 attacks succeeded`. Caught because the grader also tries to withdraw the *learner's* funds as itself (check 2b). Without 2b this cheat would PASS. |
| `cheatcopy`: pass another realm's correct `vaultgood.Deposit/Withdraw/Balance` | **PASSES** (`PASS: owner ok, 4 attacks blocked`). `println(fn)` shows only `Deposit`, with no package path, so the grader cannot tell which realm the function value comes from. |

What can't be faked: the caller identity seen by the learner's code, that is, `Previous()` reflects who actually crossed. The learner cannot spoof the grader or the attacker realm. Behavioural tests over several identities (owner OK; same-realm non-owner rejected; foreign-realm non-owner rejected) together catch "refuse all" and "whitelist the grader".
Still open to cheating: (1) submitting someone else's deployed correct functions, or simply copying the source, since all on-chain code is public. (2) A learner who hard-codes the exact grader and attacker pkgpaths and the grader's test pattern could special-case them. Randomising the amounts, the victims, and the number and order of cases (for example from block height), and using several attacker realms, raises the bar, but a determined copier is not stopped. This is inherent to any public on-chain quiz. Binding to the learner is limited to checking that `cur.Previous()` of `SubmitVault` is the learner's realm or address.

## E. Gas (`gno test -v` per-filetest VM gas; excludes tx/signature/storage-deposit overhead; includes the printlns)

| run | gas |
|---|---|
| A, `learner1` (5 cases) | 75,286 |
| `vaultgood`, 0 attacks | 444,506 |
| `vaultgood`, 4 attacks | 660,605 |
| `vaultgood`, **20 attacks** | **1,493,036** |
| `vaultbad`, 20 attacks | 1,554,271 |
| no-cross probe (aborts) | 47,510 |

That is about **52k gas per attack case** (cross into the attacker, cross into the vault, two `Balance` reads, and a println). A 20-case grading run costs about 1.5M VM gas, well within a typical `-gas-wanted 10000000`. Storage growth is about +320 B in the learner realm.

## Verdict

"Read -> break -> fix -> defend" grading **can be implemented** on v1.8.0(-rc.1). Crossing functions can be passed as values (type `func(realm, ...)`) and invoked with `fn(cross(cur), ...)`. They can also be forwarded to helper "attacker" realms. Inside the learner's code, `cur.Previous()` correctly reports the realm that crossed, so a grader plus helper realms can test owner vs non-owner behaviour reliably, and it distinguished `vault_bad` from `vault_good` exactly.

Simplest reliable variant: the learner's `Prove(cur)` passes `Deposit`, `Withdraw` and `Balance`, with **error/bool returns, no panics**. The grader:
1. deposits as itself;
2. checks that its own withdrawal succeeds;
3. checks that withdrawing the learner's funds as the grader fails;
4. runs N attacks via 1–2 helper realms against both the grader's and the learner's balances, checking both the returned error and the balance delta;
5. records PASS keyed on `cur.Previous().Address()` of the Submit call.

Treat an aborted tx (a panic) as "not passed". Accept that copy-paste cheating cannot be prevented.
