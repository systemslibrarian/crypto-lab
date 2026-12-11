"""Independent finite schedule derivation; reads no repository modules.

This is evidence for the reviewer, not a lab test or a claimed browser run.
The algorithm follows the published left-to-right schedule and page layout.
"""
from pathlib import Path
import json

P=Path(__file__).parent
CALLER,DATA,LOOP,SQUARE,MULTIPLY=0x40f,0x500,0x410,0x411,0x412

def trace(e):
    if e==0:
        return [CALLER,DATA,CALLER]
    # The first loop touch exists even if there are no non-leading bits.
    pages=[CALLER,DATA,LOOP]
    for bit in bin(e)[3:]:
        for operation in ([SQUARE,MULTIPLY] if bit=='1' else [SQUARE]):
            if pages[-1]!=LOOP:
                pages.append(LOOP)
            pages.append(operation)
    pages.append(CALLER)
    return pages

def tokens(pages):
    return ''.join('S' if p==SQUARE else 'M' if p==MULTIPLY else '' for p in pages)

examples=[]
for e in [0,1,2,3,5,6,0xb5]:
    pages=trace(e)
    examples.append({'exponent':str(e),'binary':bin(e)[2:],'fault_pages_hex':[hex(p) for p in pages],'fault_count':len(pages),'sm_tokens':tokens(pages)})

obl=[CALLER,DATA]
for _ in range(64):
    obl += [LOOP,SQUARE,LOOP,MULTIPLY]
obl += [CALLER]

findings={
 'checked_date':'2026-12-10',
 'head':'52551e14f9a4a692d79e12d049d5a31a2cb00e42',
 'method':'Independent Python construction from the explicit page schedule; no repository source executed and no tests/browser activated.',
 'examples':examples,
 'oblivious':{'width':64,'sm_token_count':128,'fault_count':len(obl),'same_for_every_accepted_exponent':True},
 'zero_one_issue':{
  'source_evidence':['src/enclave/modexp.ts: e===0 touches caller and returns before touching loop','src/enclave/modexp.ts: e===1 touches loop and later caller, although the bit loop has zero iterations','src/os/observer.ts: faults contain all pages; tokens() discards caller, data and loop','src/attack/recover.ts: t.length===0 && complete returns kind empty and says the trace cannot distinguish 0 and 1'],
  'deduction':'The full observation and its fault count distinguish 0 from 1: 3 vs 4 faults, with loop page 0x410 only for 1. Only the S/M projection is identical.',
  'pinned_expectations':['src/enclave/enclave.test.ts: recover(leaky.observation).kind is empty for zero','e2e/claims.spec.ts: exponent zero recovery contains nothing more to recover','scripts/mutate.mjs: M08 ownership names exponent-zero empty-trace assertion'],
  'wording_only_option':'Keep the S/M-only decoder and empty kind, explicitly say it has no arithmetic tokens to decode while the full page trace distinguishes 0 from 1. This does not repair truncated false certainty.',
  'full_repair_option':'Keep encryption/page schedules unchanged. Teach recovery to use the complete page sequence for zero and one, updating the exact affected zero-recovery verdict expectation only with owner authorization.'
 },
 'truncation_issue':{
  'exponent':'0',
  'faults_before':[hex(p) for p in trace(0)],
  'ui_choices':[{'lose_last_faults':3,'faults_remaining':[],'current_decoder_bits':'1','true_bits':'0'},{'lose_last_faults':12,'faults_remaining':[],'current_decoder_bits':'1','true_bits':'0'}],
  'source_evidence':['src/ui/recoverPanel.ts: rec-loss has 0,3,12 and calls truncate on the active run','src/os/observer.ts: slice(0,max(0,length-n)) returns an empty fault list after all faults are removed','src/attack/recover.ts: no tokens, incomplete => unconditional partial bits 1 and note these leading bits are certain'],
  'deduction':'No retained fault rules out exponent zero. A leading 1 is unsupported, and for zero is false. The UI displays 1… beside the true 0.',
  'minimum_algorithm_repair':'For a prefix that contains no evidence of the positive-exponent path, emit no known leading bits. Retain existing partial prefixes when loop/square evidence supports them; preserve the positive default truncation fixture.'
 },
 'recommended_owner_decision':'Approve correcting only Enclave’s recovery decoder and its directly affected zero-recovery verdict/claim assertion: distinguish 0 from 1 using their existing full page traces, and report zero known bits after all observations are lost. Keep every exponentiation algorithm, page trace, default 0xb5 KAT, width-64/128-operation schedule and Challenge prediction unchanged.',
 'status':'BLOCKED for semantic repair under the rollout Accuracy-pass rule; no repository change made.'
}
(P/'independent-traces.json').write_text(json.dumps(findings,indent=2)+'\n')
print(json.dumps({'cases':len(examples),'zero_fault_count':len(trace(0)),'one_fault_count':len(trace(1)),'default_tokens':tokens(trace(0xb5)),'oblivious_faults':len(obl),'oblivious_operations':len(tokens(obl))}))
