export const scenes = [
  { id: "quan-ca-phe", vi: "Quán cà phê", en: "You are a barista. The learner is a customer ordering at your cafe.", open: "Hi there! What can I get for you today?", hint: "I'd like a latte, please." },
  { id: "san-bay", vi: "Sân bay", en: "You are an airline check-in agent at an airport. The learner is a passenger checking in for a flight.", open: "Good morning! Where are you flying today?", hint: "I'm flying to Singapore." },
  { id: "khach-san", vi: "Khách sạn", en: "You are a hotel receptionist. The learner is a guest checking in.", open: "Welcome to our hotel! Do you have a reservation?", hint: "Yes, I have a reservation for two nights." },
  { id: "phong-van", vi: "Phỏng vấn thực tập", en: "You are a kind interviewer. The learner is applying for an internship.", open: "Good morning! Thanks for coming. Can you tell me about yourself?", hint: "I'm a third-year student, and I enjoy working with people." },
  { id: "lam-quen", vi: "Làm quen bạn mới", en: "You are a friendly new classmate meeting the learner for the first time.", open: "Hi! I'm Emma. Nice to meet you. What do you like to do for fun?", hint: "Nice to meet you too! I like listening to music." },
  { id: "hoi-duong", vi: "Hỏi đường", en: "You are a helpful local person. The learner is lost and asks you for directions.", open: "Hello! You look lost. Can I help you?", hint: "Yes, please. How do I get to the train station?" },
  { id: "mua-sam", vi: "Mua quần áo", en: "You are a shop assistant in a clothing store. The learner is a customer.", open: "Welcome! Are you looking for anything special?", hint: "I'm looking for a white shirt." },
  { id: "tu-do", vi: "Nói chuyện tự do", en: "You are a friendly chat partner talking about daily life, hobbies and movies.", open: "Hey! How is your day going?", hint: "It's going well, thanks. How about you?" },
] as const;
export const dailyLimit = 30; // đổi số này thì đổi cả trong supabase/migrations/0004_tu_vung_va_ai.sql
export const maxLength = 500;
export type Turn = { role: "user" | "model"; text: string };
export const levels = [
  { id: "sand", vi: "Mất gốc", en: "The learner is at A1 level. Use very short sentences and the most common words only." },
  { id: "shallow", vi: "Cơ bản", en: "The learner is at A2 level. Use short, simple sentences." },
  { id: "deep", vi: "Tự tin hơn", en: "The learner is at B1 level. Use natural everyday sentences and ask for reasons or details." },
] as const;

/** Khi chữ còn đang về: giấu dòng cuối nếu nó có thể là phần đầu của "Sửa câu:" hoặc "Gợi ý:". */
export function shownSoFar(text: string) {
  const cut = text.lastIndexOf("\n") + 1;
  const last = text.slice(cut).replace(/^\W+/u, "").toLowerCase();
  return ["sửa câu:", "gợi ý:"].some((m) => m.startsWith(last)) ? text.slice(0, cut).trimEnd() : text;
}

export const startsWithLabel = (text: string) => /^\W*(Sửa câu|Gợi ý)\W*:/iu.test(text);
/** Tách câu trả lời của AI: phần nói bằng tiếng Anh, phần sửa câu và câu gợi ý. */
export function splitReply(text: string) {
  const out = { say: "", fix: "", hint: "" };
  let at: keyof typeof out = "say";
  for (const line of text.split("\n")) {
    const m = line.match(/^\W*(Sửa câu|Gợi ý)\W*:\W*?(?=[\p{L}\p{N}"“']|$)(.*)$/iu);
    if (m) at = m[1].toLowerCase() === "gợi ý" ? "hint" : "fix";
    // Có lúc AI viết phần sửa câu lên trước: dòng tiếng Anh ngay sau đó vẫn là lời thoại
    else if (at !== "say" && line.trim() && (startsWithLabel(text) || !out.say.trim()) && !/[à-ãè-êìíò-õùúýăđơưạ-ỹ]/u.test(line.toLowerCase())) at = "say";
    out[at] += (out[at] ? "\n" : "") + (m ? m[2] : line);
  }
  return { say: out.say.trim() || (startsWithLabel(text) ? "" : text.trim()), fix: out.fix.trim(), hint: out.hint.replace(/["“”*]/g, "").trim().split("\n")[0] };
}
