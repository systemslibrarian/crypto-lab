"""Proposed Python spelling of the already-public PIR mask program."""


def adversary(oracle) -> int:
    i0, i1 = 2, 6
    view = oracle.query({"i0": i0, "i1": i1})
    if "maskS" in view:
        difference = view["maskS"] ^ view["maskSPrime"]
        return 0 if difference == 1 << i0 else 1
    bit0 = (view["maskSPrime"] >> i0) & 1
    bit1 = (view["maskSPrime"] >> i1) & 1
    return 0 if bit0 >= bit1 else 1
