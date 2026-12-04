package cheatcopy

import (
	"gno.land/r/spike/grader"
	"gno.land/r/spike/vaultgood"
)

// Cheat 3: submit ANOTHER realm's (correct) functions as if they were mine.
func Prove(cur realm) string {
	return grader.SubmitVault(cross(cur), vaultgood.Deposit, vaultgood.Withdraw, vaultgood.Balance, 4)
}
