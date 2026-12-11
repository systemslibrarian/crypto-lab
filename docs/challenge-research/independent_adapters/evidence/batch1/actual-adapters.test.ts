import { describe,expect,it } from 'vitest';
import evidence from './independent-fixed-evidence.json';
import { createKeyChallenge } from './ecdsa-forge/snapshot/src/key-challenge';
import { COUNTER_ATTACK,REUSE_ATTACK } from './ecdsa-forge/snapshot/src/student-challenge';
import { createHidingChallenge } from './commit-gate/snapshot/src/hiding-challenge';
import { createNextChallenge } from './next-number/snapshot/src/challenge/next-output';
import { JAVA_SEARCH_ATTACK } from './next-number/snapshot/src/student-challenge';

const bytes=(h:string)=>Uint8Array.from(Buffer.from(h,'hex'));
function scripted(...chunks:Uint8Array[]){return {randomBytes(n:number){const out=chunks.shift();if(!out||out.length!==n)throw new Error(`Scripted entropy expected ${n} bytes`);return out;}};}
const attack=(src:string)=>new Function(`${src}\nreturn attack;`)();

describe('actual ECDSA public adapters, independently derived constants',()=>{
 for(const [name,f] of Object.entries(evidence.ecdsa.cases)){
  it(name,async()=>{
   const coins=[bytes(f.d)];if('firstNonce' in f)coins.push(bytes(f.firstNonce));
   const game=await createKeyChallenge(f.policy as 'reuse'|'counter'|'rfc6979',scripted(...coins));
   expect(await game.oracles.challenge(null)).toEqual({curve:'secp256k1',n:evidence.ecdsa.order,publicKey:f.publicKey});
   for(const [message,sig] of [[1,f.a],[2,f.b]] as const){
    if('error' in sig){
     await expect(game.oracles.sign(Uint8Array.of(message))).rejects.toThrow(sig.error);
     expect(()=>game.finish(f.d)).toThrow(sig.error);return;
    }
    expect(await game.oracles.sign(Uint8Array.of(message))).toEqual(sig);
   }
   expect(game.finish(f.d).won).toBe(true);
  });
 }
 it('the unchanged counter program loses on a valid zero-determinant transcript',async()=>{
  const f=evidence.ecdsa.cases['counter-zero-determinant'];
  const g=await createKeyChallenge('counter',scripted(bytes(f.d),bytes(f.firstNonce)));
  const answer=await attack(COUNTER_ATTACK)(g.oracles);
  expect(answer).toBe('0');expect(g.finish(answer).won).toBe(false);
 });
 it('the unchanged reuse and counter programs recover the fixed nondegenerate keys',async()=>{
  for(const [policy,src] of [['reuse',REUSE_ATTACK],['counter',COUNTER_ATTACK]] as const){
   const f=evidence.ecdsa.cases[`${policy}-valid`];
   const g=await createKeyChallenge(policy,scripted(bytes(f.d),bytes(f.firstNonce)));
   expect(BigInt('0x'+await attack(src)(g.oracles))).toBe(7n);
  }
 });
 it('the reuse program can accidentally recover a counter-policy key',async()=>{
  const f=evidence.ecdsa.cases['counter-reuse-algebra-accidental-win'];
  const g=await createKeyChallenge('counter',scripted(bytes(f.d),bytes(f.firstNonce)));
  const answer=await attack(REUSE_ATTACK)(g.oracles);
  expect(answer).toBe(f.d);expect(g.finish(answer).won).toBe(true);
 });
});

describe('actual hash commitment adapters, independent hashlib anchors',()=>{
 for(const f of evidence.hashCommitment.fixtures){
  for(const bit of [0,1] as const){
   it(`${f.mode} world ${bit}`,async()=>{
    const g=await createHidingChallenge(f.mode as 'short-salt'|'salted',scripted(Uint8Array.of(bit),bytes(f.salt0),bytes(f.salt1)));
    expect(await g.oracles.challenge({m0:f.m0,m1:f.m1})).toEqual({commitment:bit?f.commitment1:f.commitment0});
    expect(g.finish(bit).won).toBe(true);
   });
  }
 }
 for(const bit of [0,1] as const){
  it(`Pedersen world ${bit}, independent P256 point and zero-blinder boundary`,async()=>{
   const f=evidence.pedersen;
   const g=await createHidingChallenge('pedersen',scripted(Uint8Array.of(bit),new Uint8Array(32),new Uint8Array(32),bytes(f.scalar0),bytes(f.scalar1)));
   expect(await g.oracles.challenge({m0:f.m0,m1:f.m1})).toEqual({commitment:bit?f.commitment1:f.commitment0});
   expect(g.finish(bit).won).toBe(true);
  });
 }
});

describe('actual next-output adapters, independent published/derived anchors',()=>{
 for(const f of evidence.java.fixtures){
  it(`Java seed ${f.seed}`,async()=>{
   const g=await createNextChallenge('java',scripted(bytes(f.seed)));
   expect(await g.oracles.outputs(null)).toEqual({outputs:f.outputs.slice(0,2)});
   expect(g.finish(f.outputs[2]).won).toBe(true);
   const attackGame=await createNextChallenge('java',scripted(bytes(f.seed)));
   expect(await attack(JAVA_SEARCH_ATTACK)(attackGame.oracles)).toBe(f.outputs[2]);
  });
 }
 it('toy state5 gives112,2359,9546',async()=>{
  const g=await createNextChallenge('toy',scripted(Uint8Array.of(0,5)));
  expect(await g.oracles.outputs(null)).toEqual({outputs:[112,2359]});
  expect(g.finish(9546).won).toBe(true);
 });
 it('ChaCha20 starts at counter0, RFC8439 AppendixA.1 vector1',async()=>{
  // Published keystream starts76b8e0ada0f13d90405d6ae5; signed LE int32 conversion only.
  const view=new DataView(bytes('76b8e0ada0f13d90405d6ae5').buffer);
  const words=[0,4,8].map(p=>view.getInt32(p,true));
  const g=await createNextChallenge('chacha',scripted(new Uint8Array(32),new Uint8Array(12)));
  expect(await g.oracles.outputs(null)).toEqual({outputs:words.slice(0,2)});
  expect(g.finish(words[2]).won).toBe(true);
 });
});
