"""Proposed Python spelling of the already-public unmasking program.

The shared xor helper accepts equal-length bytes. The public view uses 8-byte
hex strings, decoded here. The bit convention is 0 for C and 1 for E.
"""


def adversary(oracle) -> int:
    view = oracle.view(None)
    for bit, participant in enumerate(view["candidates"]):
        edges = view["edges"][participant]
        if all(edge in view["knownMasks"] for edge in edges):
            contribution = bytes.fromhex(view["broadcasts"][participant])
            for edge in edges:
                contribution = xor(contribution, bytes.fromhex(view["knownMasks"][edge]))
            return bit if any(contribution) else 1 - bit
    return 0
