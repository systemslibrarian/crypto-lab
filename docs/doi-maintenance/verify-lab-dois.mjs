import assert from 'node:assert/strict';
import {readFile,writeFile,readdir} from 'node:fs/promises';
import {resolve} from 'node:path';
import {createRequire} from 'node:module';
import {createHash} from 'node:crypto';
const [root,base,output,buildDirectory="dist",toolingRoot=root]=process.argv.slice(2);
assert.ok(root&&base,'Usage: node verify-lab-dois.mjs ROOT BASE [REPORT [BUILD_DIRECTORY [TOOLING_ROOT]]]');
const {chromium}=createRequire(resolve(toolingRoot,'package.json'))('@playwright/test');
const audit=JSON.parse(await readFile(resolve(root,'docs/doi-verification.json'),'utf8'));
const records=audit.records;
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
const html=await readFile(resolve(root,buildDirectory,'index.html'));
const response=await fetch(base,{cache:'no-store'});
assert.equal(response.status,200);
assert.equal(sha(Buffer.from(await response.arrayBuffer())),sha(html),'Published HTML differs from the tested build');
const assets=[...new Set([...html.toString().matchAll(/(?:src|href)="([^"]*\/assets\/[^"]+)"/g)].map(match=>match[1]))];
const assetRoot=assets.find(path=>path.includes('/assets/'));
if(assetRoot){
 const prefix=new URL(assetRoot.slice(0,assetRoot.lastIndexOf('/')+1),base);
 for(const name of await readdir(resolve(root,buildDirectory,'assets'))){
  if(!name.endsWith('.wasm'))continue;
  const wasm=new URL(name,prefix);
  if(!assets.some(path=>new URL(path,base).href===wasm.href))assets.push(wasm.pathname);
 }
}
const matchedAssets=[];
for(const path of assets){
 const remote=await fetch(new URL(path,base),{cache:'no-store'});
 assert.equal(remote.status,200);
 const relative=path.slice(path.indexOf('/assets/')+1);
 const remoteBytes=Buffer.from(await remote.arrayBuffer());
 const localBytes=await readFile(resolve(root,buildDirectory,relative));
 assert.equal(sha(remoteBytes),sha(localBytes),'Asset mismatch: '+path);
 matchedAssets.push({path,sha256:sha(localBytes)});
}
const report={checkedUtc:new Date().toISOString(),url:base,filesMatched:assets.length+1,assets:matchedAssets,htmlSha256:sha(html),doiCount:records.length,widths:[]};
const browser=await chromium.launch({headless:true});
try{
 for(const width of [1280,390,320]){
  const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
  const errors=[];page.on('pageerror',err=>errors.push(err.message));
  await page.goto(base);
  const section=page.locator(audit.sectionSelector??'#further-reading');
  await section.waitFor();
  assert.equal(await section.isVisible(),true);
  assert.equal(await section.evaluate(el=>el.closest('main,details,[hidden]')===null),true);
  const links=await section.locator('a[href^="https://doi.org/"]').evaluateAll(els=>els.map(el=>({href:el.getAttribute('href'),text:el.textContent.trim()})));
  assert.deepEqual(links,records.map(ref=>({href:'https://doi.org/'+ref.doi,text:'doi:'+ref.doi})));
  await section.scrollIntoViewIfNeeded();
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
  assert.deepEqual(errors,[]);
  report.widths.push({width,visible:true,outsideMain:true,noOverflow:true,doiLinksMatch:true});
  await page.close();
 }
}finally{await browser.close();}
if(output)await writeFile(output,JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify(report));
