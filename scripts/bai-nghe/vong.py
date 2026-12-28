# khớp chữ cho mọi tệp nghe xong, đọc kết quả nghiệm, tránh ranh giới sai rồi khớp lại
import json,os,glob,re,subprocess,sys
cam=json.load(open('cam.json')) if os.path.exists('cam.json') else {}
new=0;tot=bad=0
for f in glob.glob('v/*.json'):
  i=f[2:-5]
  if not os.path.exists(f'k/{i}.json'):continue
  L=json.load(open(f'k/{i}.json'));V=json.load(open(f))
  if V['key']!=json.dumps([x[:3] for x in L],ensure_ascii=False,separators=(',',':')) and json.loads(V['key'])!=[x[:3] for x in L]:continue
  for n,(e,h) in V['e'].items():
    x=L[int(n)][2];tot+=1
    na=re.sub(r'[^a-z0-9]','',x.lower());nh=re.sub(r'[^a-z0-9]','',h.lower())
    # chữ số viết khác không tính là sai
    lim=.34 if re.search(r'\d',x+h) else .26
    if e>lim or (len(na)<18 and e>.45):
      bad+=1
      if x not in cam.setdefault(i,[]):cam[i].append(x);new+=1
json.dump(cam,open('cam.json','w'),ensure_ascii=False)
print('đã nghiệm',tot,'sai',bad,'ranh giới mới tránh',new)
subprocess.run(['python3','-I',os.path.dirname(os.path.abspath(__file__))+'/khop.py'])
ids=[f[2:-5] for f in glob.glob('k/*.json')]
def ok(i):
  if not os.path.exists(f'v/{i}.json'):return False
  return json.loads(json.load(open(f'v/{i}.json'))['key'])==[x[:3] for x in json.load(open(f'k/{i}.json'))]
R=[i for i in ids if not ok(i)];open('chot.txt','w').write('\n'.join(R));print('bài đạt',len(ids),'chờ nghiệm',len(R))
