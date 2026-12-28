// Dựng lộ trình cá nhân từ câu trả lời. Không dùng AI: cùng câu trả lời luôn cho cùng lộ trình.
import type { Stage } from "./curriculum";
import type { Question } from "./lessons";
import type { WordSet } from "./vocabulary-index";

export type Goal = "daily" | "travel" | "study" | "work" | "movies";
export type Weak = "listen" | "speak" | "words" | "react";
export type Answers = {
  goals: Goal[]; // chọn được nhiều mục tiêu
  level: Stage["id"];
  topics: string[]; // mã khóa học muốn ưu tiên
  weak: Weak;
  minutes: 10 | 20 | 30 | 40;
  weekdays: number[]; // 0 là Chủ nhật
  weeks: 4 | 8 | 12;
};

/** Mỗi việc là một mã ngắn, để lưu được cả lộ trình trong vài KB:
 *  d nghe hội thoại, w thẻ từ của bài, n luyện nói, k câu hỏi cuối bài, r nghe lại, s nói lại, p đóng vai,
 *  b học bộ từ, x kiểm tra lại bộ từ, o ôn từ đến hạn, t bài kiểm tra 10 câu. */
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

/** Hai câu cho mỗi trình độ, xếp từ dễ đến khó. */
export const placement: Question[] = [
  { q: "Có người hỏi: “What's your name?” Bạn trả lời thế nào?", options: ["I'm fine, thanks.", "My name is Linh.", "I'm twenty."], answer: 1, why: "" },
  { q: "Chọn câu đúng.", options: ["She have a brother.", "She has a brother.", "She is have a brother."], answer: 1, why: "" },
  { q: "Bạn muốn gọi một ly cà phê. Câu nào lịch sự?", options: ["Can I get a coffee, please?", "Give me coffee now.", "I am a coffee."], answer: 0, why: "" },
  { q: "“I went to the market yesterday.” Người nói đi chợ khi nào?", options: ["Ngày mai", "Mỗi ngày", "Hôm qua"], answer: 2, why: "" },
  { q: "Chọn từ còn thiếu: “I've lived here ___ three years.”", options: ["since", "for", "from"], answer: 1, why: "" },
  { q: "“Could you speak up a little?” Người nói muốn gì?", options: ["Bạn nói to hơn một chút", "Bạn nói ít lại", "Bạn đứng lên"], answer: 0, why: "" },
];
export const levelFor = (right: number): Stage["id"] => (right >= 5 ? "deep" : right >= 3 ? "shallow" : "sand");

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

export const minutesOf = (t: Task) => (t[0] === "b" ? 10 : 5);
const CHECK = 6; // cứ 6 buổi có một buổi ôn và kiểm tra

export function buildPlan(a: Answers, stages: Stage[], sets: WordSet[], done: string[] = [], known: string[] = []): Task[][] {
  const lessons = pickLessons(a, stages, done);
  const words = pickSets(a, sets, known);
  const seen: string[] = [];
  const learned: string[] = [];
  const half: Task[][] = []; // nửa bài: nghe và học từ, rồi hôm sau nói và trả lời câu hỏi
  let again = 0;

  const part = (): Task[] => {
    if (!half.length) {
      const l = lessons.shift();
      if (l) {
        half.push([`d:${l}`, `w:${l}`], [`n:${l}`, `k:${l}`]);
        seen.push(l);
      } else {
        // Hết bài mới: học lại các bài cũ, lần này nghe lại rồi nói lại
        const pool = seen.length ? seen : done;
        const old = pool[again++ % (pool.length || 1)];
        half.push(old ? [`r:${old}`, `s:${old}`] : ["t"]);
      }
    }
    return half.shift()!;
  };
  const set = (): Task[] => {
    const s = words.shift();
    if (!s) return ["o"];
    learned.push(s);
    return [`b:${s}`];
  };
  let turn = 0;
  const focus = (kind: Weak = a.weak): Task[] => {
    // Quay lại bài cách đây vài buổi; những buổi đầu thì dùng bài gần nhất
    const pool = seen.length ? seen : done;
    const old = pool[Math.max(0, pool.length - 2 - (turn++ % 3))];
    if (kind === "words") {
      const s = learned[Math.max(0, learned.length - 2 - (turn % 3))];
      if (s) return [`x:${s}`];
    }
    if (!old) return [];
    return [`${kind === "speak" ? "s" : kind === "react" ? "p" : "r"}:${old}`];
  };
  const other = (): Weak => (a.weak === "listen" ? "speak" : "listen");

  return Array.from({ length: a.weeks * a.weekdays.length }, (_, i) => {
    const review: Task[] = i ? ["o"] : [];
    let day: Task[];
    if (i % CHECK === CHECK - 1) {
      day = ["o", "t"];
      if (a.minutes >= 20) day.push(...set());
      if (a.minutes >= 30) day.push(...focus(), ...focus(other()));
      if (a.minutes >= 40) day.push(...part());
    } else if (a.minutes === 10) {
      const step = (i - Math.floor(i / CHECK)) % 4;
      day = step === 1 ? set() : step === 3 ? [...review, ...focus()] : part();
    } else if (a.minutes === 20) day = [...part(), ...(i % 2 ? [...review, ...focus()] : set())];
    else if (a.minutes === 30) day = [...review, ...part(), ...set(), ...focus()];
    else day = [...review, ...part(), ...part(), ...set(), ...focus()];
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
export const dateText = (day: number) => {
  const d = new Date(day * 86400000);
  return `${weekdayNames[d.getUTCDay()]}, ${d.getUTCDate()}/${d.getUTCMonth() + 1}`;
};
