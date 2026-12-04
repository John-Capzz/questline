// PKGPATH: gno.land/r/spike/run
package run

import "gno.land/r/spike/learner1"

func main(cur realm) {
	println("RESULT:", learner1.Prove(cross(cur)))
}

// Output:
// RESULT: PASS (caller=gno.land/r/spike/learner1)
