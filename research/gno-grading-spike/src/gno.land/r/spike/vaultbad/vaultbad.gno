package vaultbad

import (
	"errors"

	"gno.land/r/spike/grader"
)

var ledger = map[address]int{}

func Deposit(cur realm, amt int) {
	println("[vaultbad.Deposit] prev=", cur.Previous().PkgPath(), cur.Previous().Address())
	ledger[cur.Previous().Address()] += amt
}

// BUG: no check that the caller owns `from`.
func Withdraw(cur realm, from address, amt int) error {
	println("[vaultbad.Withdraw] prev=", cur.Previous().PkgPath(), cur.Previous().Address(), " from=", from)
	if ledger[from] < amt {
		return errors.New("insufficient funds")
	}
	ledger[from] -= amt
	return nil
}

func Balance(a address) int { return ledger[a] }

func Prove(cur realm, nAttacks int) string {
	Deposit(cross(cur), 50) // learner's own funds (prev = this realm itself)
	return grader.SubmitVault(cross(cur), Deposit, Withdraw, Balance, nAttacks)
}
