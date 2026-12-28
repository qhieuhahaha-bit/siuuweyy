"""Đổi câu tiếng Anh thành phiên âm cho Kokoro, có chỉnh riêng tên Việt và vài từ dễ đọc sai."""
import re
from misaki import en

words = {
    "Nguyen": "nwˈɪn", "Quoc": "kwˈɑk", "Hieu": "hjˈu", "Linh": "lˈɪn", "Ms": "mˌɪz", "Sara": "sˈɛɹə", "Anna": "ˈænə",
    "Hoa": "hwˈɑ", "Nhi": "njˈi", "Ngọc": "nˈɑk", "Bình": "bˈɪn", "Binh": "bˈɪn", "Minh": "mˈɪn", "Thu": "tˈu", "Lâm": "lˈʌm",
    "Giang": "zˈɑŋ", "Quỳnh": "kwˈɪn", "Hải": "hˈI", "Huy": "hwˈi", "Hue": "hwˈA", "Lan": "lˈɑn", "Trang": "ʧˈɑŋ", "Hoi": "hˈY", "Sapa": "sˈɑpə",
    "Nang": "nˈɑŋ", "Tuan": "twˈɑn", "Nam": "nˈɑm", "Lat": "lˈɑt", "Chi": "ʧˈi", "Ly": "lˈi", "Tet": "tˈɛt", "Gogh": "ɡˈO", "Darwin": "dˈɑɹwən", "Eww": "ˈiu", "Hmm": "hˈʌm",
    "headphone": "hˈɛdfˌOn", "headphones": "hˈɛdfˌOnz", "café": "kæfˈA", "café's": "kæfˈAz", "testified": "tˈɛstəfˌId", "denied": "dənˈId",
    "defied": "dəfˈId", "enquiry": "ˈɪnkwəɹi", "hometown": "hˈOmtˌWn", "blonde": "blˈɑnd", "bowed": "bˈWd",
    "transform": "tɹænsfˈɔɹm", "confine": "kənfˈIn", "consist": "kənsˈɪst", "invite": "ɪnvˈIt", "impress": "ɪmpɹˈɛs", "discard": "dɪskˈɑɹd",
    "Mai": "mˈI", "Emily": "ˈɛməli", "Ryan": "ɹˈIən", "Touché": "tuʃˈA", "verified": "vˈɛɹəfˌId", "whistleblowers": "wˈɪsᵊlblˌOəɹz",
    "refresh": "ɹəfɹˈɛʃ", "rewrite": "ɹiɹˈIt", "restart": "ɹistˈɑɹt", "athletic": "æθlˈɛTɪk", "athletics": "æθlˈɛTɪks",
    "Hermann": "hˈɜɹmən", "Ebbinghaus": "ˈɛbɪŋhˌWs", "Gio": "zˈʌ", "poorer": "pˈʊɹəɹ", "Wald": "wˈɔld", "Galapagos": "ɡəlˈɑpəɡəs", "Mariana": "mˌɛɹiˈænə", "Loftus": "lˈɔftəs", "Santa": "sˈæntə", "Claus": "klˈɔz", "Clement": "klˈɛmənt", "Clark": "klˈɑɹk", "Moore": "mˈʊɹ", "Moore's": "mˈʊɹz", "Moore’s": "mˈʊɹz", "Nicholas": "nˈɪkələs", "Ohio": "OhˈIO", "Vance": "vˈæns", "J.D": "ʤˌAdˈi", "St": "sˈAnt", "1789": "sˌɛvəntˈin ˌATi nˈIn", "1797": "sˌɛvəntˈin nˌIndi sˈɛvən",
}
phrases = [
    (r"\bAn(?=[.,?!]|$)", "ˈɑn"), (r"(?<=Hoi )An\b", "ˈɑn"), (r"(?<=Nguyen )Du\b", "zˈu"), (r"\bSon(?= Tra)", "sˈɑn"), (r"^bow(?=\. The actors)", "bˈW"),
]
_g = en.G2P(trf=False, british=False, fallback=None, unk="❓")


def phonemes(text: str) -> str:
    for pattern, p in phrases:
        text = re.sub(pattern, lambda m: f"[{m[0]}](/{p}/)", text)
    keys = "|".join(sorted(map(re.escape, words), key=len, reverse=True))
    text = re.sub(rf"(?<![\w\[])({keys})(?![\w\]])", lambda m: f"[{m[0]}](/{words[m[0]]}/)", text)
    p, tokens = _g(text)
    if "❓" in p:
        raise ValueError(f"Chưa có phiên âm: {text} -> {p}")
    # Từ đứng một mình phải được nhấn rõ, kể cả từ chức năng như "they", "you"
    if "ˈ" not in p and p.count("ˌ") == 1:
        p = p.replace("ˌ", "ˈ")
    # Bản thu "từ. Câu ví dụ.": từ đứng một mình đọc giống trong câu, để động từ không bị nhấn như danh từ
    if len(tokens) > 2 and tokens[1].text == ".":
        head = tokens[0]
        same = next((t for t in tokens[2:] if t.text.lower() == head.text.lower() and "ˈ" in (t.phonemes or "")), None)
        if same and same.phonemes != head.phonemes and head.phonemes and p.startswith(head.phonemes):
            p = same.phonemes + p[len(head.phonemes):]
    return p
