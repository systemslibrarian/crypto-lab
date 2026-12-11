import { createHash, webcrypto } from 'node:crypto';
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import evidence from './independent-fixed-evidence.json';
import * as oaep from './rsa-educational/snapshot/src/rsa/oaep';
import * as keygen from './rsa-educational/snapshot/src/rsa/keygen';
import { createRsaChallenge } from './rsa-educational/snapshot/src/rsa/ind-challenge';
import { createSenderChallenge, type CoalitionMode } from './dc-net/snapshot/src/dcnet/sender-challenge';

// Test-only entropy and key injection. No encryption, oracle, result-checker,
// message encoder or DC-net XOR implementation is replaced.
const bytes = (hex: string) => Uint8Array.from(Buffer.from(hex, 'hex'));
function scripted(...chunks: Uint8Array[]) {
  return {
    randomBytes(n: number) {
      const out = chunks.shift();
      if (!out || out.length !== n) throw new Error(`Scripted entropy expected ${n} bytes`);
      return out;
    },
    done() { expect(chunks).toHaveLength(0); },
  };
}

// Reference RSAES-OAEP decoder, independent of the lab's WebCrypto decryptor.
// RSA private operation uses BigInt arithmetic; MGF1 uses Node's SHA-256.
function modPow(base: bigint, exponent: bigint, modulus: bigint) {
  let answer = 1n;
  for (; exponent > 0n; exponent >>= 1n, base = base * base % modulus) {
    if (exponent & 1n) answer = answer * base % modulus;
  }
  return answer;
}
function mgf1(seed: Uint8Array, length: number) {
  const chunks: Buffer[] = [];
  for (let counter = 0; chunks.length * 32 < length; counter += 1) {
    const c = Buffer.alloc(4); c.writeUInt32BE(counter);
    chunks.push(createHash('sha256').update(seed).update(c).digest());
  }
  return Buffer.concat(chunks).subarray(0, length);
}
function xor(a: Uint8Array, b: Uint8Array) {
  if (a.length !== b.length) throw new Error('Reference XOR length mismatch');
  return Uint8Array.from(a, (x, i) => x ^ b[i]!);
}
function referenceOaepDecode(ciphertext: string): string {
  const f = evidence.rsa.oaep;
  const n = BigInt('0x' + f.nHex), d = BigInt('0x' + f.dHex), c = BigInt('0x' + ciphertext);
  expect(ciphertext).toMatch(/^[0-9a-f]{512}$/);
  expect(c < n).toBe(true);
  const encoded = bytes(modPow(c, d, n).toString(16).padStart(512, '0'));
  expect(encoded[0]).toBe(0);
  const maskedSeed = encoded.slice(1, 33), maskedDb = encoded.slice(33);
  const seed = xor(maskedSeed, mgf1(maskedDb, 32));
  const db = xor(maskedDb, mgf1(seed, 223));
  expect(Buffer.from(db.slice(0, 32)).toString('hex'))
    .toBe(createHash('sha256').update('').digest('hex'));
  let separator = 32;
  while (separator < db.length && db[separator] === 0) separator += 1;
  expect(db[separator]).toBe(1);
  return new TextDecoder('utf-8', { fatal: true }).decode(db.slice(separator + 1));
}

beforeAll(() => { vi.stubGlobal('crypto', webcrypto); });
afterEach(() => { vi.restoreAllMocks(); });
afterAll(() => { vi.unstubAllGlobals(); });

describe('actual RSA public interfaces, independently derived messages and keys', () => {
  it('reference OAEP decoder checks the fixed-seed Python RSA/SHA-256 fixture', () => {
    expect(referenceOaepDecode(evidence.rsa.oaep.referenceCiphertext))
      .toBe(evidence.rsa.oaep.referenceMessage);
  });
  for (const bit of [0, 1] as const) {
    it(`textbook public key, chosen encryption and challenge world ${bit}`, async () => {
      const f = evidence.rsa.textbook;
      const n = BigInt('0x' + f.n), e = BigInt('0x' + f.e), d = BigInt('0x' + f.d);
      vi.spyOn(keygen, 'randomKeypair').mockReturnValue({
        pub: { n, e }, priv: { n, d }, p: BigInt('0x' + f.p), q: BigInt('0x' + f.q), phi: BigInt('0x' + f.phi),
      });
      const rng = scripted(Uint8Array.of(bit));
      const game = await createRsaChallenge('textbook', rng); rng.done();
      expect(await game.oracles.publicKey(null)).toEqual({ n: f.n, e: f.e });
      expect(await game.oracles.encrypt('YES')).toBe(f.messages.YES.ciphertext);
      expect(await game.oracles.encrypt('NO')).toBe(f.messages.NO.ciphertext);
      expect(await game.oracles.challenge({ m0: 'YES', m1: 'NO' }))
        .toEqual({ ciphertext: bit === 0 ? f.messages.YES.ciphertext : f.messages.NO.ciphertext });
      expect(game.finish(bit).won).toBe(true);
    });
    it(`OAEP public JWK, chosen plaintext and actual challenge plaintext in world ${bit}`, async () => {
      const f = evidence.rsa.oaep;
      const algorithm = { name: 'RSA-OAEP', hash: 'SHA-256' };
      const publicKey = await crypto.subtle.importKey('jwk', f.publicJwk, algorithm, true, ['encrypt']);
      const privateKey = await crypto.subtle.importKey('jwk', f.privateJwk, algorithm, false, ['decrypt']);
      vi.spyOn(oaep, 'generateOaepKey').mockResolvedValue({ publicKey, privateKey });
      const rng = scripted(Uint8Array.of(bit));
      const game = await createRsaChallenge('oaep', rng); rng.done();
      expect(await game.oracles.publicKey(null))
        .toEqual({ kty: 'RSA', alg: 'RSA-OAEP-256', n: f.publicJwk.n, e: f.publicJwk.e });
      const chosen = await game.oracles.encrypt('A') as string;
      expect(referenceOaepDecode(chosen)).toBe('A');
      const challenge = await game.oracles.challenge({ m0: 'YES', m1: 'NO' }) as { ciphertext: string };
      expect(referenceOaepDecode(challenge.ciphertext)).toBe(bit === 0 ? 'YES' : 'NO');
      expect(game.finish(bit).won).toBe(true);
    });
  }
});

describe('actual DC-net view interface, independent full bytewise five-cycle fixtures', () => {
  for (const mode of ['observer', 'isolating', 'path'] as CoalitionMode[]) {
    for (const bit of [0, 1] as const) {
      it(`${mode} world ${bit}`, async () => {
        const f = evidence.dcnet;
        const rng = scripted(Uint8Array.of(bit), bytes(f.payload), ...Object.values(f.masks).map(bytes));
        const game = await createSenderChallenge(mode, rng); rng.done();
        expect(await game.oracles.view(null)).toEqual({
          coalition: f.coalitions[mode], candidates: ['C', 'E'], edges: f.edges,
          broadcasts: f.worlds[bit], aggregate: f.payload,
          knownMasks: Object.fromEntries(f.knownEdges[mode].map(edge => [edge, f.masks[edge as keyof typeof f.masks]])),
        });
        expect(game.finish(bit).won).toBe(true);
      });
    }
  }
});
