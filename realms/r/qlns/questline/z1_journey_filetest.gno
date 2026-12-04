// PKGPATH: gno.land/r/qlns/run
// The full journey with a correctly fixed app: all three quests pass.
package run

import (
	"testing"

	poll "gno.land/r/g1jg8mtutu9khhfwc4nxmuhcpftf0pajdhfvsqf5/pollfixed"
	"gno.land/r/qlns/pollref"
	"gno.land/r/qlns/questline"
)

const learner = address("g1jg8mtutu9khhfwc4nxmuhcpftf0pajdhfvsqf5")

func main(cur realm) {
	testing.SetRealm(testing.NewUserRealm(learner))
	testing.SetHeight(42)

	println("explore before voting:", questline.CompleteExplore(cross(cur)))
	println("vote:", pollref.Vote(cross(cur), 1))
	println("vote again:", pollref.Vote(cross(cur), 2))
	println("explore:", questline.CompleteExplore(cross(cur)))
	println("register:", poll.Register(cross(cur)))
	println(poll.Prove(cross(cur)))
	println(questline.Progress(learner))
	println(questline.Render(""))
	println(questline.Render("u/" + learner.String()))
}

// Output:
// explore before voting: the Town Square poll has no vote from you yet
// vote: undefined
// vote again: this address has already voted
// explore: undefined
// register: undefined
// PASS
// ok   CreatePoll made poll 0
// ok   vote for a missing option refused
// ok   first vote accepted
// ok   second vote from the same address refused
// ok   a different address could vote
// ok   Tally is [1 1]
//
// {"explored":true,"realm":"gno.land/r/g1jg8mtutu9khhfwc4nxmuhcpftf0pajdhfvsqf5/pollfixed","verified":true,"verifiedAt":42,"lastResult":"passed","checks":1}
// # Questline: Community Poll
//
// Build a real poll app on Gno.land, one quest at a time. This realm records progress; only it can mark a quest complete.
//
// Builders who deployed an app: 1. Apps that passed the chain's check: 1.
//
// ## Latest builders
//
// - [g1jg8mtutu9khhfwc4nxmuhcpftf0pajdhfvsqf5](/r/qlns/questline:u/g1jg8mtutu9khhfwc4nxmuhcpftf0pajdhfvsqf5)
//
// # Builder g1jg8mtutu9khhfwc4nxmuhcpftf0pajdhfvsqf5
//
// - Quest 1, Understand: done
// - Quest 2, Build: done ([gno.land/r/g1jg8mtutu9khhfwc4nxmuhcpftf0pajdhfvsqf5/pollfixed](/r/g1jg8mtutu9khhfwc4nxmuhcpftf0pajdhfvsqf5/pollfixed))
// - Quest 3, Verify: done at block 42
