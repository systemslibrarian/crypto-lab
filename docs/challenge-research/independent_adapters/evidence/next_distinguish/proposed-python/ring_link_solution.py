"""The existing per-key image is independent of the signed message."""


def adversary(oracle) -> int:
    spends = oracle.spends(None)
    first, second = spends['signatures']
    return 0 if first['key_image'] == second['key_image'] else 1
