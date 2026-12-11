"""A documented baseline, not a claimed successful attack on this profile."""


def adversary(oracle) -> int:
    signature = oracle.signature(None)
    # The fair hidden signer bit makes this constant guess correct half the time.
    # A finite experiment near one half does not prove signer anonymity.
    return 0
