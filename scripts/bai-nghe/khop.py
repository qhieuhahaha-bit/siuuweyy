import math,json,re,sys,glob,difflib,bisect
TAU=.15
import os
CAM=json.load(open('cam.json')) if os.path.exists('cam.json') else {}
NUM=re.compile(r'[^a-z0-9]')
norm=lambda w:NUM.sub('',w.lower().replace('’',"'"))
AB=re.compile(r'\b(Mr|Mrs|Ms|Dr|St|Jr|Sr|vs|U\.S|U\.K|a\.m|p\.m|[A-Z])\.$')
def sents(ps):
  out=[]
  for p in ps:
    p=re.sub(r'\s+',' ',p.replace('…','...').replace(' ',' ')).strip()
    if not p or p.startswith('(') and p.endswith(')'):continue
    cur='';
    for w in p.split(' '):
      cur=(cur+' '+w).strip()
      if re.search(r'[.!?]["”’\')]*$',w) and not AB.search(re.sub(r'["”’\')]+$','',w)):out.append(cur);cur=''
    if cur:out.append(cur)
  return out
def pieces(s):
  # câu dài hơn 16 từ: tách ở dấu phẩy, chấm phẩy, gạch ngang
  W=s.split(' ')
  if len(W)<=15:return [s]
  best=None
  for i in range(4,len(W)-3):
    if re.search(r'[,;:—–][”"’]?$',W[i-1]) or W[i] in('and','but','because','which','who','that','when','while','so','or','where','if','to'):
      c=abs(i-len(W)/2)+(0 if re.search(r'[,;:—–][”"’]?$',W[i-1]) else 4)
      if best is None or c<best[0]:best=(c,i)
  if not best:return [s]
  i=best[1];return pieces(' '.join(W[:i]))+pieces(' '.join(W[i:]))
def run(i,drop=False,A=None):
  A=A or json.load(open(f'a/{i}.json'))
  if A['dur']<110:return None
  D=json.load(open(f't/{i}.json'));S=[]
  for n,s in enumerate(sents(D['text'])):
    s=re.sub(r'^(A|B|C|[A-Z][a-z]+( \d)?|Prof(essor)? Bot|(Ms|Mr|Mrs|Dr)\. [A-Z][a-z]+|[A-Z]{3,}): ','',s)
    s=re.sub(r'^([-–—•*]+|\d{1,2}[-.)])\s*','',s)
    for p in pieces(s):S.append((n,p))
  g=A['gaps'];W=A['win']
  if drop:W=[w if k%2==0 else [w[0],w[1],None] for k,w in enumerate(W)]
  T=[];own=[]
  for k,(n,p) in enumerate(S):
    for w in p.split(' '):
      for q in re.split(r'[-–—/]',w):
        if norm(q):T.append(norm(q));own.append(k)
  H=[];wi=[]
  for x,(a,b,h) in enumerate(W):
    for w in (h or '').split():
      for q in re.split(r'[-–—/]',w):
        if norm(q):H.append(norm(q));wi.append(x)
  T=T[:len(H)*(2 if drop else 1)+300];own=own[:len(T)]
  sm=difflib.SequenceMatcher(None,T,H,autojunk=False);mt={}
  for x,y,n in sm.get_matching_blocks():
    if n>=3:
      for d in range(n):mt[x+d]=y+d
  if len(mt)<60:return dict(id=i,ok=False,dai=0,segs=None)
  # thời gian có tiếng, tính dồn
  def voiced(a,b):
    o=[];t=a
    for x,y in g:
      if y<=a or x>=b:continue
      if x>t:o.append((t,x))
      t=max(t,y)
    if t<b:o.append((t,b))
    return o
  def spread(ws,a,b):
    vo=voiced(a,b);tot=sum(y-x for x,y in vo) or .01;ch=sum(len(T[w])+1.5 for w in ws) or 1;c=0;o=[]
    def at(f):
      r=f*tot
      for x,y in vo:
        if r<=y-x+1e-6:return x+r
        r-=y-x
      return vo[-1][1] if vo else b
    for w in ws:o.append((w,at(c/ch),at((c+len(T[w])+1.5)/ch)));c+=len(T[w])+1.5
    return o
  # gán từ của bài cho từng cửa sổ
  first=min(mt);last=max(mt);end={}
  lo={x:None for x in range(len(W))};hi=dict(lo)
  for t in sorted(mt):
    x=wi[mt[t]]
    if lo[x] is None:lo[x]=t
    hi[x]=t
  P={};ok={}
  heard=[x for x in range(len(W)) if lo[x] is not None]
  for q,x in enumerate(heard):
    # mở rộng tới sát cửa sổ bên cạnh theo số từ nghe được
    ys=[k for k in range(len(H)) if wi[k]==x];y0,y1=ys[0],ys[-1]
    s0=lo[x]-(mt[lo[x]]-y0);e0=hi[x]+(y1-mt[hi[x]])
    if q and heard[q-1]==x-1:s0=max(s0,max(P)+1 if P else 0)
    s0=max(0,s0);e0=min(len(T)-1,e0)
    if P:s0=max(s0,max(P)+1)
    if q+1<len(heard):e0=min(e0,lo[heard[q+1]]-1)
    # từ thừa đầu cửa sổ đầu tiên (nhạc hiệu) thì tính theo số chữ nghe được
    miss=mt[lo[x]]-y0-(lo[x]-s0)
    a,b=W[x][0],W[x][1]
    if miss>1:
      hs=sum(len(H[k])+1.5 for k in ys);pre=sum(len(H[k])+1.5 for k in ys[:miss]);v=voiced(a,b);r=pre/hs*sum(y-z for z,y in v)
      for z,y in v:
        if r<=y-z:a=z+r;break
        r-=y-z
    if q and heard[q-1]<x-1 and P:
      p0=max(P)+1
      if x-heard[q-1]==2 and p0<s0:
        for w,u,v in spread(range(p0,s0),W[x-1][0],W[x-1][1]):P[w]=(u,v,2.2)
    for w,u,v in spread(range(s0,e0+1),a,b):P[w]=(u,v,.7)
  idx={}
  for k,o in enumerate(own):idx.setdefault(o,[]).append(k)
  pc=[]
  for k in range(len(S)):
    L=idx.get(k) or []
    if not L or any(w not in P for w in (L[0],L[-1])):pc.append(None);continue
    m=sum(w in mt for w in L)/len(L);inter=P[L[len(L)//2]][2]>1
    good=m>=.75 or (inter and drop is not None)
    if not good:
      # so chuỗi chữ: số viết khác, tên riêng
      a,b=L[0],L[-1];l=[mt[w] for w in L if w in mt];pr=[mt[w] for w in range(max(0,a-6),a) if w in mt];nx=[mt[w] for w in range(b+1,min(len(T),b+7)) if w in mt]
      if pr and nx and nx[0]-pr[-1]<len(L)+20:
        h=''.join(H[pr[-1]+1:nx[0]]);t=''.join(T[pr and max(w for w in range(max(0,a-6),a) if w in mt)+1 or a:min(w for w in range(b+1,min(len(T),b+7)) if w in mt)])
        good=difflib.SequenceMatcher(None,t,h,autojunk=False).ratio()>=.72
    pc.append((P[L[0]][0],P[L[-1]][1],P[L[0]][2],good))
  # Viterbi chọn khoảng lặng cho từng ranh giới trong mỗi dãy mảnh liền nhau
  n=len(S);segs_runs=[];k=0
  def vd(x,y):return sum(b-a for a,b in voiced(x,y))
  while k<n:
    if not(pc[k] and pc[k][3]):k+=1;continue
    j=k
    while j+1<n and pc[j+1] and pc[j+1][3]:j+=1
    ch=[len(S[q][1]) for q in range(k,j+1)]
    rate=vd(pc[k][0],pc[j][1])/sum(ch)
    prev=None;tr=[]
    for q in range(k,j+2):
      e=(pc[q-1][1]+pc[q][0])/2 if k<q<=j else pc[k][0] if q==k else pc[j][1]
      sg=pc[min(q,j)][2];strong=q in(k,j+1) or S[q-1][0]!=S[q][0]
      row={}
      for x,(u,v) in enumerate(g):
        if v<e-4*max(sg,.8) or u>e+4*max(sg,.8):continue
        L=v-u;d=max(0,e-v,u-e)
        if strong and L<.2:continue
        c=(d/sg)**1.0*.9-min(L,1.0)*(3.0 if strong else 1.6)
        if prev is None:row[x]=(c,None)
        else:
          bs=None
          for px,(pcst,_) in prev.items():
            if px>=x:continue
            du=vd(g[px][1],u);r=du/(ch[q-1-k]*rate)
            if r<.35 or r>2.6:continue
            t=pcst+abs(math.log(r))*3.0
            if bs is None or t<bs[0]:bs=(t,px)
          if bs:row[x]=(c+bs[0],bs[1])
      if not row:break
      tr.append(row);prev=row
    if len(tr)<=1:k+=1;continue
    # độ chắc của từng ranh giới: chọn khoảng lặng khác thì tốn thêm bao nhiêu
    def lk(q,px,x):
      du=vd(g[px][1],g[x][0]);r=du/(ch[q-1-k]*rate)
      return None if r<.35 or r>2.6 else abs(math.log(r))*3.0
    lc=[{x:v[0]-(0 if v[1] is None else tr[t-1][v[1]][0]+lk(k+t,v[1],x)) for x,v in row.items()} for t,row in enumerate(tr)]
    bw=[None]*len(tr);bw[-1]={x:0 for x in tr[-1]}
    for t in range(len(tr)-2,-1,-1):
      bw[t]={}
      for px in tr[t]:
        c=[bw[t+1][x]+lc[t+1][x]+l for x in tr[t+1] if x>px and x in bw[t+1] and (l:=lk(k+t+1,px,x)) is not None]
        if c:bw[t][px]=min(c)
    sure=[]
    for t,row in enumerate(tr):
      m=sorted(row[x][0]+bw[t][x] for x in row if x in bw[t]);sure.append(m[1]-m[0] if len(m)>1 else 9)
    x=min(tr[-1],key=lambda z:tr[-1][z][0]);path=[x]
    for row in reversed(tr[1:]):x=row[x][1];path.append(x)
    path.reverse();cur=[]
    for z in range(len(path)-1):
      q=k+z;a=g[path[z]][1];b=g[path[z+1]][0];tx=S[q][1];r=(vd(a,b)/len(tx))/rate
      l0=g[path[z]][1]-g[path[z]][0];l1=g[path[z+1]][1]-g[path[z+1]][0]
      cur.append([round(a,2),round(b,2),tx,q==0 or S[q-1][0]!=S[q][0],q==n-1 or S[q+1][0]!=S[q][0],r,min(l0,l1),pc[q][2],sure[z],sure[z+1]])
    for X in CAM.get(i,[]):
      for z in range(len(cur)):
        y='';w=z
        while w<len(cur) and len(y)<len(X):y=(y+' '+cur[w][2]).strip();w+=1
        if y==X:
          cur[z][8]=0;cur[w-1][9]=0
          if z:cur[z-1][9]=0
          if w<len(cur):cur[w][8]=0
          break
    segs_runs.append(cur);k=k+len(path)-1 if len(path)-1<=j-k else j+1
    if len(path)==1:k+=1
  # gộp mảnh có ranh giới yếu; mảnh đáng ngờ thì ngắt dãy
  runs=[]
  for r in segs_runs:
    o=[]
    for q in r:
      if o and (min(o[-1][1]-o[-1][0],q[1]-q[0])<.7 or (q[0]-o[-1][1]<.17) or (q[8]<TAU and q[1]-o[-1][0]<13.5)) :
        p=o[-1];o[-1]=[p[0],q[1],p[2]+' '+q[2],p[3],q[4],(p[5]+q[5])/2,min(p[6],q[6]),max(p[7],q[7]),p[8],q[9]]
      else:o.append(list(q))
    cur=[]
    for q in o:
      if .6<q[5]<1.65 and q[1]-q[0]<14 and min(q[8],q[9])>=TAU:cur.append(q)
      else:
        if cur:runs.append(cur)
        cur=[]
    if cur:runs.append(cur)
  # mỗi dãy chỉ giữ câu trọn vẹn ở hai đầu
  R2=[]
  for r in runs:
    while r and not r[0][3]:r=r[1:]
    while r and not r[-1][4]:r=r[:-1]
    if r and r[-1][1]-r[0][0]>=3.5:R2.append(r)
  runs=R2
  best=None;al=[(x,q) for x,r in enumerate(runs) for q in r]
  for s in range(len(al)):
    if not al[s][1][3]:continue
    d=0;hole=0;e=None
    for t in range(s,len(al)):
      q=al[t][1]
      if t>s and al[t][0]!=al[t-1][0]:
        gap=q[0]-al[t-1][1][1]
        if gap>24 or not q[3] or not al[t-1][1][4]:break
        hole+=1
        if hole>5:break
      else:d+=0 if t==s else q[0]-al[t-1][1][1]
      d+=q[1]-q[0]
      if q[4] and d>=121:e=t;break
    if e is not None and d<190:
      sc=hole*40+al[s][1][0]
      if best is None or sc<best[0]:best=(sc,[al[t][1]+[al[t][0]] for t in range(s,e+1)])
  best=best and best[1]
  lg=max((r[-1][1]-r[0][0] for r in runs),default=0)
  return dict(id=i,ok=bool(best),dai=round(lg),segs=best and [x[:3]+[x[-1],round(min(x[8],x[9]),2),int(x[3]),int(x[4])] for x in best],runs=runs)
if __name__=='__main__':
  import collections
  ids=sys.argv[1:] or [f[2:-5] for f in glob.glob('a/*.json')];c=collections.Counter();out=[]
  for i in ids:
    r=run(i);c['ngắn' if r is None else r['ok']]+=1
    if r and not r['ok']:out.append(r['dai'])
    if not(r and r['ok']):
      if os.path.exists(f'k/{i}.json'):os.remove(f'k/{i}.json')
    else:json.dump(r['segs'],open(f'k/{i}.json','w'),ensure_ascii=False)
  print(c,sorted(out))
