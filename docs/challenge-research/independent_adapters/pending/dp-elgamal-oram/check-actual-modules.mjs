/** Bounded existing-module fixtures; independent precomputed expectations.
 * Copies/transpiles immutable TS into this investigation directory only.
 * No production source or cryptographic operation is replaced.
 */
import assert from 'node:assert/strict';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { createHash, webcrypto } from 'node:crypto';
import { stripTypeScriptTypes } from 'node:module';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const root = path.dirname(fileURLToPath(import.meta.url));
const fixtureBytes = await readFile(path.join(root, 'independent-medium-evidence.json'));
const evidence = JSON.parse(fixtureBytes);
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const imports = new Map(), sourceBindings = [];
async function prepare(lab, relative) {
  relative = path.posix.normalize(relative).replace(/\.js$/, '.ts');
  const tag = lab + '/' + relative;
  if (imports.has(tag)) return imports.get(tag);
  const sourcePath = path.join(root, lab, 'snapshot', relative);
  const outputPath = path.join(root, 'runtime', lab, relative.replace(/\.ts$/, '.mjs'));
  imports.set(tag, outputPath);
  const bytes = await readFile(sourcePath);
  const manifest = JSON.parse(await readFile(path.join(root, lab, 'manifest.json'), 'utf8'));
  const owner = manifest.find(x => x.path === relative);
  assert.ok(owner, tag); assert.equal(hash(bytes), owner.sha256, tag);
  let js = stripTypeScriptTypes(bytes.toString(), {mode:'transform', sourceUrl:tag});
  for (const match of [...js.matchAll(/\bfrom\s+['"]([^'"]+)['"]/g)]) {
    const specifier = match[1];
    assert.ok(specifier.startsWith('.'), 'Unexpected external dependency: ' + specifier);
    const dep = path.posix.join(path.posix.dirname(relative), specifier.replace(/\.js$/, '.ts') + (/\.(?:ts|js)$/.test(specifier) ? '' : '.ts'));
    await prepare(lab, dep);
    const replacement = specifier.replace(/\.(?:ts|js)$/, '') + '.mjs';
    js = js.replaceAll("'" + specifier + "'", "'" + replacement + "'").replaceAll('"' + specifier + '"', '"' + replacement + '"');
  }
  await mkdir(path.dirname(outputPath), {recursive:true}); await writeFile(outputPath, js);
  sourceBindings.push({lab,commit:owner.commit,path:relative,source_sha256:owner.sha256,transpiled_sha256:hash(js)});
  return outputPath;
}
async function module(lab, file) { return import(pathToFileURL(await prepare(lab,file)).href); }
function tape(values) {
  const words = [...values];
  return {nextUint32() {assert.ok(words.length > 0, 'Entropy tape exhausted'); return words.shift();},done(){assert.equal(words.length,0,'Entropy tape not consumed');}};
}
const result = {
  scope:'Existing-module checks only. No new Challenge adapter, production browser, full suite, simulation or release gate.',
  fixture_sha256:hash(fixtureBytes), node_version:process.version,
  copy_rules:'Node stripTypeScriptTypes(mode=transform); replace relative import suffixes with .mjs. All original source SHA-256 hashes verified first. No executable statement edits.',
  dp:[], elgamal:[], oram:[],
};
const mechanism = await module('dp-noise','src/dp/mechanism.ts');
const rng = await module('dp-noise','src/dp/rng.ts');
const spec = {kind:'discrete-laplace',eps:{n:1n,d:1n},delta:0,sensitivity:1,gridSteps:1};
for (const f of evidence.dp.release_cases) {
  const random = tape(f.uint32_tape), release = mechanism.release(random,spec,f.true_count);
  random.done(); assert.equal(release.noise,f.noise); assert.equal(release.value,f.expected_release);
  assert.equal(Number(release.value>=6),f.threshold_guess); assert.equal(Number(release.value>=6)===f.bit,f.threshold_won);
  result.dp.push({bit:f.bit,noise:f.noise,value:release.value,threshold_won:f.threshold_won,pass:true});
}
{
  const f=evidence.dp.uniform_below_rejection, random=tape(f.uint32_tape);
  assert.equal(Number(rng.uniformBelow(random,BigInt(f.n))),f.expected);random.done();
  result.dp.push({case:'uniformBelow rejects the incomplete top residue',pass:true});
}
const originalCrypto = Object.getOwnPropertyDescriptor(globalThis,'crypto');
const originalCryptoKey = Object.getOwnPropertyDescriptor(globalThis,'CryptoKey');
const NodeCryptoKey = globalThis.CryptoKey ?? (await webcrypto.subtle.importKey('raw',new Uint8Array(32),'AES-GCM',false,['encrypt'])).constructor;
Object.defineProperty(globalThis,'CryptoKey',{configurable:true,value:NodeCryptoKey});
function installEntropy(next) {
  Object.defineProperty(globalThis,'crypto',{configurable:true,value:{subtle:webcrypto.subtle,getRandomValues:next}});
}
try {
  const qr = await module('elgamal-plain','src/qrGame.ts');
  for (const f of evidence.elgamal) {
    const scalars=[f.key,...f.nonces],bits=[...f.bits];
    installEntropy(array => {
      assert.ok(array instanceof Uint8Array);assert.equal(array.length,2);assert.ok(scalars.length>0);
      const n=scalars.shift();array[0]=n>>>8;array[1]=n&255;return array;
    });
    const actual=await qr.runIndCpaGame(f.setting,2n,7n,8,{bit(){assert.ok(bits.length>0);return bits.shift();}});
    assert.equal(bits.length,0);assert.equal(scalars.length,0);assert.equal(actual.wins,f.expected_wins);
    for (let i=0;i<f.rows.length;i++) {
      const row=actual.rows[i], expected=f.rows[i];
      for (const key of ['p','g','y','c1','c2','m0','m1']) assert.equal(String(row[key]),expected[key],f.setting+' '+i+' '+key);
      for (const key of ['truth','guess','correct','roundTrip']) assert.equal(row[key],expected[key],f.setting+' '+i+' '+key);
      result.elgamal.push({setting:f.setting,index:i,bit:row.truth,guess:row.guess,pass:true});
    }
  }
  const client = await module('oram-vault','src/client/oram-client.ts');
  const server = await module('oram-vault','src/server/oram-server.ts');
  for (const f of evidence.oram) {
    const leaves=[...f.initial_leaves,...f.remap_leaves];let prefixes=0;
    installEntropy(array => {
      if (array instanceof Uint32Array) {
        assert.equal(array.length,1);assert.ok(leaves.length>0);array[0]=leaves.shift();return array;
      }
      assert.ok(array instanceof Uint8Array);assert.equal(array.length,8);prefixes++;array.fill(0);return array;
    });
    const vault=await client.initializeORAM(16,4);
    const before=server.getServerStats(), setupEvents=server.getServerView().length;
    for (const block of f.sequence) assert.equal(Buffer.from(await client.read(vault,block)).toString('hex'),f.expected_read_hex);
    const after=server.getServerStats(), events=server.getServerView().slice(setupEvents);
    assert.deepEqual(events,f.expected_events);
    assert.equal(after.totalReads-before.totalReads,f.expected_read_bucket_delta);
    assert.equal(after.totalWrites-before.totalWrites,f.expected_write_bucket_delta);
    assert.equal(leaves.length,0);assert.equal(prefixes,1);
    result.oram.push({name:f.name,logical_reads:f.sequence.length,events:events.length,buckets_per_event:events[0].bucketIds.length,real_WebCrypto_AES_GCM:true,pass:true});
  }
} finally {
  if(originalCrypto)Object.defineProperty(globalThis,'crypto',originalCrypto);else delete globalThis.crypto;
  if(originalCryptoKey)Object.defineProperty(globalThis,'CryptoKey',originalCryptoKey);else delete globalThis.CryptoKey;
}
result.source_bindings=sourceBindings;result.all_passed=true;
await writeFile(path.join(root,'actual-module-results.json'),JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify({all_passed:true,dp_cases:result.dp.length,elgamal_cases:result.elgamal.length,oram_workloads:result.oram.length,source_files:sourceBindings.length,fixture_sha256:result.fixture_sha256}));
