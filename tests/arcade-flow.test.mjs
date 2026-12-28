import test from 'node:test';
import assert from 'node:assert/strict';
class MiniElement {
 constructor(id='',tag='div'){this.id=id;this.tagName=tag.toUpperCase();this.children=[];this.listeners={};this.attrs={};this.dataset={};this.style={};this.hidden=false;this.disabled=false;this.textContent='';this.className='';}
 append(...nodes){this.children.push(...nodes);}
 replaceChildren(...nodes){this.children=[...nodes];}
 addEventListener(event,callback){(this.listeners[event]??=[]).push(callback);}
 setAttribute(name,value){this.attrs[name]=String(value);}
 querySelectorAll(selector){const all=this.children.flatMap(x=>[x,...x.querySelectorAll(selector)]);return all.filter(x=>x.tagName===selector.toUpperCase());}
 async click(){if(this.disabled||this.hidden)throw new Error(`Disabled control ${this.id||this.textContent}`);for(const f of this.listeners.click||[])await f();await new Promise(r=>setTimeout(r,15));}
}
function newDom(){const map=new Map();const document={getElementById(id){if(!map.has(id))map.set(id,new MiniElement(id));return map.get(id);},createElement(tag){return new MiniElement('',tag);}};globalThis.document=document;return document.getElementById.bind(document);}
async function waitFor(pred,detail){const start=Date.now();while(Date.now()-start<1500){if(pred())return;await new Promise(r=>setTimeout(r,20));}throw Error(`Timeout waiting ${detail}`);}
async function clickButtonByTitle(panel,title){const btn=panel.children.find(e=>e.textContent===title);assert.ok(btn,`Missing ${title} in ${panel.id}`);await btn.click();}
test('Mental Poker can complete 5-card match and cryptographic audit',async()=>{
 const el=newDom();await import('../games/mental-poker/game.mjs');await waitFor(()=>el('bot-commit').textContent.length===64 && el('seal').textContent.includes('Lock my seed'),'seed');
 assert.equal(el('bot-commit').textContent.length,64);await el('seal').click();
 await waitFor(()=>el('hand').children.length===5,'deal');assert.equal(el('user-commit').textContent.length,64);
 for(let i=0;i<5;i++){
  await el('hand').children[0].click();await waitFor(()=>el('hand').children.length===4-i||i===4,'cards played');
  if(i===3)assert.equal(el('rival-count').textContent,'1 card hidden');
 }
 assert.match(el('feedback').textContent,/^(You win!|Rival wins!) .+ The hand is over!/,'the last duel still reports its own result');
 assert.equal(el('audit-panel').hidden,false);await el('verify').click();await waitFor(()=>!el('authentic').disabled,'audit');
 /* The verdict must NOT be readable before the decision. The page instructs the
    player to "check that the revealed values match the commitment" and pays a
    bonus for catching a forged opening, so printing matches/FAILS here would make
    that bonus a reward for copying an answer the page had already given. This
    assertion is the guard: it previously required the opposite. */
 assert.doesNotMatch(el('deck-check').textContent,/(matches|FAILS|DIFFERS)/);
 /* The revealed seed and nonce have to be on screen, or the instructed check is
    impossible -- they were never rendered at all before. */
 assert.match(el('opened-values').textContent,/^seed [0-9a-f]{48} · nonce [0-9a-f]{32}$/);
 /* Audit the way the player now has to: compare each recomputed digest against
    the commitment published above it. Both sides are checked, because the result
    sentence claims both. */
 const rivalOk=el('reopened-hash').textContent===el('original-hash').textContent;
 const mineOk=el('user-reopened').textContent===el('user-commit-audit').textContent;
 assert.ok(mineOk,"the player's own seal must recompute to its published commitment");
 await el(rivalOk?'authentic':'forged').click();
 assert.equal(el('bonus').textContent,'+5'); assert.match(el('feedback').textContent,rivalOk?/^Right call! Honest opening verified\./:/^Great catch! Forged opening rejected\./);
 /* And it IS revealed once the judgement is on the record, naming all three parts. */
 assert.match(el('deck-check').textContent,/Rival seal (matches|FAILS) · your seal (matches|FAILS) · reconstructed deck (matches|DIFFERS)\./);
 /* A new game must not show the last game's evidence: the audit asks the player to
    compare digests by eye. */
 await el('replay').click();await waitFor(()=>!el('seal').hidden,'new game');
 assert.equal(el('bonus').textContent,'—');assert.equal(el('user-commit').textContent,'Not sealed');
 assert.equal(el('my-play').textContent,'?');assert.equal(el('rival-play').textContent,'?');
 assert.match(el('lesson').textContent,/^Independent committed randomness/);
 await el('seal').click();await waitFor(()=>el('hand').children.length===5,'second deal');
 for(let i=0;i<5;i++)await el('hand').children[0].click();
 assert.equal(el('audit-panel').hidden,false);
 assert.equal(el('opened-values').textContent,'Run the audit to reveal');
 assert.equal(el('user-commit-audit').textContent,el('user-commit').textContent);
 assert.equal(el('user-reopened').textContent,'Run the audit to compute');
});
test('Mental Poker reports the chips that really moved, including the last chip a loss cannot take',async()=>{
 /* A counter instead of the browser RNG, so the deals are the same on every run and
    always reach the one-chip floor. Wagers of 3, 3, 2 and 2 lose down to the floor
    part-way through a wager; wagers of 3, 3 and 3 reach it exactly. */
 let n=0;crypto.getRandomValues=a=>{for(let i=0;i<a.length;i++)a[i]=n++;return a;};
 try{
  const el=newDom();await import('../games/mental-poker/game.mjs?floor');await waitFor(()=>el('seal').textContent.includes('Lock my seed'),'seed');
  const chips=()=>Number(el('chips').textContent),power=b=>['3','4','5','6','7','8','9','10','J','Q','K','A'].indexOf(b.textContent.split(' ')[0]);
  let partial=false,floor=false,last=false;
  for(let game=0;game<20&&!(partial&&floor&&last);game++){
   await el('seal').click();await waitFor(()=>el('hand').children.length===5,'deal');
   for(let i=0;i<5;i++){
    const before=chips(),wager=Math.min(before,i===2&&!partial?2:3);
    await el('wagers').children[wager-1].click();
    await [...el('hand').children].sort((a,b)=>power(a)-power(b))[0].click();
    const change=chips()-before,text=el('feedback').textContent;
    /* The fifth card moves on to the audit message, so only four results stay on screen. */
    if(i===4)continue;
    if(change===0){assert.match(text,/^Rival wins! .* You keep your last chip\.$/);floor=true;}
    else{
     const [,sign,count,noun]=text.match(/ ([+−])(\d+) (chips?)\.$/);
     assert.equal(Number(count)*(sign==='+'?1:-1),change,text);assert.equal(noun,Math.abs(change)===1?'chip':'chips');
     if(change<0&&-change<wager)partial=true;
    }
   }
   await el('verify').click();await waitFor(()=>!el('authentic').disabled,'audit');
   const honest=el('reopened-hash').textContent===el('original-hash').textContent;
   if(chips()===1){
    await el(honest?'forged':'authentic').click();
    assert.match(el('lead').textContent,/^You finished with 1 chip\. /);last=true;
   }else await el(honest?'authentic':'forged').click();
   await el('replay').click();await waitFor(()=>!el('seal').hidden,'new game');
  }
  assert.deepEqual({partial,floor,last},{partial:true,floor:true,last:true},'the deals must reach every case');
 }finally{delete crypto.getRandomValues;}
});
test('Coin Flip six cases can be verified and properly classified',async()=>{
 const el=newDom();await import('../games/coin-flip-challenge/game.mjs');await waitFor(()=>el('lock').disabled===true&&el('seal').textContent.length===64,'ready');
 const done=()=>[1,2,3,4].filter(n=>el(`step-${n}`).className==='done');
 for(let i=0;i<6;i++){
   assert.deepEqual(done(),[1]);
   if(!el('probes').hidden){await el('probe-h').click();await el('probe-t').click();}
   await el('bits').children[0].click();await el('lock').click();assert.deepEqual(done(),[1,2]);
   await el('reveal').click();const opened=!el('open-info').textContent.startsWith('NO OPENING');assert.deepEqual(done(),opened?[1,2,3]:[1,2]);
   await el('check').click();
   await waitFor(()=>el('verdicts').children.length===4,'verdict');
   assert.deepEqual(done(),opened?[1,2,3,4]:[1,2]);
   const kind=!el('probes').hidden?'leaky':el('leak-note').textContent.includes('LEAK ALERT')?'leaky':el('open-info').textContent.includes('No revealed')?'aborted':el('computed').textContent!==el('seal').textContent?'forged':'honest';
   const btn=el('verdicts').children.find(b=>b.textContent.toLowerCase().includes(({honest:'fair',forged:'forged',aborted:'aborted',leaky:'leaky'})[kind]));
   assert.ok(btn);await btn.click();assert.match(el('result-title').textContent,/Correct classification/);
   const word=btn.textContent.split(' ')[0];
   assert.ok(el('feedback').textContent.startsWith(`Case closed: ${word}.`),el('feedback').textContent);
   assert.equal(el('lesson-title').textContent,`${word.toUpperCase()} / Lesson`);
   if(i<5) await el('next').click();
 }
 assert.equal(el('correct').textContent,6);assert.ok(Number(el('score').textContent)>=12);
 assert.equal(el('mission-summary').hidden,false);
 assert.equal(el('summary-list').children.length,6);
 assert.match(el('summary-takeaway').textContent,/6 of 6/);
});
test('Coin Flip names a missed verdict with the word on its button',async()=>{
 const el=newDom();await import('../games/coin-flip-challenge/game.mjs?wrong');await waitFor(()=>el('seal').textContent.length===64&&el('bits').children.length===2,'ready');
 const seen=new Set();
 for(let i=0;i<6;i++){
   const leaky=!el('probes').hidden;
   await el('bits').children[0].click();await el('lock').click();await el('reveal').click();await el('check').click();
   const answer=leaky?'Leaky':el('computed').textContent==='NO OPENING'?'Aborted':el('computed').textContent!==el('seal').textContent?'Forged':'Fair';
   await el('verdicts').children.find(b=>!b.textContent.startsWith(answer)).click();
   assert.equal(el('feedback').textContent,`The answer was ${answer}. Read the lesson, then try again in a new run.`);
   seen.add(answer);if(i<5)await el('next').click();
 }
 assert.equal(seen.size,4);
});
test('The Digital Trade allows safe honest swap, counterfeit refund and ghost timeout',async()=>{
 const el=newDom();await import('../games/the-digital-trade/game.mjs');await waitFor(()=>el('listed-hash').textContent.length===64,'listing');
 const run=async actions=>{for(const x of actions)await clickButtonByTitle(el('actions'),x);};
 const status=()=>el('their-status').textContent;
 await run(['Deposit in escrow']);assert.equal(status(),'Deposit received, not checked yet');assert.equal(el('escrow-status').textContent,'🔐 Holding both items');
 /* Escrow means the depositor can no longer move the item. */
 await run(['Send directly ⚠']);assert.equal(el('result').hidden,true);assert.match(el('feedback').textContent,/already locked/);
 await run(['Verify deposit']);assert.equal(status(),'Deposit matches the listing');assert.match(el('feedback').textContent,/^MATCH! The deposited item has the listed fingerprint\./);
 await run(['Release swap']);assert.equal(el('wins').textContent,1);assert.match(el('result-title').textContent,/SECURED/);
 await el('next').click();await run(['Deposit in escrow','Verify deposit']);assert.equal(status(),'Deposit does not match the listing');
 await run(['Claim refund']);assert.equal(el('wins').textContent,2);
 /* The absent rival looks like every other rival until a deposit is due. Trade 4 hides
    which rival it is, so a different status here would give the answer away. */
 await el('next').click();assert.equal(status(),'Promised, not verified');
 await run(['Deposit in escrow']);assert.equal(status(),'No deposit yet');assert.equal(el('escrow-status').textContent,'🔐 Holding your Fox');
 await run(['Wait one tick','Wait one tick','Claim refund']);assert.equal(el('wins').textContent,3);
 await el('next').click();assert.equal(status(),'Promised, not verified');
 await clickButtonByTitle(el('actions'),'Deposit in escrow');
 if(el('their-status').textContent.includes('No deposit'))await run(['Wait one tick','Wait one tick','Claim refund']);
 else {await run(['Verify deposit']);if(el('match').textContent.startsWith('MATCH:'))await run(['Release swap']);else await run(['Claim refund']);}
 assert.equal(el('wins').textContent,4);
});
test('The Digital Trade says what the player ended up with after a failed trade',async()=>{
 const el=newDom();await import('../games/the-digital-trade/game.mjs?failures');await waitFor(()=>el('listed-hash').textContent.length===64,'listing');
 const run=async actions=>{for(const x of actions)await clickButtonByTitle(el('actions'),x);};
 await run(['Deposit in escrow','Wait one tick','Wait one tick','Claim refund']);
 assert.equal(el('feedback').textContent,'You got your Fox back, but missed a good trade. Try another path.');
 await el('retry').click();await run(['Send directly ⚠']);
 assert.equal(el('feedback').textContent,'You got the Crystal, but only because this rival was honest. Try a safer path.');
 assert.equal(el('their-status').textContent,'Sent to you, by luck');
 await el('retry').click();await run(['Deposit in escrow','Verify deposit','Release swap']);
 await el('next').click();await run(['Send directly ⚠']);
 assert.equal(el('feedback').textContent,'You lost your Fox. Try a safer path.');
 assert.equal(el('their-status').textContent,'Never sent');
});
