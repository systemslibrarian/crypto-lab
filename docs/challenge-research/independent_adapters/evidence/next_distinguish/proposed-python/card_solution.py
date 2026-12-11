"""Independent likelihood comparison from the published layout, not lab output."""


def adversary(oracle) -> int:
    observation = oracle.reveal(None)
    row = observation['row']
    weights = observation['cut_weights']
    # E(a) || H || E(1), because Bob holds 0.
    # E(0)=HS and E(1)=SH, using the lab's left-cut convention.
    layouts = ('HSHSH', 'SHHSH')
    mass = []
    for layout in layouts:
        mass.append(sum(
            weight
            for cut, weight in enumerate(weights)
            if layout[cut:] + layout[:cut] == row
        ))
    return 1 if mass[1] > mass[0] else 0
