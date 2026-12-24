# New Further reading entries for 14 labs (prepared 2026-12-24, for the publishing session)

These labs' pages were being changed by another session, so there are no patches here: one JSON file per lab holds only the new
records. Fields: `currentList` (the lab's list as found at `base`, in order and where it is defined), `newEntries` (src/reading.json
entry format: label, citation, doi, catalogId, checkedUtc, note), `doiVerification` (records for docs/doi-verification.json, with
OpenAlex as metadataSource), `placement` (1-based position in the final list and the entry each follows), `openalex` (title, year
and first author as OpenAlex gives them) and `notes` (tests that pin the reading list, catalog/OpenAlex year differences, and
existing entries that look wrong, which were reported, not removed).

Every new DOI was checked against OpenAlex by the agent that chose it (title, year, first author; the note against the abstract
where OpenAlex has one) and re-checked by an independent script: all 46 DOIs resolve and every title matches its citation.
Expected year differences, where the citation keeps the original or print year and OpenAlex gives a reprint or online-first date:
dkg-gate (Pedersen 1991 x2, Gennaro J. Cryptology 2007), ot-gate (Brassard 1986), dedup-vault (Douceur ICDCS 2002), drift-key
(Delvaux TCAD 2015). Labs were left short rather than padded.

lab | base | new entries | DOI and final position
--- | --- | --- | ---
corrupted-oracle | 15f0c19 | 3 | 10.1007/978-3-662-49301-4_17 at 2; 10.1145/2976749.2978395 at 3; 10.1007/978-3-662-46800-5_5 at 4
covert-channel-studio | 8d40a2b | 3 | 10.1145/362375.362389 at 1; 10.1145/1315245.1315284 at 4; 10.1007/10719724_5 at 7
dedup-vault | 3ef0e8e | 3 | 10.1109/ICDCS.2002.1022312 at 1; 10.1007/11761679_23 at 4; 10.1109/MSP.2010.187 at 5
dkg-gate | 7d6013c | 4 | 10.1109/sfcs.1987.4 at 1; 10.1007/3-540-46416-6_47 at 2; 10.1007/3-540-46766-1_9 at 3; 10.1007/s00145-006-0347-3 at 4
drbg-arena | f695072 | 3 | 10.1007/3-540-69710-1_12 at 1; 10.1145/1609956.1609966 at 2; 10.1109/sp40000.2020.00046 at 4
drift-key | f88a623 | 4 | 10.1145/319709.319714 at 1; 10.1007/978-3-662-48324-4_26 at 3; 10.1145/1030083.1030096 at 4; 10.1109/tcad.2014.2370531 at 7
enigma-forge | 8ff20c5 | 3 | 10.1080/0161-110291890731 at 1; 10.1080/0161-119991887793 at 6; 10.1080/0161-119591883773 at 8
entropy-collapse | c61cdfd | 3 | 10.1145/3133956.3133974 at 2; 10.1109/sp.2014.42 at 4; 10.1145/2508859.2516653 at 7
export-grade | 8392414 | 3 | 10.46586/tosc.v2025.i1.309-327 at 2; 10.1007/978-3-642-03356-8_14 at 7; 10.1007/978-3-031-22301-3_1 at 8
hidden-bit | f52d1c1 | 3 | 10.1016/0022-0000(84)90070-9 at 1; 10.1145/996943.996945 at 2; 10.1007/bfb0055716 at 3
lwe-hints | 784d8e9 | 5 | 10.1145/1568318.1568324 at 1; 10.1109/sp63933.2026.00239 at 2; 10.1007/978-3-030-56880-1_12 at 3; 10.1007/978-981-99-8730-6_4 at 4; 10.23919/date54114.2022.9774724 at 5
oram-vault | 97e95d7 | 3 | 10.1007/978-3-030-77883-5_12 at 6; 10.1007/978-3-319-45744-4_17 at 7; 10.1109/tifs.2022.3155274 at 8
ot-gate | e3bcc75 | 3 | 10.1007/3-540-47721-7_17 at 3; 10.1109/csf.2019.00013 at 5; 10.1007/978-3-662-47989-6_35 at 6
shadow-vault | 9d53278 | 3 | 10.1145/2660267.2660313 at 2; 10.1145/3576915.3623126 at 4; 10.56553/popets-2024-0123 at 5

Total: 46 new papers across 14 labs.
