# xuất bài đã nghiệm: mp3 cắt sẵn, JSON từng bài, mục lục
import json,os,re,subprocess,sys
from concurrent.futures import ThreadPoolExecutor as Pool
from tu import R,LV,level,bases,words
O=R+'public/bai-nghe/';os.makedirs(O,exist_ok=True)
test='--thu' in sys.argv
wait=set(open('chot.txt').read().split())
stat={}
def hardness(text):
  toks=[t.lower() for t in re.findall(r"[A-Za-z]+",text)];sents=[x for x in re.split(r'[.?!]+["”’]?\s',text) if len(x)>2]
  v=[]
  for t in toks:
    l=next((level(b) for b in bases(t) if level(b)),'')
    if l:v.append(LV.index(l))
  return round(sum(x>=2 for x in v)/len(v)*100+sum(x>=3 for x in v)/len(v)*100+len(toks)/max(1,len(sents)),1)
def cut(i,a,b):
  o=f'{O}{i}.mp3';n=f'{a:.2f}-{b:.2f}'
  if os.path.exists(o) and marks.get(i)==n:return
  v=subprocess.run(['ffmpeg','-hide_banner','-ss',str(a),'-t',str(round(b-a,2)),'-i',f'm/{i}.mp3','-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr
  mean=float(re.search(r'mean_volume: (\S+)',v)[1]);peak=float(re.search(r'max_volume: (\S+)',v)[1]);gain=min(-20-mean,-1.5-peak)
  subprocess.run(['ffmpeg','-v','error','-y','-ss',str(a),'-t',str(round(b-a,2)),'-i',f'm/{i}.mp3','-ac','1','-ar','22050','-af',f'afade=t=in:d=0.05,volume={gain:.1f}dB','-ar','22050','-map_metadata','-1','-c:a','libmp3lame','-b:a','24k','-write_xing','1',o],check=True);marks[i]=n
marks=json.load(open('marks.json')) if os.path.exists('marks.json') else {}
folders=[];jobs=[];fresh=[];out=0
files=['cong-so','noi-chuyen','them','thanh-ngu','phan-biet','hoc','truyen','my']
have=set(files)|{'x'}
assert set(f[:-4] for f in os.listdir(R+'content/thu-vien') if f.endswith('.txt'))<=have,os.listdir(R+'content/thu-vien')
for f in files:
  for l in open(R+f'content/thu-vien/{f}.txt',encoding='utf8'):
    l=l.strip()
    if not l:continue
    if l[0]=='#':k,t=l[2:].split('|');folders.append([k,t,[]]);continue
    i,t=l.split('|',1)
    if not os.path.exists(f'k/{i}.json') or (i in wait and not test):out+=1;continue
    s=json.load(open(f'k/{i}.json'));a=max(0,s[0][0]-.15);b=s[-1][1]+.3;seg=[]
    for n,x in enumerate(s):
      p=min(.08,(x[0]-s[n-1][1])/2) if n else .1;q=min(.08,(s[n+1][0]-x[1])/2) if n+1<len(s) else .2
      seg.append([round(max(0,x[0]-p-a),2),round(x[1]+q-a,2),x[2]])
    text=' '.join(x[2] for x in s);d=json.load(open(f't/{i}.json'));h=hardness(text);stat[i]=h
    band='B1';w=words(text)
    folders[-1][2].append([i,h,t,round(seg[-1][1]-seg[0][0]),len(seg)])
    old=json.load(open(f'{O}{i}.json'))['s'] if os.path.exists(f'{O}{i}.json') else []
    # bài không đổi thì giữ nguyên nghĩa và mốc từng chữ đã có
    if [x[:3] for x in old]!=seg:json.dump(dict(title=d['title'].strip(),link=d['link'],s=seg,w=w),open(f'{O}{i}.json','w'),ensure_ascii=False,separators=(',',':'));fresh.append(i)
    jobs.append((i,a,b))
with Pool(3) as ex:list(ex.map(lambda x:cut(*x),jobs))
json.dump(marks,open('marks.json','w'))
def band(h):return 'A2' if h<30 else 'B1' if h<42 else 'B2' if h<54 else 'C1'
folders=[f for f in folders if f[2]]
for f in folders:
  for e in f[2]:e[1]=band(e[1])
G=[['ch','Nói chuyện theo chủ đề','Những câu chuyện đời thường: ăn uống, du lịch, phim ảnh, cách nói lịch sự.'],['tn','Thành ngữ người Mỹ hay dùng','Mỗi bài kể nguồn gốc và cách dùng của vài thành ngữ.'],['pb','Phân biệt từ dễ nhầm','Người học hỏi, giáo viên trả lời.'],['ht','Cách học tiếng Anh','Mẹo nghe, nói, đọc, viết và ghi nhớ.'],['np','Ngữ pháp trong đời thật','Ngữ pháp giải thích bằng ví dụ người Mỹ nói hằng ngày.'],['tr','Truyện kể','Truyện ngắn Mỹ kể lại bằng tiếng Anh dễ hơn bản gốc.'],['mt','Nước Mỹ và văn hóa','Con người, địa danh, lễ hội, nghệ thuật.'],['kh','Khoa học và sức khỏe','Vũ trụ, công nghệ và cơ thể con người.']]
G=[g for g in G if any(f[0].startswith(g[0]+'-') for f in folders)]
js='// Tạo tự động từ content/thu-vien. Không sửa tay.\nexport const groups: [string, string, string][] = '+json.dumps(G,ensure_ascii=False)+';\nexport const folders: [string, string, [string, string, string, number, number][]][] = [\n'+''.join('  '+json.dumps(f,ensure_ascii=False)+',\n' for f in folders)+'];\n'
open(R+'lib/library-index.ts','w',encoding='utf8').write(js)
ids={x[0] for x in jobs}
for f in os.listdir(O):
  if f.rsplit('.',1)[0] not in ids and not f.startswith('de-'):os.remove(O+f)
v=sorted(stat.values());import collections
print('bài mới',*fresh);print('bài',len(jobs),'loại',out,'thư mục',len(folders),'giây',min(e[3] for f in folders for e in f[2]),max(e[3] for f in folders for e in f[2]));print([v[len(v)*q//10] for q in range(10)],collections.Counter(e[1] for f in folders for e in f[2]))
