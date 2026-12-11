"""Independent reference arithmetic only; does not import or execute any lab code."""
import hashlib,hmac,json,pathlib
B=pathlib.Path(__file__).resolve().parent
def padding(n):return b'\x80'+b'\0'*((55-n)%64)+(8*n).to_bytes(8,'big')
rows=[]
for n in (8,16,32):
 k=bytes(range(1,n+1));m=b'user=guest';e=b'&admin=true';g=padding(n+len(m));f=m+g+e
 rows.append({'secretHex':k.hex(),'secretBytes':n,'messageHex':m.hex(),'extensionHex':e.hex(),'glueHex':g.hex(),'forgedMessageHex':f.hex(),'forgedMessageBytes':len(f),'prefixOriginal':hashlib.sha256(k+m).hexdigest(),'prefixForged':hashlib.sha256(k+f).hexdigest(),'hmacOriginal':hmac.new(k,m,'sha256').hexdigest(),'hmacForged':hmac.new(k,f,'sha256').hexdigest()})
out={'method':'Python hashlib.sha256 / hmac.new with independently specified FIPS 180-4 padding; not a lab test run','fixtures':rows,'paddingBoundaries':[{'originalBytes':n,'paddingHex':padding(n).hex(),'paddedBytes':n+len(padding(n))} for n in (0,55,56,63,64,119,120)]}
(B/'independent-reference-fixtures.json').write_text(json.dumps(out,indent=2)+'\n')
print('Derived',len(rows),'tag/payload fixtures and',len(out['paddingBoundaries']),'padding boundaries; no lab code executed.')
