package learner1

import "gno.land/r/spike/grader"

func Double(x int) int { return x * 2 }

func Prove(cur realm) string {
	return grader.Submit(cross(cur), Double)
}
