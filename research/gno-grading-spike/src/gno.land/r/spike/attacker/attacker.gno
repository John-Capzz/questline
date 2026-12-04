package attacker

// Calls the vault's crossing Withdraw with the ATTACKER realm as caller.
func TryWithdraw(cur realm, w func(realm, address, int) error, from address, amt int) error {
	return w(cross(cur), from, amt)
}

func TryWithdrawPanic(cur realm, w func(realm, address, int), from address, amt int) {
	w(cross(cur), from, amt)
}
