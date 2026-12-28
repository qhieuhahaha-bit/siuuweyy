import { dictations, type Dictation } from "./dictation";
import { groups as longGroups, folders as longFolders } from "./library-index";
import { personGender } from "./pictures";
import { shadows, type Band, type Shadow } from "./shadowing";
import { clipUrl } from "./speech";
import { castDialogue, hash } from "./voices";
import type { Vocab } from "./words";

/** seconds chỉ có ở bài dài cắt từ VOA; bài đó nằm trong /bai-nghe và chỉ tải khi mở. */
export type Entry = { id: string; band: Band; title: string; note: string; seconds?: number };
export type Folder = { id: string; title: string; entries: Entry[] };
export type Group = { id: string; title: string; note: string; folders: Folder[] };

const themes: [id: string, title: string, ids: string][] = [
  ["nha", "Gia đình và nhà cửa", "sh-gia-dinh nc-phong-cua-toi nc-chuyen-nha"],
  ["ngay", "Một ngày bình thường", "sh-mot-ngay nc-cuoi-tuan nc-thoi-quen"],
  ["ban", "Bạn bè và làm quen", "sh-gioi-thieu sh-ban-be"],
  ["an", "Ăn uống và gọi món", "sh-goi-mon voa-mon-tu"],
  ["mua", "Mua sắm", "sh-mua-sam nc-quyet-dinh"],
  ["dich", "Đi lại và du lịch", "sh-chuyen-di nc-o-san-bay voa-yellowstone"],
  ["hoc", "Học tập", "sh-hoc-tieng-anh sh-doi-nganh voa-shadowing"],
  ["viec", "Công việc", "sh-lam-tu-xa sh-dam-phan sh-that-bai voa-om-viec nc-nong-trai"],
  ["khoe", "Sức khỏe", "nc-giac-ngu"],
  ["vui", "Giải trí và sở thích", "sh-so-thich"],
  ["nghe", "Công nghệ quanh ta", "sh-mang-xa-hoi sh-tri-tue-nhan-tao"],
  ["xa", "Môi trường và xã hội", "nc-rac-nhua nc-ngon-ngu-mat-dan"],
];
const order = ["A1", "A2", "B1", "B2", "C1"];
const byBand = (a: Entry, b: Entry) => order.indexOf(a.band) - order.indexOf(b.band);

/** Hội thoại hai vai cũng dùng làm bài nghe chép: mỗi câu một đoạn, đúng giọng từng người. */
const asDictation = (s: Shadow): Dictation => {
  const roles = castDialogue(s.lines.map((l) => l.who), (who) => personGender(who, who === s.lines[0].who), hash(s.id));
  return { id: s.id, band: s.band, voice: "f", title: s.title, about: s.scene, segments: s.lines.map((l) => ({ en: l.en, vi: l.vi, src: clipUrl(l.en, roles[l.who]) })) };
};
export const shortDictation = (id: string) => dictations.find((d) => d.id === id) ?? shadows.filter((s) => s.id === id).map(asDictation)[0];
export const shortShadow = (id: string) => shadows.find((s) => s.id === id);

const long: Group[] = longGroups.map(([id, title, note]) => ({
  id, title, note,
  folders: longFolders.filter((f) => f[0].startsWith(`${id}-`)).map(([fid, name, list]) => ({
    id: fid, title: name,
    entries: list.map(([i, band, t, seconds, n]) => ({ id: i, band: band as Band, title: t, seconds, note: `${Math.floor(seconds / 60)} phút ${seconds % 60} giây, ${n} đoạn` })),
  })),
}));
function build(kind: "h" | "c"): Group[] {
  const own: Entry[] = kind === "h" ? [] : dictations.map((d) => ({ id: d.id, band: d.band, title: d.title, note: d.about }));
  const talks: (Entry & { theme?: string })[] = shadows.map((s) => ({ id: s.id, band: s.band, title: s.title, note: s.scene, theme: s.theme }));
  const all = [...talks, ...own];
  const folders = themes.map(([id, title, ids]) => {
    const list = ids.split(" ");
    return { id: `ngan-${id}`, title, entries: all.filter((e) => ("theme" in e && e.theme === id) || list.includes(e.id)).sort(byBand) };
  });
  return [{ id: "ngan", title: "Hội thoại ngắn", note: "Mỗi bài dưới một phút, có nghĩa tiếng Việt từng câu, đủ từ A1 đến C1.", folders }, ...long];
}
export const library = { h: build("h"), c: build("c") };

/** Bài dài: s là [giây bắt đầu, giây kết thúc, câu]. */
export type LongLesson = { title: string; link: string; s: [number, number, string][]; w: (Vocab & { level: string })[] };
export const audioOf = (id: string) => `/bai-nghe/${id}.mp3`;
const kept = new Map<string, Promise<LongLesson>>();
export function loadLong(id: string): Promise<LongLesson> {
  let p = kept.get(id);
  if (!p) {
    p = fetch(`/bai-nghe/${id}.json`).then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))));
    p.catch(() => kept.delete(id));
    kept.set(id, p);
  }
  return p;
}
