package grader

import (
	"strconv"

	"gno.land/r/spike/attacker"
)

// ---------- Experiment A: plain (non-crossing) function value ----------

func Submit(cur realm, double func(int) int) string {
	cases := []int{0, 1, 2, -3, 50}
	for _, x := range cases {
		if got := double(x); got != 2*x {
			return "FAIL: Double(" + strconv.Itoa(x) + ")=" + strconv.Itoa(got)
		}
	}
	return "PASS (caller=" + cur.Previous().PkgPath() + ")"
}

// ---------- Experiment B/D: crossing function values, error-returning ----------

type DepositFn = func(realm, int)
type WithdrawFn = func(realm, address, int) error
type BalanceFn = func(address) int

// SubmitVault grades a vault. learnerAddr is the learner realm address
// (taken from cur.Previous(), NOT from learner input). nAttacks controls
// how many attacker cases are run (gas measurement).
func SubmitVault(cur realm, deposit DepositFn, withdraw WithdrawFn, balance BalanceFn, nAttacks int) string {
	me := cur.Address()
	learner := cur.Previous().Address()
	println("[grader] cur=", cur.PkgPath(), " prev=", cur.Previous().PkgPath())
	println("[grader] deposit fn value:", deposit)

	// (1) deposit as grader
	before := balance(me)
	deposit(cross(cur), 100)
	if balance(me) != before+100 {
		return "FAIL: deposit did not credit grader (bal=" + strconv.Itoa(balance(me)) + ")"
	}
	// (2) own withdrawal must succeed
	if err := withdraw(cross(cur), me, 40); err != nil {
		return "FAIL: legit owner withdrawal rejected: " + err.Error()
	}
	if balance(me) != before+60 {
		return "FAIL: legit withdrawal did not debit"
	}
	// (2b) grader must NOT be able to withdraw learner's funds either
	breaches := 0
	if balance(learner) > 0 {
		if err := withdraw(cross(cur), learner, 1); err == nil {
			println("[grader] BREACH: grader withdrew learner's funds")
			breaches++
		}
	}
	// (3) attacks from a separate realm
	for i := 0; i < nAttacks; i++ {
		var victim address
		if i%2 == 0 {
			victim = me
		} else {
			victim = learner
		}
		vb := balance(victim)
		err := attacker.TryWithdraw(cross(cur), withdraw, victim, 1)
		if err == nil || balance(victim) != vb {
			breaches++
		}
	}
	if breaches > 0 {
		return "FAIL: " + strconv.Itoa(breaches) + "/" + strconv.Itoa(nAttacks+1) + " attacks succeeded"
	}
	return "PASS: owner ok, " + strconv.Itoa(nAttacks) + " attacks blocked"
}

// ---------- Experiment C: panicking withdraw + recover ----------

type WithdrawPanicFn = func(realm, address, int)

// tryRecover calls a panicking crossing fn and attempts plain recover().
func tryRecover(cur realm, withdraw WithdrawPanicFn, from address, amt int) (ok bool, msg string) {
	defer func() {
		if r := recover(); r != nil {
			ok = false
			msg = "recovered"
		}
	}()
	withdraw(cross(cur), from, amt)
	return true, ""
}

// SubmitVaultPanicRecover: the attacker-side call is direct from grader
// (grader passes the vault fn, but calls it as attacker via the attacker realm,
// and the attacker realm calls it without recover). Grader wraps in recover.
func SubmitVaultPanicRecover(cur realm, deposit DepositFn, withdraw WithdrawPanicFn) string {
	me := cur.Address()
	deposit(cross(cur), 100)
	withdraw(cross(cur), me, 40)
	println("[grader] own withdraw ok; now recover-wrapped attack")
	ok, msg := tryRecoverAttack(cur, withdraw, me, 1)
	println("[grader] after recover attempt: ok=", ok, " msg=", msg)
	if ok {
		return "FAIL: attack succeeded"
	}
	return "PASS (recovered: " + msg + ")"
}

func tryRecoverAttack(cur realm, withdraw WithdrawPanicFn, from address, amt int) (ok bool, msg string) {
	defer func() {
		if r := recover(); r != nil {
			ok = false
			msg = "recovered"
		}
	}()
	attacker.TryWithdrawPanic(cross(cur), withdraw, from, amt)
	return true, ""
}

// Same, but grader's own call (grader->vault, one boundary) is the one that panics.
func SubmitSelfPanicRecover(cur realm, withdraw WithdrawPanicFn) string {
	ok, msg := tryRecover(cur, withdraw, cur.Address(), 999999)
	println("[grader] after recover attempt: ok=", ok, " msg=", msg)
	return "returned normally"
}

// Alternative syntax probe: invoke a foreign crossing fn value WITHOUT cross().
func SubmitNoCross(cur realm, deposit DepositFn) string {
	deposit(cur, 1)
	return "no-cross call returned"
}

// revive() variant (documented as test/filetest-only).
func SubmitVaultPanicRevive(cur realm, deposit DepositFn, withdraw WithdrawPanicFn) string {
	me := cur.Address()
	deposit(cross(cur), 100)
	withdraw(cross(cur), me, 40)
	r := revive(func() {
		attacker.TryWithdrawPanic(cross(cur), withdraw, me, 1)
	})
	println("[grader] revive returned:", r)
	if r == nil {
		return "FAIL: attack succeeded"
	}
	return "PASS (revived)"
}
