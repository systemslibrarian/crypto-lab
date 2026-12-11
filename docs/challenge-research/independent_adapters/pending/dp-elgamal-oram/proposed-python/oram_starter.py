def adversary(oracle) -> int:
    # Choose distinct read sequences with equal lengths (1..6), IDs 0..15.
    # mode is public: 'address-control' or 'path-oram'.
    # The challenge returns only events [{operation: str, bucket_ids: [int]}].
    # No position map, stash, timestamps, plaintext, or chosen sequence appears.
    reply = oracle.challenge({
        'left': [10, 10, 10, 8, 15, 7],
        'right': [0, 0, 0, 0, 0, 0],
    })
    # TODO: guess which sequence produced this public address transcript.
    return 0
