"""Proposal only: classify same-signer relation, not a named ring member."""


def adversary(oracle) -> int:
    spends = oracle.spends(None)
    # Two public signatures on different messages, under one fresh ring.
    # Return 0 for the same signer, or 1 for different signers.
    return 0
