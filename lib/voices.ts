/** Chọn giọng đọc có sẵn trên máy: đúng nam nữ, mỗi người trong đoạn một giọng. */
export type Gender = "f" | "m";
/** seed đổi giọng giữa các bài; nth là người thứ mấy cùng giới trong đoạn; soft: chọn giọng nữ dịu, dễ nghe nhất. */
export type Role = { gender: Gender; seed: number; nth: number; soft?: boolean };

// Trình duyệt không cho biết giọng nam hay nữ, chỉ có tên giọng của Windows, macOS, iOS, Edge và Chrome.
const women = /\b(female|google us english|zira|hazel|susan|heera|linda|catherine|jenny|aria|michelle|ana|emma|ava|sonia|libby|maisie|natasha|clara|neerja|jane|nancy|sara|emily|leah|luna|molly|yan|rosa|imani|asilia|samantha|allison|zoe|nicky|joelle|noelle|karen|moira|tessa|fiona|kate|serena|martha|veena|isha|victoria|vicki)\b/i;
const men = /\b(male|david|mark|george|james|ravi|richard|sean|guy|christopher|eric|roger|steffan|andrew|brian|ryan|thomas|william|liam|prabhat|mitchell|connor|luke|wayne|abeo|chilemba|elimu|daniel|oliver|arthur|aaron|alex|tom|evan|nathan|rishi|gordon|lee)\b/i;
// Giọng rô-bốt và giọng vui của Apple, không hợp để học nghe
const odd = /\b(eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley|fred|ralph|junior|kathy|albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|espeak)\b/i;

// Giọng nữ Mỹ dịu và rõ, xếp theo thứ tự ưu tiên
const gentle = [/\bava\b/i, /\bjenny\b/i, /\bemma\b/i, /\baria\b/i, /\bsamantha\b/i, /google us english/i, /\ballison\b/i, /\bzira\b/i];
export const softRole: Role = { gender: "f", seed: 0, nth: 0, soft: true };

export const genderOf = (name: string): Gender | null => (women.test(name) ? "f" : men.test(name) ? "m" : null);
const accent = (v: SpeechSynthesisVoice) => (/en[-_]US/i.test(v.lang) ? 3 : /en[-_](GB|CA|AU)/i.test(v.lang) ? 2 : 0);
const score = (v: SpeechSynthesisVoice) => (/natural|neural|enhanced|premium|siri/i.test(v.name) ? 4 : /google/i.test(v.name) ? 2 : 0) + accent(v);

const english = (all: SpeechSynthesisVoice[]) => {
  const en = all.filter((v) => /^en/i.test(v.lang));
  const clean = en.filter((v) => !odd.test(v.name));
  return (clean.length ? clean : en).sort((a, b) => score(b) - score(a));
};
/** Tối đa bốn giọng tốt nhất của một giới; bỏ giọng kém hẳn khi đã có đủ giọng hay. */
function pool(all: SpeechSynthesisVoice[], gender: Gender) {
  const list = english(all).filter((v) => genderOf(v.name) === gender);
  const good = list.filter((v) => score(v) >= score(list[0]) - 1);
  return (good.length > 1 ? good : list).slice(0, 4);
}
export const genders = (all: SpeechSynthesisVoice[]) => ({ any: english(all).length > 0, f: pool(all, "f").length, m: pool(all, "m").length });

export function castVoice(all: SpeechSynthesisVoice[], role: Role): { voice?: SpeechSynthesisVoice; pitch: number } {
  if (role.soft) {
    const us = english(all).filter((v) => /en[-_]US/i.test(v.lang));
    for (const name of gentle) {
      const voice = us.find((v) => name.test(v.name));
      if (voice) return { voice, pitch: 1 };
    }
  }
  const list = pool(all, role.gender);
  // Hai người cùng giới mà máy chỉ có một giọng: chỉnh cao độ để vẫn phân biệt được
  if (list.length) return { voice: list[(role.seed + role.nth) % list.length], pitch: role.nth < list.length ? 1 : role.nth % 2 ? 0.88 : 1.12 };
  // Máy không có giọng của giới này: hạ hoặc nâng giọng đang có
  const spare = english(all)[0];
  const known = spare && genderOf(spare.name);
  const base = role.gender === "m" ? (known === "f" ? 0.6 : 0.75) : known === "m" ? 1.45 : 1.15;
  return { voice: spare, pitch: base + (role.nth % 2 ? 0.12 : 0) };
}

export const hash = (s: string) => [...s].reduce((n, c) => (n * 31 + c.charCodeAt(0)) % 9973, 7);
export const roleFor = (key: string): Role => ({ gender: hash(key) % 2 ? "f" : "m", seed: hash(key) >> 1, nth: 0 });

/** Phân vai cho cả đoạn hội thoại. */
export function castDialogue(names: string[], genderOfPerson: (who: string) => Gender, seed: number): Record<string, Role> {
  const count = { f: 0, m: 0 };
  const roles: Record<string, Role> = {};
  for (const who of names) {
    if (roles[who]) continue;
    const gender = genderOfPerson(who);
    roles[who] = { gender, seed, nth: count[gender]++ };
  }
  return roles;
}
