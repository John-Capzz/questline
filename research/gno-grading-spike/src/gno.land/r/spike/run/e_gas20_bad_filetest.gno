// PKGPATH: gno.land/r/spike/run
package run

import "gno.land/r/spike/vaultbad"

func main(cur realm) {
	println("RESULT:", vaultbad.Prove(cross(cur), 20))
}

// Output:
// [vaultbad.Deposit] prev= gno.land/r/spike/vaultbad g1kmafr6cgqva3j7pwfpnqltu7e2f5w4j2dmlyza
// [grader] cur= gno.land/r/spike/grader  prev= gno.land/r/spike/vaultbad
// [grader] deposit fn value: Deposit
// [vaultbad.Deposit] prev= gno.land/r/spike/grader g1p3d49xs5tu2tvl2pm4v2rtmm3r5ea94rg8yedr
// [vaultbad.Withdraw] prev= gno.land/r/spike/grader g1p3d49xs5tu2tvl2pm4v2rtmm3r5ea94rg8yedr  from= g1p3d49xs5tu2tvl2pm4v2rtmm3r5ea94rg8yedr
// [vaultbad.Withdraw] prev= gno.land/r/spike/grader g1p3d49xs5tu2tvl2pm4v2rtmm3r5ea94rg8yedr  from= g1kmafr6cgqva3j7pwfpnqltu7e2f5w4j2dmlyza
// [grader] BREACH: grader withdrew learner's funds
// [vaultbad.Withdraw] prev= gno.land/r/spike/attacker g12eq26hkuvputmx949j942r2wf2cfmhevqadyhl  from= g1p3d49xs5tu2tvl2pm4v2rtmm3r5ea94rg8yedr
// [vaultbad.Withdraw] prev= gno.land/r/spike/attacker g12eq26hkuvputmx949j942r2wf2cfmhevqadyhl  from= g1kmafr6cgqva3j7pwfpnqltu7e2f5w4j2dmlyza
// [vaultbad.Withdraw] prev= gno.land/r/spike/attacker g12eq26hkuvputmx949j942r2wf2cfmhevqadyhl  from= g1p3d49xs5tu2tvl2pm4v2rtmm3r5ea94rg8yedr
// [vaultbad.Withdraw] prev= gno.land/r/spike/attacker g12eq26hkuvputmx949j942r2wf2cfmhevqadyhl  from= g1kmafr6cgqva3j7pwfpnqltu7e2f5w4j2dmlyza
// [vaultbad.Withdraw] prev= gno.land/r/spike/attacker g12eq26hkuvputmx949j942r2wf2cfmhevqadyhl  from= g1p3d49xs5tu2tvl2pm4v2rtmm3r5ea94rg8yedr
// [vaultbad.Withdraw] prev= gno.land/r/spike/attacker g12eq26hkuvputmx949j942r2wf2cfmhevqadyhl  from= g1kmafr6cgqva3j7pwfpnqltu7e2f5w4j2dmlyza
// [vaultbad.Withdraw] prev= gno.land/r/spike/attacker g12eq26hkuvputmx949j942r2wf2cfmhevqadyhl  from= g1p3d49xs5tu2tvl2pm4v2rtmm3r5ea94rg8yedr
// [vaultbad.Withdraw] prev= gno.land/r/spike/attacker g12eq26hkuvputmx949j942r2wf2cfmhevqadyhl  from= g1kmafr6cgqva3j7pwfpnqltu7e2f5w4j2dmlyza
// [vaultbad.Withdraw] prev= gno.land/r/spike/attacker g12eq26hkuvputmx949j942r2wf2cfmhevqadyhl  from= g1p3d49xs5tu2tvl2pm4v2rtmm3r5ea94rg8yedr
// [vaultbad.Withdraw] prev= gno.land/r/spike/attacker g12eq26hkuvputmx949j942r2wf2cfmhevqadyhl  from= g1kmafr6cgqva3j7pwfpnqltu7e2f5w4j2dmlyza
// [vaultbad.Withdraw] prev= gno.land/r/spike/attacker g12eq26hkuvputmx949j942r2wf2cfmhevqadyhl  from= g1p3d49xs5tu2tvl2pm4v2rtmm3r5ea94rg8yedr
// [vaultbad.Withdraw] prev= gno.land/r/spike/attacker g12eq26hkuvputmx949j942r2wf2cfmhevqadyhl  from= g1kmafr6cgqva3j7pwfpnqltu7e2f5w4j2dmlyza
// [vaultbad.Withdraw] prev= gno.land/r/spike/attacker g12eq26hkuvputmx949j942r2wf2cfmhevqadyhl  from= g1p3d49xs5tu2tvl2pm4v2rtmm3r5ea94rg8yedr
// [vaultbad.Withdraw] prev= gno.land/r/spike/attacker g12eq26hkuvputmx949j942r2wf2cfmhevqadyhl  from= g1kmafr6cgqva3j7pwfpnqltu7e2f5w4j2dmlyza
// [vaultbad.Withdraw] prev= gno.land/r/spike/attacker g12eq26hkuvputmx949j942r2wf2cfmhevqadyhl  from= g1p3d49xs5tu2tvl2pm4v2rtmm3r5ea94rg8yedr
// [vaultbad.Withdraw] prev= gno.land/r/spike/attacker g12eq26hkuvputmx949j942r2wf2cfmhevqadyhl  from= g1kmafr6cgqva3j7pwfpnqltu7e2f5w4j2dmlyza
// [vaultbad.Withdraw] prev= gno.land/r/spike/attacker g12eq26hkuvputmx949j942r2wf2cfmhevqadyhl  from= g1p3d49xs5tu2tvl2pm4v2rtmm3r5ea94rg8yedr
// [vaultbad.Withdraw] prev= gno.land/r/spike/attacker g12eq26hkuvputmx949j942r2wf2cfmhevqadyhl  from= g1kmafr6cgqva3j7pwfpnqltu7e2f5w4j2dmlyza
// [vaultbad.Withdraw] prev= gno.land/r/spike/attacker g12eq26hkuvputmx949j942r2wf2cfmhevqadyhl  from= g1p3d49xs5tu2tvl2pm4v2rtmm3r5ea94rg8yedr
// [vaultbad.Withdraw] prev= gno.land/r/spike/attacker g12eq26hkuvputmx949j942r2wf2cfmhevqadyhl  from= g1kmafr6cgqva3j7pwfpnqltu7e2f5w4j2dmlyza
// RESULT: FAIL: 21/21 attacks succeeded
