'use strict';

// The amended tier is determined by the Challenge win condition, not by risk
// language elsewhere on the page. These small exception sets name the
// non-attack Challenge contracts; every other game row is classified by its
// actual attack type below.
const TIER_B_SEARCH = new Set([
  'bitcoin-wallet', 'corrupted-oracle', 'dkg-gate', 'downgrade-wire',
  'drbg-arena', 'lfsr-forge', 'next-number', 'puf-gate', 'traitor-trace',
  'vrf-gate',
]);
const TIER_B_CONSTRUCT = new Set([
  'chain-of-trust', 'circuit-gate', 'shamir-gate', 'signed-bytes', 'vss-gate',
  'byzantine-broadcast', 'mds-forge',
]);
const COLLISION_OR_PREIMAGE = new Set([
  'aegis-gate', 'hash-hunt', 'hash-zoo', 'lattice-gentle', 'lthash',
  'merkle-proofs', 'merkle-vault', 'salamander', 'world-hashes',
  'timestamp-chain',
]);
const FORGERY_OR_INTEGRITY = new Set([
  'adaptor-gate', 'babel-hash', 'ed25519-forge', 'fold-gate', 'frozen-heart',
  'fte', 'hpke-envelope', 'jevil', 'jwt-forge', 'key-exchange', 'lms-ledger',
  'lms-xmss', 'mac-race', 'mpcith-sign', 'multivariate', 'musig-gate',
  'nonce-guard', 'paillier-gate', 'pairing-gate', 'poly1305-mac',
  'polynomial-forge', 'prime-witness', 'protocol-checker', 'saml-binding',
  'simon-period', 'sm9-forge', 'snark-arena', 'sphincs-ledger', 'stark-tower',
  'stream-ward', 'tesla-broadcast', 'timing-oracle', 'vector-gate',
  'wep-crack', 'zk-proof-lab',
  'oidc-login', 'tuf-update', 'code-design-atlas', 'storage-audit', 'key-evolve',
  'gmw-gate', 'proxy-sign', 'rfid-tag-break',
]);

function classify(row) {
  if (row.mapKind === 'NONE') return { tier: 'C', tierBasis: 'no Challenge' };
  if (row.mapKind === 'SCENARIO' || TIER_B_SEARCH.has(row.id) || TIER_B_CONSTRUCT.has(row.id)) {
    return { tier: 'B', tierBasis: 'other Challenge' };
  }
  if (row.mapKind === 'GAME-DISTINGUISH' || row.id === 'spdz-forge') {
    return { tier: 'A', tierBasis: 'distinguishing attack' };
  }
  if (COLLISION_OR_PREIMAGE.has(row.id)) {
    return { tier: 'A', tierBasis: 'collision / preimage attack' };
  }
  if (FORGERY_OR_INTEGRITY.has(row.id)) {
    return { tier: 'A', tierBasis: 'forgery / integrity attack' };
  }
  return { tier: 'A', tierBasis: 'key / secret recovery' };
}

function tierAReason(row) {
  const { tier, tierBasis } = classify(row);
  if (tier !== 'A') return null;
  const label = {
    'distinguishing attack': 'Distinguishing win',
    'forgery / integrity attack': 'Forgery/integrity win',
    'key / secret recovery': 'Recovery win',
    'collision / preimage attack': 'Collision/preimage win',
  }[tierBasis];
  return `${label}: ${row.successCheck}`;
}

module.exports = {
  TIER_B_SEARCH,
  TIER_B_CONSTRUCT,
  COLLISION_OR_PREIMAGE,
  FORGERY_OR_INTEGRITY,
  classify,
  tierAReason,
};
