def adversary(oracle) -> int:
    reply = oracle.challenge(None)
    # Equal-prior adjacent-count likelihood-ratio rule for discrete Laplace.
    return int(reply['value'] >= reply['candidates'][1])
