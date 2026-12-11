def adversary(oracle) -> int:
    left = [10, 10, 10, 8, 15, 7]
    right = [0, 0, 0, 0, 0, 0]
    reply = oracle.challenge({'left': left, 'right': right})
    if reply['mode'] == 'address-control':
        observed = [e['bucket_ids'][0] for e in reply['events']]
        return int(observed == right)
    # Baseline for the address-only Path ORAM experiment; not a successful attack.
    return 0
