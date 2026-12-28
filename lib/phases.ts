import type { Stage } from "./curriculum";
import { dictations, grammar, long, shadows, sounds } from "./skill-index";

export type Phase = 1 | 2 | 3 | 4;
/** Bốn giai đoạn của lộ trình. Mỗi giai đoạn dùng một chặng bài học và một nhóm bài kỹ năng. */
export const phases: { id: Phase; name: string; goal: string; learn: string[]; output: string; stage: Stage["id"]; bands: string[]; links: { href: string; label: string }[] }[] = [
  {
    id: 1, name: "Xây nền tảng", stage: "sand", bands: ["A1"],
    goal: "Tạo được câu đơn giản và phát âm tương đối chính xác.",
    learn: ["Bảng âm IPA, các âm khó với người Việt và quy tắc nối âm cơ bản", "300 đến 400 từ thông dụng", "Các thì hiện tại đơn, hiện tại tiếp diễn, quá khứ đơn, tương lai", "Nói về bản thân, gia đình, việc học và sở thích"],
    output: "Tự giới thiệu bản thân trong 1 đến 2 phút.",
    links: [{ href: "/phat-am", label: "Phát âm IPA" }, { href: "/ngu-phap", label: "Ngữ pháp A1, A2" }, { href: "/tu-vung#sand", label: "Từ vựng Bờ cát" }, { href: "/shadowing?bai=sh-gioi-thieu", label: "Shadowing A1" }],
  },
  {
    id: 2, name: "Hình thành phản xạ", stage: "shallow", bands: ["A2"],
    goal: "Giữ được cuộc nói chuyện đơn giản trong tình huống quen thuộc.",
    learn: ["Thêm 500 đến 600 từ và cụm từ", "Nghe hội thoại ngắn và shadowing mỗi buổi", "Đặt câu hỏi và trả lời tự nhiên theo chủ đề, như Speaking Part 1", "Chủ đề: một ngày của bạn, sở thích, học tập, ăn uống, du lịch, bạn bè và gia đình, mua sắm"],
    output: "Nói chuyện 3 đến 5 phút về một chủ đề quen thuộc.",
    links: [{ href: "/shadowing?bai=sh-mot-ngay", label: "Shadowing A2" }, { href: "/nghe-chep?bai=nc-chuyen-nha", label: "Nghe chép A2" }, { href: "/ngu-phap", label: "Ngữ pháp A2" }, { href: "/chu-de", label: "Tình huống theo chủ đề" }],
  },
  {
    id: 3, name: "Mở rộng diễn đạt", stage: "deep", bands: ["B1"],
    goal: "Giải thích và trình bày được quan điểm của mình.",
    learn: ["Kể chuyện và thuật lại trải nghiệm", "Nói rõ nguyên nhân và kết quả", "Cụm từ hay đi cùng nhau và cụm động từ", "Nghe những đoạn dài hơn, hội thoại theo tình huống thật"],
    output: "Trò chuyện 10 đến 15 phút.",
    links: [{ href: "/shadowing?bai=sh-chuyen-di", label: "Shadowing B1" }, { href: "/nghe-chep?bai=nc-thoi-quen", label: "Nghe chép B1" }, { href: "/ngu-phap/nguyen-nhan-ket-qua", label: "Nối ý mạch lạc" }, { href: "/ngu-phap/cum-dong-tu", label: "Cụm động từ" }],
  },
  {
    id: 4, name: "Giao tiếp thực tế", stage: "deep", bands: ["B2", "C1"],
    goal: "Chủ động khi nói, hạn chế dịch từ tiếng Việt.",
    learn: ["Nói hoàn toàn bằng tiếng Anh trong lúc luyện", "Phản xạ với câu hỏi bất ngờ", "Nghe mà không cần phụ đề tiếng Việt", "Trình bày ý kiến và tranh luận đơn giản"],
    output: "Tham gia trò chuyện đời sống tương đối độc lập.",
    links: [{ href: "/giao-tiep-ai", label: "Trò chuyện với AI" }, { href: "/shadowing?bai=sh-lam-tu-xa", label: "Shadowing B2, C1" }, { href: "/nghe-chep?bai=nc-giac-ngu", label: "Nghe chép B2, C1" }, { href: "/ngu-phap/cau-bi-dong", label: "Ngữ pháp B2, C1" }],
  },
];

const hard = ["th-nhe", "th-rung", "s", "z", "sh", "ch", "j", "r", "l", "v", "i-ngan", "ae", "schwa", "er"];
/** Hàng đợi bài kỹ năng, mỗi phần tử khoảng 10 phút. Bắt đầu từ giai đoạn của người học rồi đi tiếp lên. */
export function skillQueue(from: Phase): string[][] {
  const pick = (list: typeof grammar, bands: string[], kind: string) => list.filter((x) => bands.includes(x[1])).map((x) => [`${kind}:${x[0]}`]);
  const pairs = (ids: string[]) => Array.from({ length: Math.ceil(ids.length / 2) }, (_, i) => ids.slice(i * 2, i * 2 + 2).map((s) => `i:${s}`)).filter((p) => p.length === 2);
  return phases.filter((p) => p.id >= from).flatMap((p) => {
    // Giai đoạn 1 học cả bảng âm; ai vào thẳng giai đoạn 2 thì ôn những âm người Việt hay sai
    const ipa = p.id === 1 ? pairs(sounds.map((s) => s[0])) : p.id === 2 && from === 2 ? pairs(hard) : [];
    const rows = [ipa, pick(grammar, p.id === 1 ? ["A1", "A2"] : p.bands, "g"), pick(shadows, p.bands, "h"), pick(dictations, p.bands, "c"), ...(p.id === 4 ? [[["a"], ["a"], ["a"], ["a"]]] : [])];
    return Array.from({ length: Math.max(...rows.map((r) => r.length)) }, (_, i) => rows.flatMap((r) => r.slice(i, i + 1))).flat();
  });
}

/** Hai hàng đợi cho lộ trình học hết kho từ: bài shadowing của mỗi buổi, và phát âm, ngữ pháp, nghe chép.
 *  short: chỉ lấy bài ngắn, cho người có 10 phút luyện mỗi buổi. */
export function practiceQueues(from: Phase, short: boolean) {
  const later = phases.filter((p) => p.id >= from);
  const mix = (a: string[], b: string[]) => Array.from({ length: Math.max(a.length, b.length) }, (_, i) => [...a.slice(i, i + 1), ...b.slice(i, i + 1)]).flat();
  const of = (list: typeof grammar, bands: string[], kind: string) => list.filter((x) => bands.includes(x[1])).map((x) => `${kind}:${x[0]}`);
  const talk = later.flatMap((p) => mix(of(shadows, p.bands, "h"), short ? [] : of(long, p.bands, "h")));
  const other = later.flatMap((p) => {
    const ipa = p.id === 1 ? sounds.map((s) => `i:${s[0]}`) : p.id === 2 && from === 2 ? hard.map((s) => `i:${s}`) : [];
    // Bài dài vừa shadowing thì khá lâu sau mới gặp lại ở phần nghe chép
    const dict = [...of(dictations, p.bands, "c"), ...(short ? [] : of(long, p.bands, "c").reverse())];
    const rest = mix(of(grammar, p.id === 1 ? ["A1", "A2"] : p.bands, "g"), dict);
    return [...mix(ipa, rest), ...(p.id === 4 ? ["a", "a", "a", "a"] : [])];
  });
  return { talk, other };
}

/** Phần tự đánh giá trước bài kiểm tra. */
export const selfRatings: { id: Phase; label: string; note: string }[] = [
  { id: 1, label: "Mình chào hỏi, nói tên và vài câu ngắn", note: "Muốn nói thêm thì bí từ." },
  { id: 2, label: "Mình hỏi đáp được vài phút về chuyện quen thuộc", note: "Ăn uống, sở thích, mua sắm." },
  { id: 3, label: "Mình kể chuyện và giải thích lý do được", note: "Thỉnh thoảng vẫn phải dừng lại tìm từ." },
  { id: 4, label: "Mình nêu ý kiến và tranh luận được", note: "Xem phim ít cần phụ đề tiếng Việt." },
];
export const PER_PHASE = 3;
/** Qua một bậc khi đúng ít nhất 2 trên 3 câu của bậc đó. */
export function testedPhase(right: boolean[]): Phase {
  let p = 1;
  while (p < 4 && right.slice((p - 1) * PER_PHASE, p * PER_PHASE).filter(Boolean).length >= 2) p++;
  return p as Phase;
}
/** Bài kiểm tra không đo được phần nói, nên nếu người học tự thấy yếu hơn thì lùi lại một bậc. */
export const phaseFor = (self: Phase, tested: Phase) => (self < tested ? (tested - 1) as Phase : tested);
/** Lộ trình tạo trước khi có bốn giai đoạn thì suy ra từ chặng bài học. */
export const phaseOf = (a: { phase?: Phase; level: Stage["id"] }): Phase => a.phase ?? (a.level === "sand" ? 1 : a.level === "shallow" ? 2 : 3);
