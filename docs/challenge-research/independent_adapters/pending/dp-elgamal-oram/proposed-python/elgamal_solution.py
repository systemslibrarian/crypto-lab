def adversary(oracle) -> int:
    reply = oracle.challenge(None)
    p = int.from_bytes(reply['p'], 'big')
    q = (p - 1) // 2

    def character(encoded):
        value = pow(int.from_bytes(encoded, 'big'), q, p)
        return -1 if value == p - 1 else 1

    chi0, chi1 = character(reply['m0']), character(reply['m1'])
    if chi0 == chi1:
        return 0  # This probe has no message signal after subgroup encoding.
    mask = -1 if character(reply['y']) == character(reply['c1']) == -1 else 1
    observed = character(reply['c2']) * mask
    return int(observed != chi0)
