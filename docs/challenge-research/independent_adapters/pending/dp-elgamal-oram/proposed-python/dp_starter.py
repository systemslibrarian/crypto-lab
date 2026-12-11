def adversary(oracle) -> int:
    # One call. The public candidates are 5 (bit 0) and 6 (bit 1).
    # reply has value: int, candidates: [5, 6],
    # and epsilon: {numerator: int, denominator: int}.
    reply = oracle.challenge(None)
    # TODO: use the released count to guess the hidden candidate.
    return 0
