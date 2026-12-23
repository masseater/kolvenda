import numpy as np,sys
F=24;W,H=64,36
a=np.fromfile(sys.argv[1] if len(sys.argv)>1 else 'tmp/scan.bin',np.uint8).reshape(-1,H,W,3).astype(np.float32)/255
lin=np.where(a<=.04045,a/12.92,((a+.055)/1.055)**2.4)
L=lin@np.array([.2126,.7152,.0722],np.float32)
n=len(L);bar=lambda i:i/F*688/960
# WCAG general flash: opposing changes >=10% luminance, darker <0.8, over >=25% of the area at once
ext=L[0].copy();dirn=np.zeros((H,W),np.int8);ev=[[],[]]
up=np.zeros(n);dn=np.zeros(n)
hi=L[0].copy();lo=L[0].copy()
for i in range(1,n):
    x=L[i];hi=np.maximum(hi,x);lo=np.minimum(lo,x)
    u=(dirn<=0)&(x-lo>=.1)&(lo<.8);d=(dirn>=0)&(hi-x>=.1)&(x<.8)
    up[i]=u.mean();dn[i]=d.mean()
    dirn[u]=1;hi[u]=x[u];lo[u]=x[u];dirn[d]=-1;hi[d]=x[d];lo[d]=x[d]
S=(up>=.25).astype(int)-(dn>=.25).astype(int)
idx=[i for i in range(n) if up[i]>=.25 or dn[i]>=.25]
seq=[];
for i in idx:
    s=1 if up[i]>=dn[i] else -1
    if not seq or seq[-1][1]!=s: seq.append((i,s))
bad=[]
for k in range(len(seq)):
    j=k
    while j<len(seq) and seq[j][0]-seq[k][0]<F: j+=1
    if j-k>6: bad.append((round(bar(seq[k][0]),2),j-k))
print('frames',n,'big changes',len(idx),'alternations',len(seq),'windows over 3 flashes/s:',len(bad),bad[:60])
mx=max((sum(1 for q in seq if 0<=q[0]-p[0]<F),round(bar(p[0]),2)) for p in seq) if seq else 0
print('max transitions in 1s',mx)
d=np.abs(a[1:]-a[:-1]).mean((1,2,3))
np.save('tmp/diff.npy',d)
cuts=[i for i in range(len(d)) if d[i]>.12]
print('cuts',len(cuts))
still=[]; r=0
for i,x in enumerate(d):
    if x<.0008: r+=1
    else:
        if r>F*1.2: still.append((round(bar(i-r),1),round(r/F,1)))
        r=0
print('still over 1.2s',still)
