import { dictations, type Dictation } from "./dictation";
import { groups as longGroups, folders as longFolders } from "./library-index";
import { easy } from "./library-easy";
import { personGender } from "./pictures";
import { shadows, type Band, type Shadow } from "./shadowing";
import { clipUrl } from "./speech";
import { castDialogue, hash } from "./voices";
import type { Vocab } from "./words";

/** seconds chỉ có ở bài dài; bài đó nằm trong /bai-nghe và chỉ tải khi mở. */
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

type Row = [string, string, string, number, number];
const longEntry = ([i, band, t, seconds, n]: Row): Entry => ({ id: i, band: band as Band, title: t, seconds, note: `${Math.floor(seconds / 60)} phút ${seconds % 60} giây, ${n} đoạn` });
const pick = (list: [string, string, string][]) => list.map(([id, title, ids]) => ({ id: `de-${id}`, title, entries: easy.filter((e) => ids.split(" ").includes(e[0])).map(longEntry).sort(byBand) }));
const easyThemes: [id: string, title: string, ids: string][] = [
  ["nha", "Nhà cửa và gia đình", "de-ngay de-gia-dinh de-can-ho"],
  ["ngoai", "Ra ngoài mỗi ngày", "de-quan-ca-phe de-di-cho de-hoi-duong de-mua-ao"],
  ["vui", "Bạn bè và cuối tuần", "de-ban-moi de-goi-dien de-o-bien"],
  ["khac", "Thời tiết và sức khỏe", "de-thoi-tiet de-di-kham"],
];
const easyLong: Group = {
  id: "de", title: "Bài dài cho người mới", note: "Trình độ A1, câu ngắn, đọc chậm, mỗi bài từ 2 phút. Bài do RonalHieu English soạn, giọng đọc máy.",
  folders: pick(easyThemes),
};
const hardThemes: [id: string, title: string, ids: string][] = [
  ["hoi-thoai", "Hội thoại công việc và đời sống", "de-phong-van de-thuong-luong de-lam-tu-xa de-lanh-dao de-tri-tue de-thue-nha de-khieu-nai de-xe-dien"],
  ["chuyen", "Chuyện kể của người trẻ", "de-hoc-nau de-chay-bo de-tinh-nguyen de-tiet-kiem de-ca-phe"],
  ["hoc-tap", "Học tập và trí nhớ", "de-ghi-nho de-ky-uc de-song-ngu de-dich-thuat de-tri-hoan de-that-bai"],
  ["suy-nghi", "Cách ta suy nghĩ và quyết định", "de-chu-y de-thien-kien de-chi-phi-chim de-tin-gia de-quang-cao de-toi-gian"],
  ["suc-khoe", "Công việc, giao tiếp và sức khỏe", "de-kiet-suc de-phan-hoi de-im-lang de-ngu de-khang-sinh"],
  ["xa-hoi", "Xã hội và văn hóa", "de-rieng-tu de-thoi-trang de-du-lich-qua-tai de-thanh-pho de-bao-tang de-am-nhac"],
  ["moi-truong", "Thiên nhiên và môi trường", "de-rung-ngap-man de-nang-luong de-lang-phi de-dai-duong"],
];
const hardLong: Group = {
  id: "kho", title: "Bài dài nâng cao", note: "Trình độ B1 đến C1, tốc độ gần với nói thật, mỗi bài khoảng 2 phút. Bài do RonalHieu English soạn, giọng đọc máy.",
  folders: pick(hardThemes),
};
const long: Group[] = longGroups.map(([id, title, note]) => ({
  id, title, note,
  folders: longFolders.filter((f) => f[0].startsWith(`${id}-`)).map(([fid, name, list]) => ({
    id: fid, title: name,
    entries: list.map(longEntry),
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
  return [{ id: "ngan", title: "Hội thoại ngắn", note: "Mỗi bài dưới một phút, có nghĩa tiếng Việt từng câu, đủ từ A1 đến C1.", folders }, easyLong, hardLong, ...long];
}
export const library = { h: build("h"), c: build("c") };

/** p: phiên âm từng chữ, cách nhau bằng khoảng trắng. t: đầu và cuối của từng chữ, tính bằng phần trăm giây, -1 là không có. */
export type Mark = { p: string; t?: number[] };
/** Bài dài: s là [giây bắt đầu, giây kết thúc, câu, nghĩa, mốc từng chữ, phiên âm]. link rỗng: bài tự soạn, giọng máy. m: nghĩa do máy dịch. */
export type LongLesson = { title: string; link: string; m?: 1; s: [number, number, string, string, number[], string][]; w: (Vocab & { level: string })[] };
export const audioOf = (id: string) => `/bai-nghe/${id}.mp3`;
const kept = new Map<string, Promise<unknown>>();
function load<T>(url: string): Promise<T> {
  let p = kept.get(url);
  if (!p) {
    p = fetch(url).then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))));
    p.catch(() => kept.delete(url));
    kept.set(url, p);
  }
  return p as Promise<T>;
}
export const loadLong = (id: string) => load<LongLesson>(`/bai-nghe/${id}.json`);
/** Bài ngắn: mỗi câu có phiên âm và mốc từng chữ theo tên tệp thu. */
export const loadMarks = (id: string) => load<Record<string, { p: string; t: Record<string, number[]> }>>(`/chu/${id}.json`);
