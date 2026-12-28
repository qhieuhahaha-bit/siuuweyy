// Dựng lộ trình cá nhân từ câu trả lời. Không dùng AI: cùng câu trả lời luôn cho cùng lộ trình.
import type { Stage } from "./curriculum";
import type { Question } from "./lessons";
import { phaseOf, practiceQueues, type Phase } from "./phases";
import type { WordSet } from "./vocabulary-index";

export type Goal = "daily" | "travel" | "study" | "work" | "movies";
export type Weak = "listen" | "speak" | "words" | "react";
export type Answers = {
  goals: Goal[]; // chọn được nhiều mục tiêu
  level: Stage["id"];
  phase?: Phase; // lộ trình cũ chưa có
  topics: string[]; // mã khóa học muốn ưu tiên
  weak: Weak;
  minutes: 10 | 20 | 30 | 40;
  weekdays: number[]; // 0 là Chủ nhật
  weeks?: 4 | 8 | 12; // chỉ có ở lộ trình cũ
  words?: PerDay; // số từ mới mỗi buổi; lộ trình học hết kho từ
};

export type PerDay = 10 | 15 | 20 | 30;

/** Mỗi việc là một mã ngắn, để lưu gọn được cả lộ trình:
 *  d nghe hội thoại, w thẻ từ của bài, n luyện nói, k câu hỏi cuối bài, r nghe lại, s nói lại, p đóng vai,
 *  i luyện âm IPA, g ngữ pháp, h shadowing, c nghe chép, a trò chuyện với AI,
 *  o ôn từ đến hạn, t bài kiểm tra 10 câu,
 *  m:20 học 20 từ mới của buổi, z kiểm tra lại từ của các buổi vừa rồi, v kiểm tra nhanh từ dễ hơn trình độ.
 *  Chỉ có ở lộ trình cũ: b học bộ từ, x kiểm tra lại bộ từ. */
export type Task = string;

export const goals: { id: Goal; label: string; units: string[] }[] = [
  { id: "daily", label: "Nói chuyện hằng ngày", units: ["gia-dinh-ban-be", "an-uong", "mua-sam", "so-thich"] },
  { id: "travel", label: "Đi du lịch", units: ["di-lai", "an-uong", "mua-sam", "suc-khoe"] },
  { id: "study", label: "Học đại học, trao đổi sinh viên", units: ["truong-hoc", "nha-tro", "so-thich", "suc-khoe"] },
  { id: "work", label: "Thực tập và đi làm", units: ["phong-van", "dien-thoai", "truong-hoc", "so-thich"] },
  { id: "movies", label: "Hiểu phim, trò chuyện với người nước ngoài", units: ["so-thich", "gia-dinh-ban-be", "dien-thoai", "an-uong"] },
];
export const weaks: { id: Weak; label: string }[] = [
  { id: "listen", label: "Nghe không kịp" },
  { id: "speak", label: "Ngại nói, phát âm chưa rõ" },
  { id: "words", label: "Thiếu từ vựng" },
  { id: "react", label: "Biết từ nhưng nghĩ mãi mới nói được" },
];
export const weekdayNames = ["Chủ nhật", "Thứ hai", "Thứ ba", "Thứ tư", "Thứ năm", "Thứ sáu", "Thứ bảy"];

/** Ba câu cho mỗi giai đoạn: ngữ pháp, cách dùng, nghe. hear là câu được đọc lên. */
export const placement: (Question & { hear?: string })[] = [
  { q: "Chọn từ còn thiếu: “My sister ___ in a bank.”", options: ["work", "works", "working"], answer: 1, why: "" },
  { q: "Có người nói: “Nice to meet you!” Bạn đáp thế nào?", options: ["Nice to meet you, too!", "I'm twenty.", "Yes, please."], answer: 0, why: "" },
  { q: "Người nói dậy lúc mấy giờ?", hear: "I get up at six thirty every morning.", options: ["7 giờ 30", "6 giờ 13", "6 giờ 30"], answer: 2, why: "" },
  { q: "Chọn từ còn thiếu: “We ___ to the beach yesterday.”", options: ["went", "go", "goed"], answer: 0, why: "" },
  { q: "“Do you have this in a larger size?” Người nói muốn gì?", options: ["Mua thêm một cái", "Tìm cỡ lớn hơn", "Trả lại hàng"], answer: 1, why: "" },
  { q: "Người nói báo điều gì?", hear: "I'm sorry, but the kitchen closes in ten minutes.", options: ["Bếp mở cửa lúc mười giờ", "Bếp sắp đóng cửa", "Đồ ăn hết rồi"], answer: 1, why: "" },
  { q: "Chọn từ còn thiếu: “I've lived here ___ three years.”", options: ["since", "from", "for"], answer: 2, why: "" },
  { q: "“We've run out of milk.” Câu này nghĩa là gì?", options: ["Nhà hết sữa rồi", "Sữa bị đổ ra ngoài", "Chúng tôi chạy đi mua sữa"], answer: 0, why: "" },
  { q: "Người nói thấy khách sạn thế nào?", hear: "Although the hotel was expensive, we didn't regret staying there.", options: ["Đắt nên tiếc tiền", "Rẻ và tốt", "Đắt nhưng đáng tiền"], answer: 2, why: "" },
  { q: "Chọn cụm còn thiếu: “If she had called me, I ___ her.”", options: ["will help", "would have helped", "had helped"], answer: 1, why: "" },
  { q: "“That's easier said than done.” Câu này nghĩa là gì?", options: ["Nói thì dễ, làm mới khó", "Làm xong rồi hãy nói", "Việc này rất dễ"], answer: 0, why: "" },
  { q: "Người nói nghĩ gì về bộ phim?", hear: "I wouldn't say it was a bad film, but I'd hardly recommend it.", options: ["Phim rất dở", "Phim hay, nên xem", "Không dở, nhưng không khuyên xem"], answer: 2, why: "" },
];

// Bộ từ hợp với từng khóa học. Dấu * ở cuối: mọi bộ có mã bắt đầu như vậy.
const themes: Record<string, string[]> = {
  "chao-hoi": ["nguoi-va-dai-tu", "noi-chuyen", "giong-va-loi", "cam-xuc-va-con-nguoi*"],
  "so-va-thoi-gian": ["so-dem", "thoi-gian-trong-ngay", "ngay-thang-va-mua", "so-thu-tu-va-chu-so", "thoi-gian-va-trinh-tu"],
  "gia-dinh-ban-be": ["gia-dinh", "ban-be-va-moi-quan-he", "tinh-cach", "nguoi-than-va-cac-moc-doi", "tinh-net-con-nguoi", "tinh-ban-tinh-yeu", "cam-xuc-va-con-nguoi*"],
  "truong-hoc": ["truong-hoc", "doc-va-viet", "suy-nghi", "hoc-hanh", "mon-hoc-va-khoa-hoc", "suy-nghi-va-trao-doi*", "khoa-hoc-va-cong-nghe*"],
  "an-uong": ["do-an", "trai-cay-rau-va-do-uong", "nau-an-va-nha-bep", "di-an-ngoai", "do-an-nhieu-hon", "do-ngot-do-uong-va-an-vat", "di-lai-an-uong-va-the-thao*"],
  "mua-sam": ["mua-sam-va-tien-bac", "quan-ao", "mau-sac-va-hinh-dang", "mua-ban", "tien-nong", "mac-gi-hom-nay", "tu-mo-ta*"],
  "di-lai": ["di-chuyen-hang-ngay", "huong-di", "trong-thanh-pho", "xe-co", "di-du-lich", "di-may-bay", "tim-duong-va-khoang-cach", "o-khach-san", "tren-duong", "di-lai-an-uong-va-the-thao*"],
  "nha-tro": ["nha-cua", "do-dac-trong-nha", "trong-nha-va-do-dung", "giat-giu-viec-nha", "trong-bep", "do-vat-va-nha-cua*"],
  "so-thich": ["am-nhac-va-phim-anh", "the-thao", "tiec-va-dip-vui", "di-xem-phim", "so-thich-va-luc-ranh", "am-nhac-va-nghe-thuat", "nghe-thuat-va-phim-truyen*"],
  "suc-khoe": ["co-the", "suc-khoe", "om-dau", "nhin-tu-dau-toi-chan", "song-khoe", "suc-khoe-va-co-the*"],
  "dien-thoai": ["noi-chuyen", "may-tinh-va-mang", "dien-thoai-va-may-tinh", "noi-sao-cho-ro", "truyen-thong-va-mang-xa-hoi", "suy-nghi-va-trao-doi*"],
  "phong-van": ["cong-viec", "nghe-nghiep", "xin-viec", "di-lam", "trong-van-phong", "nghe-nghiep-khac", "cong-viec-va-kinh-doanh*"],
};
const inTheme = (set: string, unit: string) => (themes[unit] ?? []).some((t) => (t.endsWith("*") ? set.startsWith(t.slice(0, -1)) : t === set));
const order: Stage["id"][] = ["sand", "shallow", "deep"];

/** Khóa ưu tiên: chủ đề người học tự chọn đứng trước, rồi tới chủ đề hợp với mục tiêu. */
const priority = (a: Answers) => [...new Set([...a.topics, ...inTurn(goalUnits(a))])];
const goalUnits = (a: Answers) => goals.filter((g) => a.goals.includes(g.id)).map((g) => g.units);
/** Lấy lần lượt mỗi danh sách một phần tử, để mục tiêu nào cũng được học sớm. */
const inTurn = <T,>(lists: T[][]) => Array.from({ length: Math.max(0, ...lists.map((l) => l.length)) }, (_, i) => lists.flatMap((l) => l.slice(i, i + 1))).flat();

export function pickLessons(a: Answers, stages: Stage[], done: string[]) {
  const from = order.indexOf(a.level);
  const all = stages.flatMap((s) => s.units);
  const units = stages.filter((s) => order.indexOf(s.id) >= from).flatMap((s) => s.units);
  // Người mất gốc luôn bắt đầu bằng vài bài chào hỏi và số đếm, rồi tới chủ đề mình cần
  const base = a.level === "sand" ? ["chao-hoi", "so-va-thoi-gian"].flatMap((u) => all.find((x) => x.slug === u)?.lessons.slice(0, 2) ?? []) : [];
  const wanted = all.filter((u) => a.topics.includes(u.slug));
  const suited = inTurn(goalUnits(a).map((g) => units.filter((u) => g.includes(u.slug))));
  const list = [...base, ...[...wanted, ...suited, ...units].flatMap((u) => u.lessons)].map((l) => l.slug);
  return [...new Set(list)].filter((s) => !done.includes(s));
}

export function pickSets(a: Answers, sets: WordSet[], known: string[]) {
  const wanted = priority(a);
  return order.slice(order.indexOf(a.level)).flatMap((stage) => {
    const all = sets.filter((s) => s.stage === stage && !known.includes(s.slug));
    const themed = inTurn(wanted.map((u) => all.filter((s) => inTheme(s.slug, u))));
    const mine = [...new Set(themed)];
    const rest = all.filter((s) => !mine.includes(s));
    // Xen kẽ: một bộ từ thông dụng, một bộ theo chủ đề của người học
    const out: WordSet[] = [];
    while (mine.length || rest.length) out.push(...[rest.shift(), mine.shift()].filter((s) => s !== undefined));
    return out;
  }).map((s) => s.slug);
}

/** Bộ từ thuộc các chặng dễ hơn trình độ của người học. */
export const easySets = (a: Answers, sets: WordSet[]) => sets.filter((s) => order.indexOf(s.stage) < order.indexOf(a.level)).map((s) => s.slug);
export const EASY = 40; // số từ dễ được hỏi trong một lượt kiểm tra nhanh

const shortTalk = /^[a-z]+:(sh-|nc-|voa-)/;
/** Bài dài từ 2 phút, nói theo hay chép lại từng câu đều lâu hơn bài ngắn. */
export function minutesOf(t: Task) {
  if (t[0] === "m") return Math.ceil(Number(t.slice(2)) * 0.7);
  if ("hc".includes(t[0]) && !shortTalk.test(t)) return t[0] === "h" ? 15 : 20;
  return "bghca".includes(t[0]) ? 10 : 5; // luyện một âm (i), nghe, nói, ôn: 5 phút
}
const CHECK = 6; // cứ 6 buổi có một buổi kiểm tra lại từ và bài cũ
/** Hết từ mới thì vẫn đủ một tháng luyện nghe nói. */
export const sessionsFor = (a: Answers, words: number, easy: number) => Math.max(Math.ceil(words / a.words!), Math.ceil(easy / EASY), a.weekdays.length * 4);

/** words: số từ mới phải học, easy: số từ dễ cần kiểm tra nhanh. Lộ trình dài đúng bằng số buổi để học hết từ. */
export function buildPlan(a: Answers, stages: Stage[], words: number, easy: number, done: string[] = []): Task[][] {
  const lessons = pickLessons(a, stages, done);
  const { talk, other } = practiceQueues(phaseOf(a), a.minutes === 10);
  const kind = { listen: "c", speak: "h", react: "h", words: "g" }[a.weak];
  const first = other.findIndex((t) => t[0] === kind);
  if (first > 0) other.unshift(...other.splice(first, 1));
  const seen: string[] = [];
  const half: Task[][] = []; // nửa bài: nghe và học từ, rồi hôm sau nói và trả lời câu hỏi
  let [again, turn] = [0, 0];
  const sum = (d: Task[]) => d.reduce((n, t) => n + minutesOf(t), 0);
  /** Bài tiếp theo của hàng đợi mà vừa số phút còn lại; bài vừa lấy xuống cuối hàng. */
  const take = (queue: Task[], left: number): Task[] => {
    const at = queue.findIndex((t) => minutesOf(t) <= left);
    if (at < 0) return [];
    const [t] = queue.splice(at, 1);
    queue.push(t);
    return [t];
  };
  const shadow = (left: number) => take(talk, left);
  const skill = (left: number): Task[] => {
    const one = take(other, left);
    // Hai âm trong bảng âm thì học chung một buổi
    const pair = one[0]?.[0] === "i" && left >= 10 ? other.findIndex((t) => t[0] === "i" && t !== one[0]) : -1;
    if (pair < 0) return one;
    const [t] = other.splice(pair, 1);
    other.push(t);
    return [...one, t];
  };
  const part = (): Task[] => {
    if (!half.length) {
      const l = lessons.shift();
      if (l) {
        half.push([`d:${l}`, `w:${l}`], [`n:${l}`, `k:${l}`]);
        seen.push(l);
      } else {
        // Hết bài hội thoại mới: xen kẽ bài kỹ năng với nghe và nói lại bài cũ
        const pool = seen.length ? seen : done;
        const old = pool[Math.floor(again / 2) % (pool.length || 1)];
        half.push(again++ % 2 && old ? [`r:${old}`, `s:${old}`] : skill(10));
      }
    }
    return half.shift()!;
  };
  const focus = (weak: Weak): Task[] => {
    // Quay lại bài cách đây vài buổi; những buổi đầu thì dùng bài gần nhất
    const pool = seen.length ? seen : done;
    const old = pool[Math.max(0, pool.length - 2 - (turn++ % 3))];
    return old ? [`${{ speak: "s", react: "p", words: "w", listen: "r" }[weak]}:${old}`] : [];
  };
  const total = sessionsFor(a, words, easy);
  return Array.from({ length: total }, (_, i) => {
    const fresh = Math.min(a.words!, words - i * a.words!);
    let day: Task[] = [...(i ? ["o"] : []), ...(fresh > 0 ? [`m:${fresh}`] : []), ...(i * EASY < easy ? ["v"] : [])];
    const more: Task[] = [];
    const left = () => a.minutes - sum(more);
    if (i % CHECK === CHECK - 1) {
      day.push("z", "t");
      if (a.minutes >= 20) more.push(...shadow(a.minutes));
    } else if (a.minutes === 10) more.push(...[part, () => shadow(10), part, () => shadow(10), () => skill(10)][(i - Math.floor(i / CHECK)) % 5]());
    else {
      // Buổi nào cũng có shadowing, phần còn lại lần lượt là hội thoại, kỹ năng khác và điểm yếu
      more.push(...shadow(a.minutes));
      if (left() >= 10) more.push(...(a.minutes === 20 && i % 3 === 2 ? skill(left()) : part()));
      if (left() >= 10) more.push(...skill(left()));
      if (left() >= 5) more.push(...focus(a.weak));
    }
    day.push(...more);
    // Vừa học bài nào trong buổi thì phần luyện thêm của bài đó đổi sang kỹ năng khác
    day = day.map((t) => (t[0] === "s" && day.includes(`n${t.slice(1)}`) ? `r${t.slice(1)}` : t[0] === "r" && day.includes(`d${t.slice(1)}`) ? `s${t.slice(1)}` : t));
    return [...new Set(day)];
  });
}

/** Ngày của các buổi chưa học: buổi đầu là hôm nay nếu hôm nay là ngày học và chưa học xong. */
export const weekdayOf = (day: number) => (((day + 4) % 7) + 7) % 7;
export function datesFor(count: number, weekdays: number[], today: number, skipToday: boolean) {
  const out: number[] = [];
  for (let d = today + (skipToday ? 1 : 0); out.length < count && weekdays.length; d++) if (weekdays.includes(weekdayOf(d))) out.push(d);
  return out;
}
/** Tháng học xong, ví dụ "tháng 6 năm 2028". */
export const monthText = (day: number) => {
  const d = new Date(day * 86400000);
  return `tháng ${d.getUTCMonth() + 1} năm ${d.getUTCFullYear()}`;
};
export const dateText = (day: number) => {
  const d = new Date(day * 86400000);
  return `${weekdayNames[d.getUTCDay()]}, ${d.getUTCDate()}/${d.getUTCMonth() + 1}`;
};
