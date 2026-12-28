import { linking, melody, plain, ruleText, sounds, type Example, type Rule, type Sound } from "./ipa";
import { moreExamples, unclear } from "./ipa-rules";
import { firstMeanings, morePairs, moreWords, wordSounds } from "./ipa-words";

export type SoundWord = { show: string; vi?: string };
const examples = Object.fromEntries(Object.entries(moreExamples).map(([id, t]) => [id, t.split("\n").map((l) => { const [show, vi] = l.split("|"); return { show, vi }; })]));
/** Mỗi quy tắc 60 câu: 3 câu đầu trong ipa.ts, 57 câu thêm. */
export const fullRule = (r: Rule): Rule => ({ ...r, examples: [...r.examples, ...(examples[r.id] ?? [])] });
export const allLinking = linking.map(fullRule);
export const allMelody = melody.map(fullRule);
const extra = (s: Sound): SoundWord[] => moreWords[s.id].split(";").map((x) => { const [show, vi] = x.split("|"); return { show, vi }; });
export const wordsOf = (s: Sound): SoundWord[] => [...s.words.map((show) => ({ show, vi: firstMeanings[plain(show)] })), ...extra(s)];
export const pairsOf = (s: Sound) => (morePairs[s.id] ?? "").split(" ").filter(Boolean).map((p) => p.split("/") as [string, string]);

/** Video dạy khẩu hình của kênh Sounds American; phần nối âm và ngữ điệu của kênh Rachel's English. */
const clips: Record<string, string> = {
  "i-dai": "PIu5WDIco0I", "i-ngan": "Ok_HG-0lNCA", e: "OLG3cCLcNiI", ae: "mynucZiy-Ug", a: "R5CY1UniS68", "o-mo": "pr_KAu-_Hmo", "u-ngan": "moLTR-dLQQY", "u-dai": "lkM6CKBM2ns", "a-ngan": "X1utTZqC3AI", schwa: "m1mDSUSwNls", er: "6ppOrwjvslc",
  ei: "0RXzfRcjk-s", ai: "8uD-GuuSgyk", oi: "ZfjPBN22mK8", au: "-V690OA75bA", ou: "4kPJLHiiGdU",
  p: "V_n_rUKQSew", b: "LbCOXRz7Uf8", t: "mLlotV_0dRI", d: "N73xPe0x79g", k: "zxrveu6yu6E", g: "vP5XKYvxe0Q", f: "05f62-73nrY", v: "U5Oro6v0klg", "th-nhe": "qC0l6GQZtM4", "th-rung": "EZb_EWVCUoE", s: "6hWPXaPXrnQ", z: "ky7Jh9Bbjts", sh: "wINb4HFguck", zh: "k8ImSmVOSVA", ch: "WoyI_omRpcw", j: "zJJ3hhHtjtI",
  m: "tkiN8BsBEfA", n: "1eyr7O4TFmI", ng: "5xVq8T88oJw", h: "dV6At0g4n78", l: "JamM8TgB_AA", r: "q5a2-KuHkBU", w: "nMB5mX_PGHQ", y: "1G8SCotE2yg",
  "phu-nguyen": "7tsljuK4f2E", "phu-phu": "6ziKkSig0jM", "nguyen-nguyen": "cgbKlupt7l8", "t-mem": "mUupfHhOnHg", "bien-am": "hr2BePfVll8", "nhan-tu": "2mS7w_np2Nw", "cau-ke": "p8DJFNjZiIM", "cau-hoi-co-khong": "Aoj4HZlLQBY", "cau-hoi-wh": "Aoj4HZlLQBY",
};
export const videoOf = (id: string) => (clips[id] ? `https://www.youtube.com/watch?v=${clips[id]}` : undefined);

export const mix = <T,>(l: T[]): T[] => l.map((x) => [Math.random(), x] as const).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
const code = "0123456789abcdefghijklmnopqrstuvwxyzABCD";
let index: Map<string, Set<string>> | null = null;
const inWord = () => (index ??= new Map(wordSounds.split(" ").map((x) => { const [w, c] = x.split(":"); return [w, new Set([...c].map((k) => sounds[code.indexOf(k)].id))]; })));

/** Các dạng câu hỏi. Đáp án đúng luôn nằm trong dữ liệu, máy tự chấm. */
export type Ask =
  | { kind: "pair"; words: [string, string]; answer: number }
  | { kind: "has"; ipa: string; options: string[]; answer: number; show: string }
  | { kind: "say"; text: string; show: string; word: boolean }
  | { kind: "link"; rule: Rule; e: Example }
  | { kind: "soft"; e: Example }
  | { kind: "fill"; e: Example; at: number }
  | { kind: "stress"; e: Example }
  | { kind: "tone"; e: Example; up: boolean }
  | { kind: "tune"; e: Example; up: boolean };

/** 10 câu cho một âm. Không có cặp dễ nhầm thì thay bằng câu tìm từ. */
export function soundDrill(s: Sound, mic: boolean): Ask[] {
  const words = mix(wordsOf(s));
  const map = inWord();
  const others = [...map].filter(([, set]) => !set.has(s.id)).map(([w]) => w);
  const has = (w: SoundWord): Ask => {
    const options = mix([plain(w.show), ...mix(others).slice(0, 3)]);
    return { kind: "has", ipa: s.ipa, options, answer: options.indexOf(plain(w.show)), show: w.show };
  };
  const say = (w: SoundWord): Ask => ({ kind: "say", text: plain(w.show), show: w.show, word: true });
  const pair = mix(pairsOf(s)).slice(0, 4).map((words): Ask => ({ kind: "pair", words, answer: Math.random() < 0.5 ? 0 : 1 }));
  const nSay = mic ? 3 : 0;
  const nHas = 10 - pair.length - nSay;
  return [...pair, ...words.slice(0, nHas).map(has), ...words.slice(nHas, nHas + nSay).map(say)];
}
/** 10 câu trộn từ nhiều âm. */
export const mixedSounds = (mic: boolean) => mix(sounds).slice(0, 10).map((s, i) => { const d = soundDrill(s, mic); return d[i < 4 ? 0 : i < 7 || !mic ? 5 : 9]; });

export const tokens = (show: string) => show.replace(/ [↗↘]$/, "").split(/[ ‿]/);
/** Vị trí các chỗ nối: số i là khoảng giữa từ i và từ i + 1. */
export const joins = (show: string) => [...show.matchAll(/[ ‿]/g)].flatMap((m, i) => (m[0] === "‿" ? [i] : []));

export function linkDrill(rules: Rule[], mic: boolean): Ask[] {
  const pool = rules.length > 1 ? Array.from({ length: 10 }, (_, i) => rules[i % rules.length]).map((r) => ({ r, e: mix(r.examples)[0] })) : mix(rules[0].examples).slice(0, 10).map((e) => ({ r: rules[0], e }));
  return pool.map(({ r, e }, i): Ask => {
    const j = joins(e.show);
    const turn = i % 10 < 4 ? 0 : i % 10 < (mic ? 7 : 10) ? 1 : 2;
    if (turn === 2) return { kind: "say", text: ruleText(e.show), show: e.show, word: false };
    if (turn === 1 && j.length) return { kind: "fill", e, at: j[Math.floor(Math.random() * j.length)] };
    return r.id === "t-mem" ? { kind: "soft", e } : { kind: "link", rule: r, e };
  });
}
export function tuneDrill(rules: Rule[], mic: boolean): Ask[] {
  const one = rules.length === 1 ? rules[0].id : "";
  const get = (id: string) => mix(allMelody.find((r) => r.id === id)!.examples);
  const clear = (id: string) => get(id).filter((e) => !unclear.has(e.show));
  const up = clear("cau-hoi-co-khong"), down = mix([...clear(one && one !== "cau-hoi-co-khong" && one !== "nhan-tu" ? one : "cau-hoi-wh").slice(0, 10), ...(one ? [] : get("cau-ke").slice(0, 10))]);
  const stress = get("nhan-tu").map((e): Ask => ({ kind: "stress", e }));
  if (one === "nhan-tu") return [...stress.slice(0, mic ? 7 : 10), ...(mic ? get("nhan-tu").slice(0, 3).map((e): Ask => ({ kind: "say", text: ruleText(e.show), show: e.show, word: false })) : [])];
  // Nghe xen kẽ câu lên giọng và câu xuống giọng thì mới phải phân biệt
  const tone = mix([...up.slice(0, 4), ...down.slice(0, 4)]).map((e): Ask => ({ kind: "tone", e, up: e.show.includes("↗") }));
  const say = mix([...up.slice(4, 8), ...down.slice(4, 8)]).map((e): Ask => ({ kind: "tune", e, up: e.show.includes("↗") }));
  if (one) return mic ? [...tone.slice(0, 6), ...say.filter((x) => x.kind === "tune" && x.up === (one === "cau-hoi-co-khong")).slice(0, 4)] : tone;
  return [...stress.slice(0, 4), ...tone.slice(0, mic ? 3 : 6), ...(mic ? say.slice(0, 3) : [])];
}
