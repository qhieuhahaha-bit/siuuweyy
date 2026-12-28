"""Đưa nghĩa do người soạn (content/thu-vien/dich) vào các bài đã xuất, giữ nguyên mốc từng chữ. Chạy sau khi sửa hoặc thêm bản dịch: python scripts/bai-nghe/nghia.py"""
import glob, json, os
R = os.path.abspath(os.path.dirname(__file__) + "/../..") + "/"
n = 0
for f in glob.glob(R + "content/thu-vien/dich/*.json"):
    p = R + "public/bai-nghe/" + os.path.basename(f)
    if not os.path.exists(p):
        continue
    vi, d = json.load(open(f, encoding="utf8")), json.load(open(p, encoding="utf8"))
    old = json.dumps(d)
    if len(d["s"][0]) < 6 or any(not vi.get(s[2]) for s in d["s"]):
        print("bỏ qua", os.path.basename(f), "chưa có mốc" if len(d["s"][0]) < 6 else "thiếu câu")
        continue
    d.pop("m", None)
    for s in d["s"]:
        s[3] = vi[s[2]]
    if json.dumps(d) != old:
        json.dump(d, open(p, "w", encoding="utf8"), ensure_ascii=False, separators=(",", ":"))
        n += 1
print("đã cập nhật", n, "bài")
