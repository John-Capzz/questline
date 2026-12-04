// PKGPATH: gno.land/r/spike/run
package run

import "gno.land/r/spike/cheatrefuse"

func main(cur realm) {
	println("RESULT:", cheatrefuse.ProveRefuse(cross(cur)))
}

// Output:
// [grader] cur= gno.land/r/spike/grader  prev= gno.land/r/spike/cheatrefuse
// [grader] deposit fn value: Deposit
// RESULT: FAIL: legit owner withdrawal rejected: no
