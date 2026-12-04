// PKGPATH: gno.land/r/spike/run
package run

import "gno.land/r/spike/vaultpanic"

func main(cur realm) {
	println("RESULT:", vaultpanic.ProveRevive(cross(cur)))
}

// Output:
// [vaultpanic.Withdraw] prev= gno.land/r/spike/grader  from= g1p3d49xs5tu2tvl2pm4v2rtmm3r5ea94rg8yedr
// [vaultpanic.Withdraw] prev= gno.land/r/spike/attacker  from= g1p3d49xs5tu2tvl2pm4v2rtmm3r5ea94rg8yedr
// [grader] revive returned: unauthorized
// RESULT: PASS (revived)
