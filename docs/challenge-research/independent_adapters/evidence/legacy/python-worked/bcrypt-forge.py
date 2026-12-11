"""Proposed Python spelling of the already-public dictionary program.

Canonical Recover return: UTF-8 bytes. The mounted adapter must strictly decode
them and delegate to the existing password checker. oracle.hash still accepts str.
This is a symbolic oracle-work budget, not a general-purpose CPU meter.
"""


def recover(oracle) -> bytes:
    info = oracle.info(None)
    count = info["budget"] // info["unitsPerGuess"]
    for word in info["wordlist"][:count]:
        if oracle.hash(word) == info["record"]:
            return word.encode("utf-8")
    return info["wordlist"][0].encode("utf-8")
