"""Tìm chỗ hết từ trong bản thu "từ. câu ví dụ" của kho từ vựng, để phần kiểm tra chỉ phát riêng từ đó.

node --experimental-strip-types --no-warnings scripts/bai-nghe/danh-sach-tu.mjs > tu.json
python scripts/bai-nghe/tu-vung.py tu.json      -> public/tu-vung/moc.json {từ: [đầu, cuối] phần trăm giây}
"""
import json, sys
from multiprocessing import Pool
import numpy as np
from chu import R, align, pcm, start


def one(x):
    en, f, ex = x
    a = pcm(f"/giong/{f}.mp3")
    t, _ = align(a, 0, len(a) / 32000, f"{en}. {ex}")
    n = len(en.split())
    if t[0] < 0 or t[2 * n - 1] < 0:
        return en, None
    w = np.frombuffer(a, "<i2").astype(float)
    k = len(w) // 160
    e = np.sqrt((w[: k * 160].reshape(k, 160) ** 2).mean(1))
    # chỗ im nhất giữa lúc hết từ và lúc câu ví dụ bắt đầu
    lo, hi = max(t[2 * n - 1] - 4, 0), max(t[2 * n - 1] + 4, t[2 * n] + 3)
    gap = e[lo:hi]
    quiet = np.flatnonzero(gap <= max(gap.min() * 1.5, e.max() * 0.012))
    return en, [max(0, t[0] - 3), int(lo + quiet[0]) + 1]


if __name__ == "__main__":
    L = json.load(open(sys.argv[1], encoding="utf8"))
    with Pool(4, start) as p:
        o = dict(p.imap(one, L, 20))
    print("từ", len(o), "không có mốc", [w for w, v in o.items() if not v])
    json.dump({w: v for w, v in o.items() if v}, open(R + "public/tu-vung/moc.json", "w", encoding="utf8"), ensure_ascii=False, separators=(",", ":"))
