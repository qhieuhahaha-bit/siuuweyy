import subprocess,re,html,json,os
from concurrent.futures import ThreadPoolExecutor as T
B='https://learningenglish.voanews.com';U=json.load(open('U.json'))
def g(u,m=30):return subprocess.run(['curl','-sL','-m',str(m),'-A','Mozilla/5.0',u],capture_output=True).stdout.decode('utf8','ignore')
def one(i):
  o=f't/{i}.json'
  if os.path.exists(o):return
  s=g(B+U[i][1]);m=sorted(set(re.findall(r'https?://voa-audio[^"\'\s?]+\.mp3',s)));b=re.search(r'<div[^>]*class="wsw"[^>]*>(.*)',s,re.S)
  if len(s)<5000:return
  d=dict(id=i,z=U[i][0],title=U[i][2],link=B+U[i][1],why='')
  dt=re.search(r'<time[^>]*datetime="([^"]+)"',s);d['date']=dt[1][:10] if dt else ''
  if not b or not m:d['why']='không có tiếng'
  else:
    parts=re.split(r'Words in This Story|Words in this Story|_{8,}',b[1]);x=parts[0]
    ps=[re.sub(r'\s+',' ',html.unescape(re.sub(r'<[^>]+>','',q))).strip() for q in re.findall(r'<p[^>]*>(.*?)</p>',x,re.S)]
    d['text']=[q for q in ps if q and 'No media source' not in q]
    foot=re.sub(r'<[^>]+>',' ',b[1][len(x):len(x)+4000]);al=' '.join(d['text'][-6:])+foot
    k=re.search(r'Associated Press|Reuters|AFP|Agence France|\bAP\b|RFE|Radio Free|Kaiser|Conversation website|from the New York',' '.join(d['text'])+foot);d['why']='hãng khác: '+k[0] if k else ''
    d['foot']=re.sub(r'\s+',' ',html.unescape(foot))[:300]
    d['audio']=next((y for y in m if '_hq' in y),m[0])
  json.dump(d,open(o,'w'),ensure_ascii=False)
with T(14) as ex:list(ex.map(one,U))
print('xong',len(os.listdir('t')))
