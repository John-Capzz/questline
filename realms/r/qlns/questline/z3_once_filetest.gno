// PKGPATH: gno.land/r/qlns/run
// A wrong fix (only one vote per poll, from anyone) is caught by the
// second-voter step.
package run

import (
	"testing"

	poll "gno.land/r/g1jg8mtutu9khhfwc4nxmuhcpftf0pajdhfvsqf5/pollonce"
	"gno.land/r/qlns/pollref"
	"gno.land/r/qlns/questline"
)

const learner = address("g1jg8mtutu9khhfwc4nxmuhcpftf0pajdhfvsqf5")

func main(cur realm) {
	testing.SetRealm(testing.NewUserRealm(learner))
	pollref.Vote(cross(cur), 0)
	questline.CompleteExplore(cross(cur))
	poll.Register(cross(cur))
	println(poll.Prove(cross(cur)))
}

// Output:
// FAIL
// ok   CreatePoll made poll 0
// ok   vote for a missing option refused
// ok   first vote accepted
// ok   second vote from the same address refused
// FAIL a different address could not vote: already voted
