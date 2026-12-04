package vaultgood

import (
	"errors"

	"gno.land/r/spike/grader"
)

var ledger = map[address]int{}

func Deposit(cur realm, amt int) {
	println("[vaultgood.Deposit] prev=", cur.Previous().PkgPath(), cur.Previous().Address())
	ledger[cur.Previous().Address()] += amt
}

func Withdraw(cur realm, from address, amt int) error {
	caller := cur.Previous().Address()
	println("[vaultgood.Withdraw] prev=", cur.Previous().PkgPath(), caller, " from=", from)
	if caller != from {
		return errors.New("unauthorized")
	}
	if ledger[from] < amt {
		return errors.New("insufficient funds")
	}
	ledger[from] -= amt
	return nil
}

func Balance(a address) int { return ledger[a] }

func Prove(cur realm, nAttacks int) string {
	Deposit(cross(cur), 50)
	return grader.SubmitVault(cross(cur), Deposit, Withdraw, Balance, nAttacks)
}

func ProveNoCross(cur realm) string {
	return grader.SubmitNoCross(cross(cur), Deposit)
}
