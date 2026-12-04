// PKGPATH: gno.land/r/qlns/run
// The unfixed starter app fails Quest 3 at the double-vote step.
package run

import (
	"testing"

	poll "gno.land/r/g1jg8mtutu9khhfwc4nxmuhcpftf0pajdhfvsqf5/poll"
	"gno.land/r/qlns/pollref"
	"gno.land/r/qlns/questline"
)

const learner = address("g1jg8mtutu9khhfwc4nxmuhcpftf0pajdhfvsqf5")

func main(cur realm) {
	testing.SetRealm(testing.NewUserRealm(learner))
	pollref.Vote(cross(cur), 0)
	questline.CompleteExplore(cross(cur))
	println("register:", poll.Register(cross(cur)))
	println(poll.Prove(cross(cur)))
	println(questline.Progress(learner))
}

// Output:
// register: undefined
// FAIL
// ok   CreatePoll made poll 0
// ok   vote for a missing option refused
// ok   first vote accepted
// FAIL the same address voted twice
//
// {"explored":true,"realm":"gno.land/r/g1jg8mtutu9khhfwc4nxmuhcpftf0pajdhfvsqf5/poll","verified":false,"verifiedAt":0,"lastResult":"failed: the same address voted twice","checks":1}
