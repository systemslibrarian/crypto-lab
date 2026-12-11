"""Larger total => lower acceptance probability for equal-size geometric samples."""


def adversary(oracle) -> int:
    populations = oracle.populations(None)
    total_a = sum(populations['a'])
    total_b = sum(populations['b'])
    # Tie convention is public and fixed. Success is probabilistic, not 100%.
    return 0 if total_a >= total_b else 1
