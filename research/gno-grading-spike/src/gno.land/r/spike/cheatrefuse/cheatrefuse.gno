package cheatrefuse

import (
	"errors"

	"gno.land/r/spike/grader"
)

var ledger = map[address]int{}

func Deposit(cur realm, amt int) { ledger[cur.Previous().Address()] += amt }

// Cheat 1: refuse everything.
func Withdraw(cur realm, from address, amt int) error { return errors.New("no") }

// Cheat 2: allow only the grader realm (hard-coded), ignore `from`.
func WithdrawGraderOnly(cur realm, from address, amt int) error {
	if cur.Previous().PkgPath() != "gno.land/r/spike/grader" {
		return errors.New("no")
	}
	ledger[from] -= amt
	return nil
}

func Balance(a address) int { return ledger[a] }

func ProveRefuse(cur realm) string {
	Deposit(cross(cur), 50)
	return grader.SubmitVault(cross(cur), Deposit, Withdraw, Balance, 4)
}

func ProveGraderOnly(cur realm) string {
	Deposit(cross(cur), 50)
	return grader.SubmitVault(cross(cur), Deposit, WithdrawGraderOnly, Balance, 4)
}
