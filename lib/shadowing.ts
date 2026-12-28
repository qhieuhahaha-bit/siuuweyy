import type { Line } from "./lessons";
import { moreShadows } from "./shadowing-more";

export const bands = [
  { id: "A1", name: "Mới bắt đầu", note: "Câu rất ngắn, đọc chậm.", speed: 0.82 },
  { id: "A2", name: "Cơ bản", note: "Tình huống quen thuộc hằng ngày.", speed: 0.88 },
  { id: "B1", name: "Tự tin hơn", note: "Kể chuyện, giải thích lý do.", speed: 0.94 },
  { id: "B2", name: "Chủ động", note: "Nêu ý kiến, tranh luận nhẹ, tốc độ tự nhiên.", speed: 1 },
  { id: "C1", name: "Nâng cao", note: "Lập luận dài, từ vựng học thuật và công việc.", speed: 1 },
] as const;
export type Band = (typeof bands)[number]["id"];
export type Shadow = { id: string; band: Band; title: string; scene: string; lines: Line[]; theme?: string };

const lines = (text: string): Line[] => text.trim().split("\n").map((l) => {
  const [who, en, vi] = l.split("|");
  return { who, en, vi };
});
const first: Shadow[] = [
  { id: "sh-gioi-thieu", band: "A1", title: "Giới thiệu bản thân", scene: "Nam giới thiệu mình trong buổi học đầu tiên.", lines: lines(`
Nam|Hello! My name is Nam.|Xin chào! Mình tên là Nam.
Nam|I'm twenty years old.|Mình hai mươi tuổi.
Nam|I'm from Da Nang.|Mình đến từ Đà Nẵng.
Nam|I'm a student in Hanoi.|Mình là sinh viên ở Hà Nội.
Nam|I like music and football.|Mình thích âm nhạc và bóng đá.
Nam|I want to speak English well.|Mình muốn nói tiếng Anh tốt.
Nam|It's nice to meet you all!|Rất vui được gặp mọi người!`) },
  { id: "sh-gia-dinh", band: "A1", title: "Gia đình của mình", scene: "Emma hỏi Linh về gia đình.", lines: lines(`
Emma|Do you have a big family?|Gia đình bạn có đông không?
Linh|No, I don't. There are four of us.|Không. Nhà mình có bốn người.
Emma|What does your father do?|Bố bạn làm nghề gì?
Linh|He's a teacher. He loves his job.|Bố mình là giáo viên. Bố rất yêu nghề.
Emma|And your mother?|Còn mẹ bạn?
Linh|She works at a bank.|Mẹ mình làm ở ngân hàng.
Emma|Do you live with your parents?|Bạn sống cùng bố mẹ à?
Linh|Yes, I do. We have dinner together every day.|Ừ. Ngày nào nhà mình cũng ăn tối cùng nhau.`) },
  { id: "sh-goi-mon", band: "A1", title: "Gọi món ở quán", scene: "Mai gọi món ở một quán nhỏ.", lines: lines(`
Ben|Hi! Are you ready to order?|Chào bạn! Bạn gọi món được chưa?
Mai|Yes, please. Can I have the chicken rice?|Rồi ạ. Cho mình cơm gà nhé.
Ben|Sure. Anything to drink?|Vâng. Bạn uống gì không?
Mai|Just water, thank you.|Nước lọc thôi, cảm ơn bạn.
Ben|Do you want some soup?|Bạn có muốn dùng súp không?
Mai|No, thanks. How much is it?|Không, cảm ơn. Hết bao nhiêu vậy?
Ben|It's five dollars.|Năm đô la.
Mai|Here you are. Thank you!|Của bạn đây. Cảm ơn nhé!`) },
  { id: "sh-mot-ngay", band: "A2", title: "Một ngày của mình", scene: "Lan kể về một ngày bình thường.", lines: lines(`
Lan|I usually get up at six thirty.|Mình thường dậy lúc sáu giờ rưỡi.
Lan|I have breakfast, and then I take the bus to school.|Mình ăn sáng rồi đi xe buýt tới trường.
Lan|My classes start at eight o'clock.|Lớp mình bắt đầu lúc tám giờ.
Lan|I often have lunch with my friends.|Mình hay ăn trưa với bạn bè.
Lan|In the afternoon, I study at the library.|Buổi chiều mình học ở thư viện.
Lan|After dinner, I watch a short video in English.|Sau bữa tối mình xem một video ngắn bằng tiếng Anh.
Lan|I try to go to bed before eleven.|Mình cố gắng đi ngủ trước mười một giờ.
Lan|It's a simple day, but I like it.|Một ngày đơn giản nhưng mình thích.`) },
  { id: "sh-so-thich", band: "A2", title: "Nói về sở thích", scene: "Jack và Trang nói chuyện sau giờ học.", lines: lines(`
Jack|What do you do in your free time?|Lúc rảnh bạn hay làm gì?
Trang|I love taking photos. How about you?|Mình rất thích chụp ảnh. Còn bạn?
Jack|I play the guitar, but I'm not very good.|Mình chơi ghi-ta nhưng không giỏi lắm.
Trang|How long have you played?|Bạn chơi được bao lâu rồi?
Jack|For about two years. I practice every evening.|Khoảng hai năm. Tối nào mình cũng tập.
Trang|That's great! Can you play for us someday?|Hay quá! Hôm nào bạn đàn cho tụi mình nghe được không?
Jack|Maybe, if you promise not to laugh!|Có thể, nếu bạn hứa không cười!
Trang|I promise. And I'll take some photos.|Mình hứa. Và mình sẽ chụp vài tấm ảnh.`) },
  { id: "sh-mua-sam", band: "A2", title: "Đi mua áo khoác", scene: "Huy chọn áo khoác, Kate là nhân viên cửa hàng.", lines: lines(`
Kate|Hi there! Can I help you find something?|Chào bạn! Mình giúp bạn tìm gì nhé?
Huy|Yes, I'm looking for a warm jacket.|Vâng, mình đang tìm một chiếc áo khoác ấm.
Kate|What about this blue one? It's very popular.|Chiếc màu xanh này thì sao? Nhiều người thích lắm.
Huy|It looks nice. Do you have it in a larger size?|Trông đẹp đấy. Có cỡ lớn hơn không bạn?
Kate|Let me check. Yes, here's a large.|Để mình xem. Có, đây là cỡ L.
Huy|Perfect. Can I try it on?|Tuyệt. Mình thử được không?
Kate|Of course. The fitting room is on your left.|Tất nhiên. Phòng thử đồ ở bên trái bạn.
Huy|It fits well. I'll take it.|Vừa lắm. Mình lấy chiếc này.`) },
  { id: "sh-chuyen-di", band: "B1", title: "Một chuyến đi đáng nhớ", scene: "Anna kể về lần lỡ chuyến xe.", lines: lines(`
Anna|Last summer, I went to Sapa with two of my friends.|Hè năm ngoái mình đi Sa Pa với hai người bạn.
Anna|We planned everything, but we forgot one important thing.|Tụi mình lên kế hoạch đủ cả, nhưng quên một điều quan trọng.
Anna|We ignored the weather forecast, so it rained the whole time.|Tụi mình bỏ qua dự báo thời tiết, nên trời mưa suốt.
Anna|On the last day, we missed our bus because of the traffic.|Ngày cuối, tụi mình lỡ xe vì kẹt đường.
Anna|At first, I was really upset.|Lúc đầu mình rất bực.
Anna|But then a generous local family invited us in for some hot tea.|Nhưng rồi một gia đình tốt bụng ở đó mời tụi mình vào uống trà nóng.
Anna|We talked, laughed, and waited for the next bus together.|Tụi mình nói chuyện, cười đùa và cùng đợi chuyến sau.
Anna|Eventually, that became my favorite part of the trip.|Cuối cùng, đó lại là phần mình thích nhất của chuyến đi.`) },
  { id: "sh-hoc-tieng-anh", band: "B1", title: "Vì sao học mãi không nói được?", scene: "Minh hỏi kinh nghiệm học nói của Kate.", lines: lines(`
Minh|I've studied English for years, but I still can't speak. Why is that?|Mình học tiếng Anh nhiều năm rồi mà vẫn không nói được. Sao vậy nhỉ?
Kate|Probably because you read a lot, but you rarely speak.|Có lẽ vì bạn đọc nhiều nhưng hiếm khi nói.
Minh|That's true. I have no confidence, and I always hesitate.|Đúng thế. Mình không tự tin, lúc nào cũng ngập ngừng.
Kate|Everyone makes mistakes. That's how you gradually improve.|Ai cũng nói sai. Nhờ vậy mới tiến bộ dần.
Minh|So what should I do first?|Vậy mình nên làm gì trước?
Kate|Start small. Listen to one sentence, and then repeat it out loud.|Bắt đầu nhỏ thôi. Nghe một câu rồi nói to lại.
Minh|Is ten minutes a day enough?|Mười phút mỗi ngày có đủ không?
Kate|It is, as long as you don't give up.|Đủ, miễn là bạn không bỏ cuộc.`) },
  { id: "sh-ban-be", band: "B1", title: "Hiểu lầm giữa bạn bè", scene: "Mia và Leo nói rõ với nhau.", lines: lines(`
Leo|You've been quiet all week. Did I do something wrong?|Cả tuần nay bạn im lặng. Mình làm gì sai à?
Mia|Well, you forgot my birthday, and I was really disappointed.|Ừm, bạn quên sinh nhật mình, và mình thất vọng lắm.
Leo|Oh no, I sincerely apologize! I mixed up the dates.|Ôi, mình thành thật xin lỗi! Mình nhớ nhầm ngày.
Mia|I thought you just didn't care.|Mình tưởng là bạn không quan tâm.
Leo|Of course I care. You're one of my best friends.|Tất nhiên là mình quan tâm. Bạn là một trong những người bạn thân nhất của mình.
Mia|Thanks for saying that. I should have told you earlier.|Cảm ơn bạn đã nói vậy. Đáng lẽ mình nên nói sớm hơn.
Leo|Let me make it up to you. How about dinner tonight?|Để mình bù cho bạn nhé. Tối nay đi ăn được không?
Mia|Only if there's cake!|Phải có bánh kem mới được!`) },
  { id: "sh-lam-tu-xa", band: "B2", title: "Làm ở nhà hay ở văn phòng?", scene: "Emily và David tranh luận nhẹ về cách làm việc.", lines: lines(`
Emily|Personally, I think working from home makes people more productive.|Theo mình, làm việc ở nhà giúp người ta hiệu quả hơn.
David|I see your point, but don't you miss talking to your coworkers?|Mình hiểu ý bạn, nhưng bạn không nhớ việc trò chuyện với đồng nghiệp sao?
Emily|Sometimes, but I'd rather save two hours of traffic every day.|Thỉnh thoảng, nhưng mình thà tiết kiệm hai tiếng kẹt xe mỗi ngày.
David|Fair enough. Still, new employees learn faster in the office.|Cũng đúng. Nhưng nhân viên mới học nhanh hơn khi ở văn phòng.
Emily|That depends on how well the team communicates.|Cái đó tùy vào việc nhóm trao đổi tốt tới đâu.
David|So would you agree to come in two days a week?|Vậy bạn có đồng ý lên văn phòng hai ngày một tuần không?
Emily|If those days are actually useful, then yes, why not?|Nếu những ngày đó thật sự có ích thì được, sao lại không?
David|Then I guess we've found a good compromise.|Vậy là tụi mình tìm được điểm chung rồi.`) },
  { id: "sh-mang-xa-hoi", band: "B2", title: "Một tuần không mạng xã hội", scene: "Zoe kể về thử thách của mình.", lines: lines(`
Zoe|A month ago, I decided to delete every social media app from my phone.|Một tháng trước, mình quyết định xóa hết ứng dụng mạng xã hội khỏi điện thoại.
Zoe|To be honest, the first two days were harder than I expected.|Nói thật, hai ngày đầu khó hơn mình nghĩ.
Zoe|I kept reaching for my phone without even thinking about it.|Mình cứ với lấy điện thoại mà không hề nghĩ.
Zoe|By the end of the week, though, something had changed.|Nhưng đến cuối tuần, có điều gì đó đã khác.
Zoe|I was sleeping better, and I had finished an entire book.|Mình ngủ ngon hơn, và đã đọc xong cả một cuốn sách.
Zoe|I'm not saying that social media is bad for everyone.|Mình không nói mạng xã hội xấu với tất cả mọi người.
Zoe|What I'm saying is that we should use it on purpose.|Ý mình là chúng ta nên dùng nó một cách có chủ đích.
Zoe|Otherwise, it ends up using us.|Nếu không, rốt cuộc nó lại dùng chúng ta.`) },
  { id: "sh-doi-nganh", band: "B2", title: "Có nên đổi ngành học?", scene: "Nina xin lời khuyên của Sam.", lines: lines(`
Nina|I've been thinking about changing my major, but I'm not sure it's wise.|Mình đang nghĩ tới việc đổi ngành, nhưng không chắc như vậy có khôn ngoan không.
Sam|What's making you doubt your current one?|Điều gì khiến bạn nghi ngờ ngành hiện tại?
Nina|I'm good at accounting, but I don't look forward to any of it.|Mình học kế toán tốt, nhưng chẳng mong chờ môn nào cả.
Sam|And what would you study instead, if money weren't a problem?|Vậy nếu không phải lo tiền bạc, bạn sẽ học gì?
Nina|Design, without a doubt. I lose track of time when I'm drawing.|Thiết kế, chắc chắn luôn. Khi vẽ mình quên cả thời gian.
Sam|Before you decide, why don't you take one design class and see?|Trước khi quyết định, sao bạn không học thử một lớp thiết kế xem sao?
Nina|That way, I wouldn't have to give up everything at once.|Như vậy mình không phải bỏ hết mọi thứ cùng lúc.
Sam|Exactly. Small steps make big decisions less scary.|Đúng vậy. Đi từng bước nhỏ thì quyết định lớn cũng bớt đáng sợ.`) },
  { id: "sh-tri-tue-nhan-tao", band: "C1", title: "AI trong lớp học", scene: "Megan trình bày ý kiến về việc dùng AI để học.", lines: lines(`
Megan|Artificial intelligence has become an integral part of how students learn.|Trí tuệ nhân tạo đã trở thành một phần không thể thiếu trong cách sinh viên học.
Megan|Critics argue that it undermines our ability to think independently.|Những người phản đối cho rằng nó làm suy yếu khả năng tư duy độc lập.
Megan|I find that concern legitimate, but somewhat exaggerated.|Mình thấy lo ngại đó chính đáng, nhưng có phần phóng đại.
Megan|A calculator didn't destroy mathematics; it shifted our focus to harder problems.|Máy tính bỏ túi không phá hủy toán học; nó giúp ta tập trung vào bài khó hơn.
Megan|What matters is whether students can evaluate the answers they receive.|Điều quan trọng là sinh viên có biết đánh giá câu trả lời nhận được hay không.
Megan|Without that skill, even the most sophisticated tool becomes a liability.|Thiếu kỹ năng đó, ngay cả công cụ tinh vi nhất cũng thành gánh nặng.
Megan|So rather than banning it, schools should teach us to question it.|Vậy nên thay vì cấm, trường học nên dạy chúng ta biết đặt nghi vấn với nó.`) },
  { id: "sh-dam-phan", band: "C1", title: "Thương lượng mức lương", scene: "Olivia trao đổi với quản lý tuyển dụng, anh Ryan.", lines: lines(`
Ryan|We were genuinely impressed by your interview, so we'd like to make you an offer.|Chúng tôi thật sự ấn tượng với buổi phỏng vấn của bạn, nên muốn mời bạn nhận việc.
Olivia|Thank you. I'm delighted, although I was hoping we could discuss the salary.|Cảm ơn anh. Tôi rất vui, dù tôi hy vọng ta có thể bàn thêm về mức lương.
Ryan|Certainly. What figure did you have in mind?|Tất nhiên. Bạn đang nghĩ tới con số nào?
Olivia|Given my experience, ten percent more would seem reasonable.|Với kinh nghiệm của tôi, thêm mười phần trăm có vẻ hợp lý.
Ryan|Our budget is fairly rigid, but there may be some flexibility on benefits.|Ngân sách của chúng tôi khá cứng, nhưng phần phúc lợi có thể linh hoạt.
Olivia|In that case, would you consider subsidizing my professional training?|Vậy anh có cân nhắc hỗ trợ chi phí đào tạo chuyên môn cho tôi không?
Ryan|That sounds feasible. Let me clarify it with the board and get back to you.|Nghe khả thi đấy. Để tôi làm rõ với ban giám đốc rồi trả lời bạn.
Olivia|I appreciate your transparency. I look forward to hearing from you.|Tôi trân trọng sự minh bạch của anh. Tôi mong sớm nhận được phản hồi.`) },
  { id: "sh-that-bai", band: "C1", title: "Nhìn lại một thất bại", scene: "Alex kể về lần khởi nghiệp không thành.", lines: lines(`
Alex|When my first business collapsed, I was too embarrassed to tell anyone.|Khi công ty đầu tiên của mình sụp đổ, mình xấu hổ đến mức không dám kể với ai.
Alex|I had invested all my savings, and the outcome was devastating.|Mình đã đổ hết tiền tiết kiệm, và kết quả thật thảm hại.
Alex|In hindsight, the warning signs had been there from the outset.|Giờ nhìn lại, dấu hiệu cảnh báo đã có ngay từ đầu.
Alex|I was so preoccupied with growth that I neglected our loyal customers.|Mình mải lo tăng trưởng đến mức bỏ bê những khách hàng trung thành.
Alex|Admitting that was painful, yet it turned out to be liberating.|Thừa nhận điều đó rất đau, nhưng hóa ra lại nhẹ nhõm.
Alex|Resilience isn't about avoiding failure; it's about recovering from it.|Kiên cường không phải là tránh thất bại, mà là đứng dậy sau thất bại.
Alex|If I hadn't gone through that, I would never have built what I have today.|Nếu không trải qua chuyện đó, mình đã không bao giờ xây dựng được những gì có hôm nay.`) },
];
const more: Shadow[] = moreShadows.trim().split(/\n(?=# )/).map((block) => {
  const [head, ...rest] = block.split("\n");
  const [id, band, theme, title, scene] = head.slice(2).split("|").map((x) => x.trim());
  return { id, band: band as Band, theme, title, scene, lines: lines(rest.join("\n")) };
});
export const shadows: Shadow[] = [...first, ...more];
