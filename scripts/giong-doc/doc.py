"""Thu giọng cho mọi câu trong danh sách bằng Kokoro-82M (giấy phép Apache 2.0), lưu vào public/giong. Bỏ qua câu đã có.

python scripts/giong-doc/doc.py cau.jsonl model.onnx thu-muc-giong [so-tien-trinh]
Cần: pip install onnxruntime kokoro-onnx misaki spacy lameenc numpy. Trọng số và giọng: hexgrad/Kokoro-82M.
"""
import json, os, sys
from multiprocessing import Pool
import numpy as np

SR = 24000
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


def one(x):
    import lameenc
    s, t, folder, cache = K
    v = x["voice"]
    if v not in cache:
        cache[v] = np.fromfile(f"{folder}/{v}.bin", dtype=np.float32).reshape(-1, 1, 256)
    ids = t.tokenize(x["ph"])
    a = s.run(None, {"input_ids": np.array([[0, *ids, 0]], np.int64), "style": cache[v][len(ids)], "speed": np.array([x["speed"]], np.float32)})[0].reshape(-1)
    a = tidy(a)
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
    for x in todo:
        x["ph"] = phonemes(x["text"])
    print(len(todo), "câu cần thu", flush=True)
    total = 0
    with Pool(int(sys.argv[4]) if len(sys.argv) > 4 else 4, start, sys.argv[2:4]) as pool:
        for n, sec in enumerate(pool.imap_unordered(one, todo, 4), 1):
            total += sec
            if n % 200 == 0:
                print(n, round(total / 60), "phút", flush=True)
    print("xong", len(todo), round(total / 60), "phút")
