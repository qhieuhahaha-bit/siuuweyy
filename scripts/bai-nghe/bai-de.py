"""Bài nghe dài do website tự soạn: thu giọng Kokoro cho content/bai-de/<trình độ>.txt, ghép thành một tệp mỗi bài.

python scripts/bai-nghe/bai-de.py model.onnx thu-muc-giong   (thư viện như scripts/giong-doc/doc.py, thêm cefrpy và ffmpeg)
Mỗi bài mở đầu bằng "# mã|tên", rồi mỗi dòng "f hoặc m|câu|nghĩa". Sau đó chạy chu.py để có mốc từng chữ.
"""
import hashlib, json, os, re, subprocess, sys
import numpy as np
from tu import LV, R, bank, bases, level
sys.path.insert(0, R + "scripts/giong-doc")
import doc
from phien_am import phonemes
O = R + "public/bai-nghe/"
VOICE = {"f": "nu", "m": "nam"}
RATE = 24000
# tốc độ đọc, nghỉ khi đổi người, nghỉ khi cùng một người: bài khó đọc gần tốc độ thật
PACE = {"a1": (0.76, 0.75, 0.9), "b1": (0.88, 0.75, 0.75), "b2": (0.92, 0.75, 0.7), "c1": (0.95, 0.75, 0.7)}

FIRST = {w[0].lower() for g in json.load(open(R + "public/tu-vung/sand.json", encoding="utf8"))[:6] for w in g["words"]}  # đại từ, động từ quen nhất, từ nối, giới từ, số
ORDER = {w: n for n, w in enumerate(bank)}


def new_words(text):
    """Mười hai từ đáng học nhất: khó hơn đứng trước, cùng mức thì lấy từ ít gặp hơn trong kho từ."""
    low, seen = text.lower(), {}
    for t in re.findall(r"\b[a-z][a-z'-]+", text):
        b = next((b for b in bases(t) if b in bank), None)
        if b and b not in FIRST and len(b) > 3:
            seen.setdefault(b, (level(b) or "A1", low.find(t)))
    pick = sorted(seen, key=lambda b: (-LV.index(seen[b][0]), -ORDER[b]))[:12]
    return [dict(zip(("en", "ipa", "vi", "ex", "exVi"), bank[b]), level=seen[b][0]) for b in sorted(pick, key=lambda b: seen[b][1])]


def say(x):
    out = subprocess.run(["ffmpeg", "-v", "error", "-i", f"{doc.OUT}/{x}.mp3", "-ar", str(RATE), "-ac", "1", "-f", "f32le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(out, np.float32)


if __name__ == "__main__":
    L = []
    for band in PACE:
        for l in open(R + f"content/bai-de/{band}.txt", encoding="utf8"):
            l = l.strip()
            if l.startswith("#"):
                L.append([*l[2:].split("|"), [], band])
            elif l:
                L[-1][2].append(l.split("|"))
    doc.OUT = os.path.join(sys.argv[2], "bai-de")
    os.makedirs(doc.OUT, exist_ok=True)
    todo, name = [], {}
    for i, _, S, band in L:
        pace = PACE[band][0]
        solo = len({s[0] for s in S}) == 1  # một người kể thì dùng giọng chung
        for k, (g, en, _) in enumerate(S):
            v = "nu" if solo else VOICE[g]
            name[i, k] = f"{hashlib.md5((en + v + str(pace)).encode()).hexdigest()[:12]}"
            # câu hỏi có/không thì lên giọng ở cuối
            up = en.endswith("?") and not re.match(r"(?i)(oh, |good\. |and |so, |then |sure\. |really\? |hi, \w+\. )*(what|when|where|why|who|how)\b", re.split(r"(?<=[.!?]) ", en)[-1])
            todo.append(dict(file=name[i, k], voice=v, speed=pace * (0.94 if v == "nam" else 1), text=en, ph=phonemes(en), **({"up": True} if up else {})))
    todo = [x for x in todo if not os.path.exists(f"{doc.OUT}/{x['file']}.mp3")]
    with doc.Pool(4, doc.start, sys.argv[1:3]) as p:
        list(p.imap_unordered(doc.one, todo, 4))
    index = []
    for i, title, S, band in L:
        said = [say(name[i, k]) for k in range(len(S))]
        # đổi người nói thì nghỉ ngắn, cùng một người kể thì nghỉ dài hơn để kịp hiểu
        rests = [PACE[band][1 if S[k + 1][0] != S[k][0] else 2] for k in range(len(S) - 1)]
        # bài nào chưa đủ 2 phút thì nghỉ giữa câu lâu hơn một chút
        more = max(0, 122 - sum(map(len, said)) / RATE - sum(rests)) / len(rests)
        rests = [x + more for x in rests] + [PACE[band][2]]
        parts, t, seg = [np.zeros(int(0.2 * RATE), np.float32)], 0.2, []
        for k, (g, en, vi) in enumerate(S):
            a, rest = said[k], rests[k]
            seg.append([round(t, 2), round(t + len(a) / RATE, 2), en, vi])
            parts += [a, np.zeros(int(rest * RATE), np.float32)]
            t += (len(a) + int(rest * RATE)) / RATE
        index.append([i, band.upper(), title, round(seg[-1][1] - seg[0][0]), len(seg)])
        f = f"{O}{i}"
        old = json.load(open(f + ".json", encoding="utf8"))["s"] if os.path.exists(f + ".json") else []
        mp3 = subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(RATE), "-ac", "1", "-i", "-", "-ar", "22050", "-map_metadata", "-1", "-c:a", "libmp3lame", "-b:a", "32k", "-f", "mp3", "-write_xing", "0", "-"], input=np.concatenate(parts).tobytes(), capture_output=True, check=True).stdout
        # tiếng và chữ không đổi thì giữ nguyên mốc từng chữ
        if [s[:3] for s in old] == [s[:3] for s in seg] and os.path.exists(f + ".mp3") and open(f + ".mp3", "rb").read() == mp3:
            continue
        open(f + ".mp3", "wb").write(mp3)
        json.dump(dict(title=title, link="", s=seg, w=new_words(" ".join(s[2] for s in seg))), open(f + ".json", "w", encoding="utf8"), ensure_ascii=False, separators=(",", ":"))
    open(R + "lib/library-easy.ts", "w", encoding="utf8").write("// Tạo tự động từ content/bai-de. Không sửa tay.\nexport const easy: [string, string, string, number, number][] = " + json.dumps(index, ensure_ascii=False) + ";\n")
    print([(x[0], x[3]) for x in index])
