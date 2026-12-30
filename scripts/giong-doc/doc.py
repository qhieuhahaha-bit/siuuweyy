"""Thu giọng cho mọi câu trong danh sách bằng Kokoro-82M (giấy phép Apache 2.0), lưu vào public/giong. Bỏ qua câu đã có.

python scripts/giong-doc/doc.py cau.jsonl model-nn.onnx thu-muc-giong [so-tien-trinh]
Cần: pip install onnxruntime kokoro-onnx misaki spacy lameenc numpy pyworld. Trọng số và giọng: hexgrad/Kokoro-82M.
model-nn.onnx là mô hình đã qua nhan-nha.py.
"""
import json, os, sys
from multiprocessing import Pool
import numpy as np

SR = 24000
# tên giọng trong lib/voices.ts: (giọng Kokoro, độ nhấn nhá, nhân cao độ)
VOICE = {"nu": ("af_heart", 5.0, 1), "nu-tram": ("af_heart", 5.0, 0.87), "nam": ("am_fenrir", 5.0, 1), "nam-tram": ("am_fenrir", 5.0, 0.87)}
OUT = os.path.join(os.path.dirname(__file__), "../../public/giong")


def start(model, voices):
    global K
    import onnxruntime as ort
    from kokoro_onnx.tokenizer import Tokenizer
    o = ort.SessionOptions()
    o.intra_op_num_threads = 1
    K = (ort.InferenceSession(model, o, providers=["CPUExecutionProvider"]), Tokenizer(), voices, {})


def tidy(a):
    """Cắt khoảng lặng hai đầu, cân độ to giữa các giọng."""
    e = np.convolve(np.abs(a), np.ones(240) / 240, "same")
    on = np.flatnonzero(e > 0.012 * max(e.max() / 0.2, 0.3))
    a = a[max(0, on[0] - 1200) : on[-1] + 3600].copy()
    n = 240
    a[:n] *= np.linspace(0, 1, n)
    a[-n * 4 :] *= np.linspace(1, 0, n * 4)
    loud = a[np.convolve(np.abs(a), np.ones(n) / n, "same") > 0.02]
    a *= min(0.11 / np.sqrt(np.mean(loud**2)), 3)
    return np.where(np.abs(a) > 0.8, np.sign(a) * (0.8 + 0.18 * np.tanh((np.abs(a) - 0.8) / 0.18)), a)


def rise(a, semis=7.0, span=0.42):
    """Nâng cao độ ở cuối câu hỏi có/không. Kokoro gần như luôn hạ giọng, kể cả khi có dấu hỏi."""
    import pyworld as pw
    f, t = pw.harvest(a.astype(np.float64), SR, frame_period=5)
    loud = np.convolve(np.abs(a), np.ones(480) / 480, "same")[np.minimum((t * SR).astype(int), len(a) - 1)]
    on = np.flatnonzero((f > 0) & (loud > 0.12 * loud.max()))
    last = on[-1]
    first = max(on[0], last - int(span / 0.005))
    base = np.median(f[on])
    k = np.clip((np.arange(len(f)) - first) / (last - first), 0, 1)
    goal = base * 2 ** ((-1.5 + (semis + 1.5) * k**1.3) / 12)
    mix = np.clip(k * 5, 0, 1)
    g = np.where(f > 0, np.exp((1 - mix) * np.log(np.maximum(f, 1)) + mix * np.log(goal)), 0)
    y = pw.synthesize(g, pw.cheaptrick(a.astype(np.float64), f, t, SR), pw.d4c(a.astype(np.float64), f, t, SR), SR, 5)[: len(a)]
    y = np.pad(y, (0, len(a) - len(y)))
    w = np.clip((np.arange(len(a)) - (first * 0.005 - 0.03) * SR) / (0.03 * SR), 0, 1)
    return a * (1 - w) + y * w


def last_word(a):
    """Lấy phần sau khoảng lặng dài nhất: từ đơn đọc trong câu nghe rõ hơn đọc trơ trọi."""
    e = np.convolve(np.abs(a), np.ones(360) / 360, "same")
    q = e < 0.012 * max(e.max() / 0.2, 0.3)
    on = np.flatnonzero(~q)
    best, end, st = 0, 0, None
    for n in range(on[0], on[-1]):
        if q[n]:
            st = n if st is None else st
        elif st is not None:
            if n - st > best:
                best, end = n - st, n
            st = None
    return a[max(0, end - 1500) :]


def one(x):
    import lameenc
    s, t, folder, cache = K
    v, sway, shift = VOICE[x["voice"]]
    v = x.get("how", {}).get("voice", v)
    if v not in cache:
        cache[v] = np.fromfile(f"{folder}/{v}.bin", dtype=np.float32).reshape(-1, 1, 256)
    how = x.get("how", {})  # cách đọc đã nghe kiểm cho từng từ đơn, xem tu-don.json
    ids = t.tokenize(how.get("lead", "") + x["ph"])
    a = s.run(None, {"input_ids": np.array([[0, *ids, 0]], np.int64), "style": cache[v][how.get("style", len(ids))], "speed": np.array([how.get("speed", x["speed"])], np.float32), "sway": np.array([sway], np.float32), "shift": np.array([shift], np.float32)})[0].reshape(-1)
    if "lead" in how:
        a = last_word(a)
    a = tidy(rise(a) if x.get("up") else a)
    m = lameenc.Encoder()
    m.set_bit_rate(32), m.set_in_sample_rate(SR), m.set_channels(1), m.set_quality(2), m.silence()
    data = bytes(m.encode((a * 32767).astype(np.int16).tobytes()) + m.flush())
    tmp = f"{OUT}/{x['file']}.tmp"
    with open(tmp, "wb") as f:
        f.write(data)
    os.replace(tmp, f"{OUT}/{x['file']}.mp3")
    return len(a) / SR


if __name__ == "__main__":
    from phien_am import phonemes
    todo = [json.loads(l) for l in open(sys.argv[1], encoding="utf8")]
    os.makedirs(OUT, exist_ok=True)
    todo = [x for x in todo if not os.path.exists(f"{OUT}/{x['file']}.mp3")]
    words = json.load(open(os.path.join(os.path.dirname(__file__), "tu-don.json"), encoding="utf8"))
    for x in todo:
        x["ph"] = phonemes(x["text"])
        if x["voice"] == "nu" and x["speed"] == 0.85 and " " not in x["text"]:
            x["how"] = words.get(x["text"], {"lead": "ðə wˈɜɹd ɪz: ", "speed": 0.85})
    print(len(todo), "câu cần thu", flush=True)
    total = 0
    with Pool(int(sys.argv[4]) if len(sys.argv) > 4 else 4, start, sys.argv[2:4]) as pool:
        for n, sec in enumerate(pool.imap_unordered(one, todo, 4), 1):
            total += sec
            if n % 200 == 0:
                print(n, round(total / 60), "phút", flush=True)
    print("xong", len(todo), round(total / 60), "phút")
