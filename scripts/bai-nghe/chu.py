"""Thêm nghĩa từng câu, mốc thời gian và phiên âm từng chữ cho Shadowing và Nghe chép. Chạy sau phat.py.

node --experimental-strip-types --no-warnings scripts/bai-nghe/danh-sach-chu.mjs > ngan.jsonl
python scripts/bai-nghe/chu.py ngan.jsonl
Cần: ffmpeg, pip install pocketsphinx misaki spacy phonemizer espeakng_loader. Mốc tìm bằng cách khớp phiên âm với tiếng (forced alignment).
Bài dài: public/bai-nghe/<id>.json, mỗi câu [từ, đến, câu, nghĩa, mốc, phiên âm]. Bài ngắn: public/chu/<id>.json {câu: {p, t: {tệp: mốc}}}.
Mốc là [đầu, cuối, đầu, cuối, ...] tính bằng phần trăm giây trong tệp, theo đúng thứ tự các chữ tách bằng khoảng trắng; -1 là không tìm được.
"""
import glob, json, os, random, re, subprocess, sys
from multiprocessing import Pool
R = os.path.abspath(os.path.dirname(__file__) + "/../..") + "/"
sys.path.insert(0, R + "scripts/giong-doc")

CAPS = {"A": "eɪ", "I": "aɪ", "O": "oʊ", "W": "aʊ", "Y": "ɔɪ", "ʤ": "dʒ", "ʧ": "tʃ", "T": "t", "ɾ": "t", "ᵊ": "ə", "ɐ": "ə", "ᵻ": "ɪ", "ɛ": "e"}
ARPA = {"A": "EY", "I": "AY", "O": "OW", "W": "AW", "Y": "OY", "ᵊ": "AH", "ɐ": "AH", "ə": "AH", "ʌ": "AH", "ɑ": "AA", "ɔ": "AO", "æ": "AE", "ɛ": "EH", "i": "IY", "ɪ": "IH", "ᵻ": "IH",
        "u": "UW", "ʊ": "UH", "T": "T", "ɾ": "T", "ʔ": "T", "ʤ": "JH", "ʧ": "CH", "θ": "TH", "ð": "DH", "ʃ": "SH", "ʒ": "ZH", "ŋ": "NG", "ɡ": "G", "j": "Y", "ɹ": "R", "x": "K", "ɜ": "ER"}
ARPA.update({c: c.upper() for c in "bdfklmnpstvwz"} | {"h": "HH"})

HUSH = (lambda r: b"".join(r.randint(-14, 14).to_bytes(2, "little", signed=True) for _ in range(6400)))(random.Random(1))  # nền rất nhỏ ở hai đầu, để máy khớp không mất chữ đầu và chữ cuối

NUCLEUS = "aɪ|eɪ|ɔɪ|aʊ|oʊ|[æɑɔəeɪʊʌiuɝɚ]"


def show(p):
    """Phiên âm Kokoro sang cách viết của website."""
    # dấu nhấn đứng trước cả âm tiết, không chỉ trước nguyên âm
    p = re.sub(r"(?<![a-zɡŋɹʃʒʤʧθð])?((?:s[ptkfmnlw]ɹ?|[pbtdkɡfθʃ][ɹl]|[tdkɡsθhpbfmnlvz]?w|[pbkfvmhtdnszlɡθ]j|[bdfhjklmnpstvwzɡɹʃʒʤʧθð]))([ˈˌ])", r"\2\1", p)
    p = p.replace("ɜɹ", "ɝː").replace("əɹ", "ɚ").replace("ɔɹ", "ɔːr").replace("ɑɹ", "ɑːr")
    p = " ".join(re.sub("i", "iː", w) if not re.search("[ˈˌ]", w) and len(re.findall("[æɑɔəɛɪʊʌAIOWYuiᵊɐᵻɝɚ]", w)) == 1 else re.sub(r"(?<=[ˈˌ])([^æɑɔəɛɪʊʌAIOWYuiᵊɐᵻɝɚˈˌ]*)i", r"\1iː", w) for w in p.split())
    p = re.sub(r"ɑ(?!ː)", "ɑː", re.sub(r"ɔ(?!ː)", "ɔː", p)).replace("u", "uː").replace("ɹ", "r")
    p = "".join(CAPS.get(c, c) for c in p)
    # từ một âm tiết thì không ghi dấu nhấn, như trong từ điển
    return " ".join(re.sub("[ˈˌ]", "", w) if len(re.findall(NUCLEUS, w)) < 2 else w for w in p.split(" "))


def start():
    global G, D, E
    import pocketsphinx, espeakng_loader
    from phonemizer.backend.espeak.wrapper import EspeakWrapper
    from phonemizer.backend import EspeakBackend
    import phien_am
    G = phien_am
    EspeakWrapper.set_library(espeakng_loader.get_library_path())
    EspeakWrapper.set_data_path(espeakng_loader.get_data_path())
    E = EspeakBackend("en-us", with_stress=True)
    D = [(pocketsphinx.Decoder(lm=None, loglevel="FATAL", beam=b, wbeam=b, pbeam=b, maxhmmpf=-1, maxwpf=-1, bestpath=False), set()) for b in (1e-200, 1e-300)]


def guess(w):
    """Tên riêng không có trong từ điển phiên âm."""
    p = E.phonemize([w], strip=True)[0].replace("ː", "").replace("ɚ", "əɹ").replace("ɝ", "ɜɹ").replace("oːɹ", "ɔɹ").replace("g", "ɡ").replace("r", "ɹ").replace("a", "ɑ").replace("e", "ɛ")
    for a, b in (("ɛɪ", "A"), ("ɑɪ", "I"), ("oʊ", "O"), ("ɑʊ", "W"), ("ɔɪ", "Y"), ("dʒ", "ʤ"), ("tʃ", "ʧ"), ("ɬ", "l"), ("o", "O")):
        p = p.replace(a, b)
    return p


def sounds(text):
    """Phiên âm cho từng chữ tách bằng khoảng trắng."""
    t = re.sub("[‘’]", "'", re.sub("[“”]", '"', text))
    keys = "|".join(sorted(map(re.escape, G.words), key=len, reverse=True))
    want = t.split()
    t = " ".join(want)
    _, toks = G._g(re.sub(rf"(?<![\w\[])({keys})(?![\w\]])", lambda m: f"[{m[0]}](/{G.words[m[0]]}/)", t))
    out, cur, k = [], ("", ""), 0
    for x in toks:
        p = x.phonemes
        if re.search(r"\w", x.text) and (not p or "❓" in p):
            p = guess(x.text)
        cur = (cur[0] + x.text, cur[1] + re.sub(r"[^\wˈˌᵊᵻ ]", "", p or ""))
        while k < len(want) and len(cur[0]) >= len(want[k]):
            if cur[0] != want[k] and cur[0].startswith(want[k]):
                return None
            if cur[0] != want[k]:
                break
            out.append(cur[1].strip()); cur = ("", ""); k += 1
    # năm đọc là "eighteen forty-four", không phải "eighteen hundred forty-four"
    for n, w in enumerate(want[: len(out)]):
        y = re.findall(r"(?<![\d,.$])1[1-9]\d\d(?![\d,.]\d|\d)", w)
        if y and y[0][2:] != "00":
            out[n] = re.sub("h[ˈˌ]?ʌndɹəd ", "ˈO " if y[0][2] == "0" else "", out[n])
    return out if len(out) == len(want) else None


def arpa(p):
    p = re.sub("[ˈˌ ː]", "", p).replace("ɜɹ", "ɜ").replace("əɹ", "ɜ")
    return " ".join(ARPA[c] for c in p if c in ARPA)


def align(pcm, a, b, text):
    """(mốc, phiên âm) của một câu nằm từ giây a đến giây b. Không khớp được thì nới biên và nới ngưỡng rồi thử lại."""
    for k, l, r in ((0, 0, 0), (1, 0, 0), (1, 0.05, 0.1), (1, 0.03, 0.2), (1, 0.1, 0.2), (1, 0, 0.3), (1, 0.15, 0.3), (1, 0.2, 0.05), (1, 0.3, 0.4)):
        t, p = once(pcm, max(0, a - l), b + r, text, *D[k])
        if max(t, default=0) >= 0:
            break
    return t, p


def once(pcm, a, b, text, D, had):
    ph = sounds(text) or [guess(w) if re.search(r"\w", w) else "" for w in text.split()]
    names, own = [], []
    for n, (w, p) in enumerate(zip(text.split(), ph)):
        r = arpa(p)
        if not r:
            continue
        name = "x" + r.replace(" ", "").lower()
        if name not in had:
            had.add(name)
            plain = re.sub(r"[^a-z']", "", w.lower().replace("’", "'"))
            alt = {r, r.replace("AH N", "IH N"), re.sub(r"\bAO\b", "AA", r), re.sub(r"(?<=[AEIOU][A-Z]) T(?= (AH|ER|IH|IY))", " D", r)}
            if plain and not re.search(r"\d", w):
                for v in [plain] + [f"{plain}({k})" for k in range(2, 6)]:
                    try:
                        q = D.lookup_word(v)
                    except Exception:
                        q = None
                    if q:
                        alt.add(q)
            alt.discard(r)
            D.add_word(name, r, False)
            for k, q in enumerate(sorted(alt), 2):
                D.add_word(f"{name}({k})", q, False)
            D.add_word("zz" + name, "S IH L", True)
        names.append(name); own.append(n)
    t = [-1] * 2 * len(ph)
    if names:
        try:
            D.set_align_text(" ".join(names))
            D.start_utt()
            D.process_raw(HUSH[:8000] + pcm[int(a * 16000) * 2 : int(b * 16000) * 2] + HUSH, full_utt=True)
            D.end_utt()
            seg = [s for s in D.seg() or [] if s.word.startswith("x")]
            if [re.sub(r"\(\d+\)$", "", s.word) for s in seg] == names:
                for n, s in zip(own, seg):
                    t[2 * n], t[2 * n + 1] = (max(round(a * 100), min(round(b * 100), round(a * 100) - 25 + f)) for f in (s.start_frame, s.end_frame + 1))
        except RuntimeError:
            pass
    return t, " ".join(show(p).replace(" ", "\u00a0") or "·" for p in ph)


def pcm(src):
    return subprocess.run(["ffmpeg", "-v", "error", "-i", R + "public" + src, "-ar", "16000", "-ac", "1", "-f", "s16le", "-"], capture_output=True, check=True).stdout


def long(i):
    f = f"{R}public/bai-nghe/{i}.json"
    d = json.load(open(f, encoding="utf8"))
    g = f"{R}content/thu-vien/dich/{i}.json"
    vi = json.load(open(g, encoding="utf8")) if os.path.exists(g) else {}
    # bài chưa có người soạn nghĩa thì dùng bản máy dịch, và ghi m để website báo cho người học
    g = g.replace("/dich/", "/dich-may/")
    auto = json.load(open(g, encoding="utf8")) if not vi and os.path.exists(g) else {}
    vi = vi or auto
    d.pop("m", None)
    if auto:
        d["m"] = 1
    x = pcm(f"/bai-nghe/{i}.mp3")
    d["s"] = [[s[0], s[1], s[2], vi.get(s[2]) or (s[3] if len(s) > 3 else ""), *align(x, s[0], s[1], s[2])] for s in d["s"]]
    json.dump(d, open(f, "w", encoding="utf8"), ensure_ascii=False, separators=(",", ":"))
    return i, [(s[2], s[4]) for s in d["s"]], sum(not s[3] for s in d["s"])


def small(x):
    i, L = x
    o = {}
    for l in L:
        a = pcm(l["src"])
        lo, hi = l.get("at") or (0, len(a) / 32000)
        t, p = align(a, lo, hi, l["en"])
        o.setdefault(l["en"], {"p": p, "t": {}})["t"][os.path.basename(l["src"])[:-4]] = t
    json.dump(o, open(f"{R}public/chu/{i}.json", "w", encoding="utf8"), ensure_ascii=False, separators=(",", ":"))
    return i, [(k, t) for k, v in o.items() for t in v["t"].values()], 0


if __name__ == "__main__":
    os.makedirs(R + "public/chu", exist_ok=True)
    S = {}
    for l in open(sys.argv[1], encoding="utf8"):
        l = json.loads(l)
        S.setdefault(l["id"], []).append(l)
    L = [f.rsplit("/", 1)[1][:-5] for f in glob.glob(R + "public/bai-nghe/*.json")]
    if len(sys.argv) > 2:  # chỉ làm các bài có mã bắt đầu bằng một trong các chữ này
        L, S = [i for i in L if i.startswith(tuple(sys.argv[2:]))], {i: x for i, x in S.items() if i.startswith(tuple(sys.argv[2:]))}
    n = bad = lost = 0
    fail = []
    with Pool(4, start) as p:
        for res in (p.imap_unordered(long, L), p.imap_unordered(small, S.items())):
            for i, r, miss in res:
                lost += miss
                for en, t in r:
                    for k, w in enumerate(en.split()):
                        if re.search(r"\w", w):
                            n += 1
                            if t[2 * k] < 0:
                                bad += 1; fail.append((i, en))
    print("chữ", n, "không có mốc", bad, "câu thiếu nghĩa", lost, sorted(set(fail))[:12])
