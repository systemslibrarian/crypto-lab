"""Proposal only. Existing one-cut Card Trick game; Bob's bit is fixed to 0."""


def adversary(oracle) -> int:
    observation = oracle.reveal(None)
    # observation['row'] is five H/S characters.
    # observation['cut_weights'] gives the public weights for left cuts 0..4.
    # Return your guess for Alice's bit. This baseline always guesses 0.
    return 0
