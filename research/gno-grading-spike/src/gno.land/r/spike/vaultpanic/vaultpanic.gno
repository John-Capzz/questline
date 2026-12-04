package vaultpanic

import "gno.land/r/spike/grader"

var ledger = map[address]int{}

func Deposit(cur realm, amt int) {
	ledger[cur.Previous().Address()] += amt
}

// Rejects by panicking.
func Withdraw(cur realm, from address, amt int) {
	caller := cur.Previous().Address()
	println("[vaultpanic.Withdraw] prev=", cur.Previous().PkgPath(), " from=", from)
	if caller != from {
		panic("unauthorized")
	}
	if ledger[from] < amt {
		panic("insufficient funds")
	}
	ledger[from] -= amt
}

func ProveRecover(cur realm) string {
	return grader.SubmitVaultPanicRecover(cross(cur), Deposit, Withdraw)
}

func ProveSelfRecover(cur realm) string {
	return grader.SubmitSelfPanicRecover(cross(cur), Withdraw)
}

func ProveRevive(cur realm) string {
	return grader.SubmitVaultPanicRevive(cross(cur), Deposit, Withdraw)
}
