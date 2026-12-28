/** Các phần luyện tập riêng từng kỹ năng, ngoài bài học theo chủ đề. */
export const practices = [
  { href: "/phat-am", tab: "Phát âm IPA", name: "Phát âm IPA", text: "40 âm giọng Mỹ có video khẩu hình, cách nối âm, nhấn nhá và bài luyện tự chấm." },
  { href: "/shadowing", tab: "Shadowing", name: "Shadowing", text: "Nghe một câu, nói lại, xem mình khác bản mẫu ở đâu. Bài xếp theo thư mục chủ đề." },
  { href: "/nghe-chep", tab: "Nghe chép", name: "Nghe chép chính tả", text: "Nghe từng đoạn ngắn rồi gõ lại, từ nào sai hiện ngay. Bài xếp theo thư mục chủ đề." },
  { href: "/ngu-phap", tab: "Ngữ pháp", name: "Ngữ pháp", text: "Giải thích ngắn, lỗi hay gặp và bài tập theo từng trình độ." },
  { href: "/luyen-noi", tab: "Câu mẫu", name: "Câu mẫu", text: "Nói lại các câu trong 48 bài học theo chủ đề." },
];
const inside = ["/luyen-tap", ...practices.map((p) => p.href)];
export const isPractice = (path: string) => inside.some((p) => path === p || path.startsWith(`${p}/`));
