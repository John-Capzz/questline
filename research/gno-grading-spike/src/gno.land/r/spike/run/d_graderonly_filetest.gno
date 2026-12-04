// PKGPATH: gno.land/r/spike/run
package run

import "gno.land/r/spike/cheatrefuse"

func main(cur realm) {
	println("RESULT:", cheatrefuse.ProveGraderOnly(cross(cur)))
}

// Output:
// [grader] cur= gno.land/r/spike/grader  prev= gno.land/r/spike/cheatrefuse
// [grader] deposit fn value: Deposit
// [grader] BREACH: grader withdrew learner's funds
// RESULT: FAIL: 1/5 attacks succeeded
