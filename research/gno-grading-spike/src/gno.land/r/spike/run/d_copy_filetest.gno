// PKGPATH: gno.land/r/spike/run
package run

import "gno.land/r/spike/cheatcopy"

func main(cur realm) {
	println("RESULT:", cheatcopy.Prove(cross(cur)))
}

// Output:
// [grader] cur= gno.land/r/spike/grader  prev= gno.land/r/spike/cheatcopy
// [grader] deposit fn value: Deposit
// [vaultgood.Deposit] prev= gno.land/r/spike/grader g1p3d49xs5tu2tvl2pm4v2rtmm3r5ea94rg8yedr
// [vaultgood.Withdraw] prev= gno.land/r/spike/grader g1p3d49xs5tu2tvl2pm4v2rtmm3r5ea94rg8yedr  from= g1p3d49xs5tu2tvl2pm4v2rtmm3r5ea94rg8yedr
// [vaultgood.Withdraw] prev= gno.land/r/spike/attacker g12eq26hkuvputmx949j942r2wf2cfmhevqadyhl  from= g1p3d49xs5tu2tvl2pm4v2rtmm3r5ea94rg8yedr
// [vaultgood.Withdraw] prev= gno.land/r/spike/attacker g12eq26hkuvputmx949j942r2wf2cfmhevqadyhl  from= g14lezy4anhl8vg555lzkm5msdqeqfsu9yvwyn8m
// [vaultgood.Withdraw] prev= gno.land/r/spike/attacker g12eq26hkuvputmx949j942r2wf2cfmhevqadyhl  from= g1p3d49xs5tu2tvl2pm4v2rtmm3r5ea94rg8yedr
// [vaultgood.Withdraw] prev= gno.land/r/spike/attacker g12eq26hkuvputmx949j942r2wf2cfmhevqadyhl  from= g14lezy4anhl8vg555lzkm5msdqeqfsu9yvwyn8m
// RESULT: PASS: owner ok, 4 attacks blocked
