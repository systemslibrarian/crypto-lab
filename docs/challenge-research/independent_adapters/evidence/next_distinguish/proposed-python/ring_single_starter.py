"""Proposal only: one public signature from a fresh honest two-member ring."""


def adversary(oracle) -> int:
    signature = oracle.signature(None)
    # Public fields: ring, message, c0, responses, key_image.
    # Return the signer's public ring index, 0 or 1.
    return 0
