"""Proposed Python spelling of the already-public re-encryption program.

Both oracle responses carry fixed-width ciphertext hex. Messages are printable
ASCII strings of 1–3 characters; 0 denotes YES and 1 denotes NO for this pair.
"""


def adversary(oracle) -> int:
    challenge = oracle.challenge({"m0": "YES", "m1": "NO"})
    mine = oracle.encrypt("YES")
    return 0 if challenge["ciphertext"] == mine else 1
