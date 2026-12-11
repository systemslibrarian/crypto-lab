def adversary(oracle) -> int:
    # One public ciphertext challenge. p,g,y,c1,c2,m0,m1 are fixed-width
    # big-endian bytes: two bytes for toy, 256 for RFC3526 Group 14.
    # mode is 'A', 'B' or 'C'; the mode is public, the selected message is not.
    reply = oracle.challenge(None)
    # TODO: compare a public property of the ciphertext and candidate messages.
    return 0
