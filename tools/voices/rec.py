# rec.py VOICE BOOK.CH ... : records chapters, one piece per verse, with the time each verse starts.
import sys,os,re,json,gzip,subprocess,time,pathlib,numpy as np
HERE=pathlib.Path(__file__).parent
import onnxruntime as ort
from kokoro_onnx import Kokoro
from names_ipa import SAY
V=json.load(gzip.open(HERE/'text.json.gz','rt',encoding='utf8')); src=open(HERE.parent.parent/'js/core/books.js').read()
NAME={b:n for b,n in re.findall(r'(?:id: |\[)"(\w{3})",\s*(?:name: )?"([^"]+)"',src)}
NAME['PSA']='Psalm'
voice=sys.argv[1]; OUT=f'audio/{voice}'; os.makedirs(OUT,exist_ok=True)
o=ort.SessionOptions(); o.intra_op_num_threads=int(os.environ.get('TH','1'))
k=Kokoro.from_session(ort.InferenceSession('tts/kokoro-v1.0.onnx',o,providers=['CPUExecutionProvider']),'tts/voices-v1.0.bin')
T=k.tokenizer
def fix(t):
    t=t.replace('Lord GOD','Lord God')
    t=re.sub(r"\b[A-Z]{2,}\b",lambda m:m[0] if m[0] in('AM','WHO') and 0 else m[0].capitalize(),t)
    t=re.sub(r"(?<!to )(?<!will )(?<!shall )(?<!can )(?<!cannot )(?<!who )(?<!may )(?<!must )\bread\b",'red',t)  # mostly the past in the Bible
    t=t.replace('tear it','tair it')
    return t.replace('“','"').replace('”','"').replace('—',', ').replace('‘',"'")
def sounds(t):
    t=fix(t); out=''
    for i,p in enumerate(re.split(r"\b("+'|'.join(sorted(SAY,key=len,reverse=True))+r")((?:’s|’)?)(?![A-Za-z])",t)):
        if i%3==1: out+=SAY[p]
        elif i%3==2:
            if p=='’s': out+='ᵻz' if out[-1] in 'szʃʒ' else ('s' if out[-1] in 'ptkfθ' else 'z')
        elif p.strip():
            q=T.phonemize(p,'en-us'); out+=(' ' if p[0]==' ' else '')+q.strip()+(' ' if p[-1]==' ' else '')
        elif p: out+=p
    return re.sub(r' +',' ',out).strip()
def say(t):
    a,r=k.create(sounds(t),voice=voice,speed=.92,is_phonemes=True); return a
if __name__=='__main__':
    for key in sys.argv[2:]:
        f=f'{OUT}/{key}.m4a'
        if os.path.exists(f) and os.path.exists(f[:-4]+'.json'): continue
        t0=time.time(); b,c=key.split('.'); R=24000
        head=f"{NAME[b]} {c}." if b=='PSA' else f"{NAME[b]}, chapter {c}."
        parts=[say(head),np.zeros(int(.7*R),'float32')]; n=sum(map(len,parts)); at={}
        for v,t in V[key].items():
            at[v]=round(n/R,2); gap=.45 if re.search(r'[.!?][”’"\']*$',t) else .15
            for x in (say(t),np.zeros(int(gap*R),'float32')): parts.append(x); n+=len(x)
        a=np.concatenate(parts).astype('float32')
        subprocess.run(['ffmpeg','-loglevel','error','-y','-f','f32le','-ar',str(R),'-ac','1','-i','-','-af','loudnorm=I=-18:TP=-2','-ar','24000','-c:a','aac','-b:a','32k','-movflags','+faststart',f],input=a.tobytes(),check=True)
        json.dump(at,open(f[:-4]+'.json','w'),separators=(',',':'))
        print(key,round(n/R),'s made in',round(time.time()-t0),flush=True)
