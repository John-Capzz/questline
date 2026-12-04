// PKGPATH: gno.land/r/spike/run
package run

import "gno.land/r/spike/vaultgood"

func main(cur realm) {
	println("RESULT:", vaultgood.ProveNoCross(cross(cur)))
}

// Error:
// cannot cur-call to external realm function gno.land/r/spike/vaultgood.Deposit from gno.land/r/spike/grader
