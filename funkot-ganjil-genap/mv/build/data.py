import json,sys,numpy as np
src,render,out=sys.argv[1:4]
d=json.load(open(src))
SR=96000;FPS=30
def lev(n):
    x=np.memmap(f'{render}/{n}.f32',dtype='f4',mode='r').reshape(-1,2);h=SR//FPS;m=len(x)//h
    e=np.sqrt((np.asarray(x[:m*h]).reshape(m,-1)[:,::4]**2).mean(1));return e
def norm(e):
    e=e/np.percentile(e[e>1e-4],99);return [int(v) for v in np.clip(e*99,0,99)]
d['level']={n:norm(lev(n)) for n in('master','announcer','vox_she','vox_he','traffic')}
d['fps']=FPS;d['length']=len(np.memmap(f'{render}/master.f32',dtype='f4',mode='r'))/2/SR
json.dump(d,open(out,'w'),separators=(',',':'))
