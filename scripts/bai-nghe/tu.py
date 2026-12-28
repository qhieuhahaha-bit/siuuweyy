# trình độ của từ và cách chọn từ mới, dùng chung cho bài dài VOA và bài dễ tự soạn
import json,os,re
import cefrpy
R=os.path.abspath(os.path.dirname(__file__)+'/../..')+'/';A=cefrpy.CEFRAnalyzer()
bank={w[0].lower():w for f in('sand','shallow','deep') for g in json.load(open(R+f'public/tu-vung/{f}.json')) for w in g['words'] if ' ' not in w[0]}
LV=['A1','A2','B1','B2','C1','C2']
def level(w):
  try:x=A.get_average_word_level_CEFR(w)
  except Exception:return ''
  return str(x) if x else ''
def bases(w):
  o=[w]
  if w.endswith('ies'):o.append(w[:-3]+'y')
  if w.endswith('es'):o.append(w[:-2])
  if w.endswith('s') and not w.endswith('ss'):o.append(w[:-1])
  for e in('ed','ing'):
    if w.endswith(e) and len(w)>len(e)+2:
      b=w[:-len(e)];o+=[b,b+'e']+([b[:-1]] if b[-1]==b[-2] else [])
      if e=='ed' and b.endswith('i'):o.append(b[:-1]+'y')
  return o
def words(text):
  toks=re.findall(r"[A-Za-z][a-z'’-]+",text);low={t for t in toks if t[0].islower()};seen={}
  for t in toks:
    if t not in low and t.lower() not in low:continue
    for b in bases(t.lower()):
      if b in bank:
        l=level(b)
        if l in('A2','B1','B2','C1'):seen.setdefault(b,(l,text.lower().find(t.lower())))
        break
  pick=sorted(seen,key=lambda b:(-LV.index(seen[b][0]),seen[b][1]))
  hard=[b for b in pick if seen[b][0]!='A2'] or pick
  return [dict(zip(('en','ipa','vi','ex','exVi'),bank[b]),level=seen[b][0]) for b in sorted(hard[:12],key=lambda b:seen[b][1])]
