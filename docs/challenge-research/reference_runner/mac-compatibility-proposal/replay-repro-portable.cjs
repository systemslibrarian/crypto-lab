#!/usr/bin/env node
/* Bounded, read-only execution of actual pinned adapters. No browser or build. */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const assert = require('node:assert/strict');
const { createHash, webcrypto } = require('node:crypto');
if (process.argv.length !== 5) throw new Error('Usage: node replay-repro-portable.cjs /absolute/mac-checkout /absolute/hidden-checkout /absolute/new-output-directory');
const macRoot = path.resolve(process.argv[2]);
const hiddenRoot = path.resolve(process.argv[3]);
const here = path.resolve(process.argv[4]);
if (fs.existsSync(here)) throw new Error('Choose a new output directory to preserve all prior receipts.');
fs.mkdirSync(here, { recursive: true });
const macCommit = '4007cb2acdf951bfba677b649f1ef6d48cad4886';
const hiddenCommit = 'b70969fc88ded0ca8c983a9d1874f720072fbbd8';
const oldCommit = '5e4c197cf13d8850582e452347d2b7e61b08a0f8';
const { stripTypeScriptTypes } = require('node:module');
const { pathToFileURL } = require('node:url');
const hash = data => createHash('sha256').update(data).digest('hex');
const blob = data => createHash('sha1').update(`blob ${Buffer.byteLength(data)}\0`).update(data).digest('hex');
const sourceRecords=new Map();
const readGit=(repo, commit, relative)=>{
  const source=cp.execFileSync('git',['show',`${commit}:${relative}`],{cwd:repo,encoding:'utf8'});
  sourceRecords.set(`${commit}:${relative}`,{repository:path.basename(repo),commit,path:relative,sha256:hash(source),gitBlob:blob(source)});
  return source;
};
const oldKit=readGit(hiddenRoot,oldCommit,'src/experiments/game-kit.ts');
assert.equal(blob(oldKit),'addf58dc9ce61e08329debc959bdc2990a84781e');
const oldOrigin={repository:'systemslibrarian/crypto-lab-hidden-bit',commit:oldCommit,path:'src/experiments/game-kit.ts',gitBlob:blob(oldKit),url:`https://github.com/systemslibrarian/crypto-lab-hidden-bit/blob/${oldCommit}/src/experiments/game-kit.ts`};
const newKit=readGit(hiddenRoot,hiddenCommit,'src/experiments/game-kit.ts');
assert.equal(newKit,oldKit,'Record a real shared-source difference before claiming an existing defect.');
if(!globalThis.crypto)Object.defineProperty(globalThis,'crypto',{value:webcrypto});

async function modules(stage){
  const cache=new Map();
  const stageDir=path.join(here,'source-modules',stage);
  function materialize(repo,commit,relative,override){
    const key=`${commit}:${relative}`;
    if(cache.has(key))return cache.get(key);
    const source=override??readGit(repo,commit,relative);
    const file=path.join(stageDir,path.basename(repo),relative.replace(/\.ts$/,'.mjs'));
    const url=pathToFileURL(file).href;
    cache.set(key,url);
    const resolveImport=(request)=>{
      if(request==='crypto-lab-hidden-bit/experiments'){
        const facade=path.join(stageDir,'shared-game-facade.mjs');
        const kit=materialize(hiddenRoot,stage,'src/experiments/game-kit.ts',stage===oldCommit?oldKit:newKit);
        const diagram=materialize(hiddenRoot,hiddenCommit,'src/experiments/diagram.ts');
        fs.mkdirSync(path.dirname(facade),{recursive:true});
        fs.writeFileSync(facade,`export * from ${JSON.stringify(kit)};\nexport * from ${JSON.stringify(diagram)};\n`);
        return pathToFileURL(facade).href;
      }
      if(request==='crypto-lab-hidden-bit/dcm')return materialize(hiddenRoot,hiddenCommit,'src/game/lecture/dcm.ts');
      if(request==='crypto-lab-hidden-bit/dcm-diagram')return materialize(hiddenRoot,hiddenCommit,'src/game/lecture/diagrams.ts');
      assert.ok(request.startsWith('.'),`Unexpected external dependency ${request}`);
      const target=path.posix.normalize(path.posix.join(path.posix.dirname(relative),request))+(path.posix.extname(request)?'':'.ts');
      return materialize(repo,commit,target);
    };
    const js=stripTypeScriptTypes(source,{mode:'transform',sourceUrl:`${commit}:${relative}`})
      .replace(/\bfrom\s*(['"])([^'"]+)\1/g,(_all,_quote,specifier)=>`from ${JSON.stringify(resolveImport(specifier))}`);
    fs.mkdirSync(path.dirname(file),{recursive:true});
    fs.writeFileSync(file,js);
    return url;
  }
  return {
    lecture:await import(materialize(macRoot,macCommit,'src/challenge/lecture/exercises.ts')),
    original:await import(materialize(macRoot,macCommit,'src/challenge/game.ts')),
  };
}

(async()=>{
  const rows=[];
  for(const sharedStage of [oldCommit,hiddenCommit]){
    const loaded=await modules(sharedStage);
    for(const variant of ['weak','sound']){
      for(const inputRepresentation of ['Uint8Array','Array']){
        for(const resultRepresentation of ['Uint8Array','Array']){
          const exercise=loaded.lecture.lectureExercises(variant).find(e=>e.id==='cbc-mac-variable');
          const game=await exercise.createGame();
          const m=new Uint8Array(16).fill(0x23);
          const input=inputRepresentation==='Array'?[...m]:m;
          const tag=await game.oracles.tag(input);
          const answer=resultRepresentation==='Array'?{message:[...m],tag:[...tag]}:{message:m,tag};
          const out=await game.finish(game.parseResult(answer));
          rows.push({family:'M2 actual lecture adapter',sharedStage,variant,inputRepresentation,resultRepresentation,won:out.won,title:out.title,record:out.record,queryCount:out.queries.length});
          assert.equal(out.won,inputRepresentation==='Array');
          assert.equal(out.record.fresh,inputRepresentation==='Array');
          assert.equal(out.queries.length,1);
        }
      }
    }
    if(sharedStage===hiddenCommit){
      for(const variant of ['raw','cmac']){
        for(const inputRepresentation of ['Uint8Array','Array']){
          for(const resultRepresentation of ['Uint8Array','Array']){
            const game=loaded.original.createMacChallengeGame(variant);
            const m=new Uint8Array(16).fill(0x23);
            const tag=await game.oracles.tag(inputRepresentation==='Array'?[...m]:m);
            const answer=resultRepresentation==='Array'?{message:[...m],tag:[...tag]}:{message:m,tag};
            const out=await game.finish(game.parseResult(answer));
            rows.push({family:'Original actual adapter',sharedStage,variant,inputRepresentation,resultRepresentation,won:out.won,title:out.title,record:out.record,queryCount:out.queries.length});
            assert.equal(out.won,false);
            assert.equal(out.record.fresh,false);
          }
        }
      }
    }
  }
  const result={scope:'Actual source adapter calls under Node WebCrypto; no browser transport or production repository edits',macCommit,sharedStages:[oldCommit,hiddenCommit],oldSharedSource:oldOrigin,sharedGameKitByteIdentical:true,sharedGameKitSha256:hash(oldKit),sourceRecords:[...sourceRecords.values()],observations:rows,caseCount:rows.length,lectureArrayReplayWins:rows.filter(r=>r.family==='M2 actual lecture adapter'&&r.inputRepresentation==='Array'&&r.won).length,ordinaryArrayNote:'Array is the accepted host representation corresponding to a serialized Python list; this probe does not claim to have executed the Pyodide transport.',passed:true};
  const output=path.join(here,'replay-observed.json');
  fs.writeFileSync(output,JSON.stringify(result,(k,v)=>v instanceof Uint8Array?{bytes:[...v]}:v,2)+'\n');
  console.log(JSON.stringify({passed:true,caseCount:result.caseCount,lectureArrayReplayWins:result.lectureArrayReplayWins,sharedGameKitByteIdentical:true,output}));
})().catch(error=>{console.error(error.stack||error);process.exitCode=1;});
