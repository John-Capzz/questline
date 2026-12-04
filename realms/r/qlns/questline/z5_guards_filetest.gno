// PKGPATH: gno.land/r/qlns/run
// Guard rails: quests can't be skipped or faked, and replacing the app means
// verifying again.
package run

import (
	"testing"

	fixed "gno.land/r/g1jg8mtutu9khhfwc4nxmuhcpftf0pajdhfvsqf5/pollfixed"
	buggy "gno.land/r/g1jg8mtutu9khhfwc4nxmuhcpftf0pajdhfvsqf5/poll"
	"gno.land/r/qlns/pollref"
	"gno.land/r/qlns/questline"
	"gno.land/r/qlns/voterb"
)

const learner = address("g1jg8mtutu9khhfwc4nxmuhcpftf0pajdhfvsqf5")

func main(cur realm) {
	testing.SetRealm(testing.NewUserRealm(learner))

	// Quest 2 before Quest 1.
	println("register early:", fixed.Register(cross(cur)))
	// Prove before registering.
	println(fixed.Prove(cross(cur)))
	// Calling Register / VerifyPoll directly as a user.
	println("register direct:", questline.Register(cross(cur)))
	println(questline.VerifyPoll(cross(cur), fixed.CreatePoll, fixed.Vote, fixed.Tally))
	// Using the second voter directly.
	println("voterb direct:", voterb.CastVote(cross(cur), fixed.Vote, 0, 0))
	// Bad Render paths.
	println(questline.Render("u/not-an-address"))
	println(questline.Render("u/[x](javascript:alert(1))"))

	// Pass with the fixed app, then register the buggy one: verified resets.
	pollref.Vote(cross(cur), 0)
	questline.CompleteExplore(cross(cur))
	fixed.Register(cross(cur))
	fixed.Prove(cross(cur))
	println(questline.Progress(learner))
	buggy.Register(cross(cur))
	println(questline.Progress(learner))
	// The old app can no longer prove for this address.
	println(fixed.Prove(cross(cur)))
}

// Output:
// register early: finish Quest 1 first: vote in the Town Square poll
// FAIL: register this app first (Quest 2)
// register direct: Register must be called by your deployed app, not directly
// FAIL: VerifyPoll must be called by your app's Prove function
// voterb direct: only the questline verifier can use this voter
// # Not found
//
// That isn't a valid address.
// # Not found
//
// That isn't a valid address.
// {"explored":true,"realm":"gno.land/r/g1jg8mtutu9khhfwc4nxmuhcpftf0pajdhfvsqf5/pollfixed","verified":true,"verifiedAt":123,"lastResult":"passed","checks":1}
// {"explored":true,"realm":"gno.land/r/g1jg8mtutu9khhfwc4nxmuhcpftf0pajdhfvsqf5/poll","verified":false,"verifiedAt":0,"lastResult":"","checks":1}
// FAIL: register this app first (Quest 2)
