// PKGPATH: gno.land/r/qlns/run
// A fix that panics instead of returning an error aborts the whole check:
// panics can't be caught across realms. The web app explains this to the user.
package run

import (
	"testing"

	poll "gno.land/r/g1jg8mtutu9khhfwc4nxmuhcpftf0pajdhfvsqf5/pollpanic"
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

// Error:
// you have already voted in this poll
