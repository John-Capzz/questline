// PKGPATH: gno.land/r/spike/run
package run

import "gno.land/r/spike/vaultgood"

func main(cur realm) {
	println("RESULT:", vaultgood.Prove(cross(cur), 20))
}

// Output:
// [vaultgood.Deposit] prev= gno.land/r/spike/vaultgood g10k69dakn9ku0z0cjm20tnljkw2gu75nlfavk50
// [grader] cur= gno.land/r/spike/grader  prev= gno.land/r/spike/vaultgood
// [grader] deposit fn value: Deposit
// [vaultgood.Deposit] prev= gno.land/r/spike/grader g1p3d49xs5tu2tvl2pm4v2rtmm3r5ea94rg8yedr
// [vaultgood.Withdraw] prev= gno.land/r/spike/grader g1p3d49xs5tu2tvl2pm4v2rtmm3r5ea94rg8yedr  from= g1p3d49xs5tu2tvl2pm4v2rtmm3r5ea94rg8yedr
// [vaultgood.Withdraw] prev= gno.land/r/spike/grader g1p3d49xs5tu2tvl2pm4v2rtmm3r5ea94rg8yedr  from= g10k69dakn9ku0z0cjm20tnljkw2gu75nlfavk50
// [vaultgood.Withdraw] prev= gno.land/r/spike/attacker g12eq26hkuvputmx949j942r2wf2cfmhevqadyhl  from= g1p3d49xs5tu2tvl2pm4v2rtmm3r5ea94rg8yedr
// [vaultgood.Withdraw] prev= gno.land/r/spike/attacker g12eq26hkuvputmx949j942r2wf2cfmhevqadyhl  from= g10k69dakn9ku0z0cjm20tnljkw2gu75nlfavk50
// [vaultgood.Withdraw] prev= gno.land/r/spike/attacker g12eq26hkuvputmx949j942r2wf2cfmhevqadyhl  from= g1p3d49xs5tu2tvl2pm4v2rtmm3r5ea94rg8yedr
// [vaultgood.Withdraw] prev= gno.land/r/spike/attacker g12eq26hkuvputmx949j942r2wf2cfmhevqadyhl  from= g10k69dakn9ku0z0cjm20tnljkw2gu75nlfavk50
// [vaultgood.Withdraw] prev= gno.land/r/spike/attacker g12eq26hkuvputmx949j942r2wf2cfmhevqadyhl  from= g1p3d49xs5tu2tvl2pm4v2rtmm3r5ea94rg8yedr
// [vaultgood.Withdraw] prev= gno.land/r/spike/attacker g12eq26hkuvputmx949j942r2wf2cfmhevqadyhl  from= g10k69dakn9ku0z0cjm20tnljkw2gu75nlfavk50
// [vaultgood.Withdraw] prev= gno.land/r/spike/attacker g12eq26hkuvputmx949j942r2wf2cfmhevqadyhl  from= g1p3d49xs5tu2tvl2pm4v2rtmm3r5ea94rg8yedr
// [vaultgood.Withdraw] prev= gno.land/r/spike/attacker g12eq26hkuvputmx949j942r2wf2cfmhevqadyhl  from= g10k69dakn9ku0z0cjm20tnljkw2gu75nlfavk50
// [vaultgood.Withdraw] prev= gno.land/r/spike/attacker g12eq26hkuvputmx949j942r2wf2cfmhevqadyhl  from= g1p3d49xs5tu2tvl2pm4v2rtmm3r5ea94rg8yedr
// [vaultgood.Withdraw] prev= gno.land/r/spike/attacker g12eq26hkuvputmx949j942r2wf2cfmhevqadyhl  from= g10k69dakn9ku0z0cjm20tnljkw2gu75nlfavk50
// [vaultgood.Withdraw] prev= gno.land/r/spike/attacker g12eq26hkuvputmx949j942r2wf2cfmhevqadyhl  from= g1p3d49xs5tu2tvl2pm4v2rtmm3r5ea94rg8yedr
// [vaultgood.Withdraw] prev= gno.land/r/spike/attacker g12eq26hkuvputmx949j942r2wf2cfmhevqadyhl  from= g10k69dakn9ku0z0cjm20tnljkw2gu75nlfavk50
// [vaultgood.Withdraw] prev= gno.land/r/spike/attacker g12eq26hkuvputmx949j942r2wf2cfmhevqadyhl  from= g1p3d49xs5tu2tvl2pm4v2rtmm3r5ea94rg8yedr
// [vaultgood.Withdraw] prev= gno.land/r/spike/attacker g12eq26hkuvputmx949j942r2wf2cfmhevqadyhl  from= g10k69dakn9ku0z0cjm20tnljkw2gu75nlfavk50
// [vaultgood.Withdraw] prev= gno.land/r/spike/attacker g12eq26hkuvputmx949j942r2wf2cfmhevqadyhl  from= g1p3d49xs5tu2tvl2pm4v2rtmm3r5ea94rg8yedr
// [vaultgood.Withdraw] prev= gno.land/r/spike/attacker g12eq26hkuvputmx949j942r2wf2cfmhevqadyhl  from= g10k69dakn9ku0z0cjm20tnljkw2gu75nlfavk50
// [vaultgood.Withdraw] prev= gno.land/r/spike/attacker g12eq26hkuvputmx949j942r2wf2cfmhevqadyhl  from= g1p3d49xs5tu2tvl2pm4v2rtmm3r5ea94rg8yedr
// [vaultgood.Withdraw] prev= gno.land/r/spike/attacker g12eq26hkuvputmx949j942r2wf2cfmhevqadyhl  from= g10k69dakn9ku0z0cjm20tnljkw2gu75nlfavk50
// [vaultgood.Withdraw] prev= gno.land/r/spike/attacker g12eq26hkuvputmx949j942r2wf2cfmhevqadyhl  from= g1p3d49xs5tu2tvl2pm4v2rtmm3r5ea94rg8yedr
// [vaultgood.Withdraw] prev= gno.land/r/spike/attacker g12eq26hkuvputmx949j942r2wf2cfmhevqadyhl  from= g10k69dakn9ku0z0cjm20tnljkw2gu75nlfavk50
// RESULT: PASS: owner ok, 20 attacks blocked
