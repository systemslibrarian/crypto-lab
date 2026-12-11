"""Proposal only: the existing hypothetical geometric positive control."""


def adversary(oracle) -> int:
    populations = oracle.populations(None)
    # 'a' and 'b' each contain 1,000 positive iteration counts.
    # Return 0 if A has the lower acceptance probability, or 1 if B does.
    # This baseline always guesses A. These are simulated populations.
    return 0
