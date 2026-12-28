import type { Question } from "./lessons";
import type { Band } from "./shadowing";

export type Grammar = {
  id: string; band: Band; title: string; use: string;
  forms: [string, string][]; // tên mẫu, công thức hoặc ví dụ ngắn
  examples: { en: string; vi: string }[];
  mistakes: { bad: string; good: string; why: string }[];
  quiz: Question[];
  build: { en: string; vi: string }[]; // xếp từ thành câu
};
const rows = (t: string) => t.trim().split("\n").map((l) => l.split("|"));
/** Đáp án đúng viết đầu tiên, rồi xếp lại theo thứ tự cố định của từng câu để không lộ. */
const ask = ([q, options, why]: string[]): Question => {
  const list = options.split(";").map((o) => o.trim());
  const right = list[0];
  const n = [...q].reduce((s, c) => (s * 31 + c.charCodeAt(0)) >>> 0, 7) % list.length;
  const turned = [...list.slice(n), ...list.slice(0, n)];
  return { q, options: turned, answer: turned.indexOf(right), why };
};
const g = (id: string, band: Band, title: string, use: string, forms: string, examples: string, mistakes: string, quiz: string, build: string): Grammar => ({
  id, band, title, use,
  forms: rows(forms) as [string, string][],
  examples: rows(examples).map(([en, vi]) => ({ en, vi })),
  mistakes: rows(mistakes).map(([bad, good, why]) => ({ bad, good, why })),
  quiz: rows(quiz).map(ask),
  build: rows(build).map(([en, vi]) => ({ en, vi })),
});

export const grammar: Grammar[] = [
  g("dong-tu-to-be", "A1", "Động từ “to be”", "Dùng để nói tên, tuổi, nghề, quê quán, tính chất và cảm xúc. Tiếng Việt thường bỏ chữ “là” trước tính từ, còn tiếng Anh thì không.", `
Khẳng định|I am, you are, he is, she is, it is, we are, they are
Phủ định|I'm not, you aren't, she isn't
Câu hỏi|Are you ready? Is she a doctor?`, `
I'm a student.|Mình là sinh viên.
She's very friendly.|Cô ấy rất thân thiện.
Are you hungry?|Bạn đói không?
We aren't from here.|Tụi mình không phải người ở đây.`, `
She very tired.|She is very tired.|Trước tính từ vẫn cần “is”.
I am go to school.|I go to school.|Đã có động từ thường “go” thì không thêm “am”.`, `
I ___ from Hanoi.|am;is;are|“I” luôn đi với “am”.
My parents ___ teachers.|are;is;am|“My parents” là số nhiều.
___ your brother at home?|Is;Are;Do|“Your brother” là một người, và câu hỏi với “to be” không cần “do”.
Chọn câu đúng.|She is happy.;She happy.;She does happy.|Tính từ “happy” cần “is” ở trước.
They ___ late today. They're on time.|aren't;isn't;don't|“They” đi với “aren't”.
“Are you tired?” Trả lời ngắn thế nào?|Yes, I am.;Yes, I'm.;Yes, I do.|Trả lời ngắn phải nói đủ “I am”, không rút gọn.`, `
Is your sister a nurse?|Chị bạn là y tá à?
We are not busy today.|Hôm nay tụi mình không bận.
The food is very good.|Đồ ăn rất ngon.`),
  g("hien-tai-don", "A1", "Hiện tại đơn (Present Simple)", "Dùng cho thói quen, sự thật và lịch cố định. Hay đi cùng always, usually, often, sometimes, never, every day.", `
Khẳng định|I work. She works.
Phủ định|I don't work. She doesn't work.
Câu hỏi|Do you work? Does she work?`, `
I drink coffee every morning.|Sáng nào mình cũng uống cà phê.
My father works in a factory.|Bố mình làm ở nhà máy.
Do you live near here?|Bạn sống gần đây không?
He doesn't eat meat.|Anh ấy không ăn thịt.`, `
She work here.|She works here.|He, she, it thì động từ thêm “s” hoặc “es”.
He doesn't likes tea.|He doesn't like tea.|Sau “doesn't” động từ trở về dạng gốc.`, `
My sister ___ English at a language center.|teaches;teach;teaching|“My sister” là “she”, và “teach” thêm “es”.
We ___ on Sundays.|don't work;doesn't work;aren't work|“We” đi với “don't”.
___ he play football?|Does;Do;Is|“He” đi với “does”.
What time ___ you get up?|do;does;are|“You” đi với “do”.
The shop ___ at nine.|opens;open;is open at|“The shop” là “it” nên thêm “s”.
Chọn câu đúng.|I usually walk to school.;I walk usually to school.;I am usually walk to school.|Từ chỉ mức độ thường xuyên đứng trước động từ thường.`, `
Does your brother like football?|Anh bạn thích bóng đá không?
I never drink coffee at night.|Mình không bao giờ uống cà phê buổi tối.
She goes to work by bus.|Cô ấy đi làm bằng xe buýt.`),
  g("hien-tai-tiep-dien", "A1", "Hiện tại tiếp diễn (Present Continuous)", "Dùng cho việc đang xảy ra lúc nói, hoặc kế hoạch đã hẹn chắc. Hay đi cùng now, right now, at the moment.", `
Khẳng định|I am working. She is working.
Phủ định|I'm not working. She isn't working.
Câu hỏi|Are you working? Is she working?`, `
I'm cooking dinner right now.|Mình đang nấu bữa tối.
What are you doing?|Bạn đang làm gì đấy?
She isn't sleeping.|Cô ấy không ngủ.
We're meeting Anna tomorrow.|Mai tụi mình gặp Anna.`, `
I cooking now.|I am cooking now.|Cần “am, is, are” trước động từ thêm “ing”.
I'm knowing him.|I know him.|Know, like, want, need thường không dùng ở dạng tiếp diễn.`, `
Look! It ___.|is raining;rains;raining|Việc đang xảy ra ngay trước mắt.
They ___ TV at the moment.|are watching;watch;is watching|“At the moment” báo việc đang xảy ra.
What ___ she wearing today?|is;does;are|Câu hỏi tiếp diễn dùng “is, are”, không dùng “does”.
I ___ this song. It's great.|like;am liking;liking|“Like” không dùng ở dạng tiếp diễn trong câu này.
Be quiet, please. The baby ___.|is sleeping;sleeps;sleep|Việc đang diễn ra lúc nói.
Tối mai bạn đã hẹn đi ăn với Minh. Bạn nói gì?|I'm having dinner with Minh tomorrow.;I have dinner with Minh every day.;I had dinner with Minh.|Kế hoạch đã hẹn dùng hiện tại tiếp diễn.`, `
We are waiting for the bus.|Tụi mình đang đợi xe buýt.
Is he talking on the phone?|Anh ấy đang nói điện thoại à?
I am not working today.|Hôm nay mình không làm việc.`),
  g("can", "A1", "“Can”: khả năng, xin phép, nhờ vả", "Dùng để nói làm được gì, xin phép và nhờ người khác. Sau “can” luôn là động từ gốc.", `
Khẳng định|I can swim.
Phủ định|I can't swim.
Câu hỏi|Can you swim? Can I sit here?`, `
I can speak a little English.|Mình nói được một chút tiếng Anh.
Can I sit here?|Mình ngồi đây được không?
Can you help me, please?|Bạn giúp mình được không?
She can't drive.|Cô ấy không biết lái xe.`, `
He can speaks French.|He can speak French.|Sau “can” động từ không thêm “s”.
I can to swim.|I can swim.|Sau “can” không có “to”.`, `
My son ___ ride a bike.|can;cans;can to|“Can” giữ nguyên với mọi ngôi.
___ you open the window, please?|Can;Do;Are|Nhờ ai làm gì thì dùng “Can you”.
I ___ find my keys. Where are they?|can't;don't;am not|Không tìm được, tức là không có khả năng lúc này.
Chọn câu đúng.|She can cook very well.;She can cooks very well.;She cans cook very well.|Động từ sau “can” ở dạng gốc.
Bạn muốn xin phép dùng điện thoại của người khác.|Can I use your phone?;Do I use your phone?;Can you use my phone?|Xin phép cho mình thì dùng “Can I”.
“Can he swim?” Trả lời ngắn thế nào?|No, he can't.;No, he doesn't.;No, he isn't.|Hỏi bằng “can” thì trả lời bằng “can” hoặc “can't”.`, `
Can you speak more slowly?|Bạn nói chậm hơn được không?
I can't hear you very well.|Mình nghe bạn không rõ lắm.
Where can I buy a ticket?|Mình mua vé ở đâu được?`),

  g("qua-khu-don", "A2", "Quá khứ đơn (Past Simple)", "Dùng cho việc đã xong ở một lúc rõ ràng trong quá khứ: yesterday, last week, two days ago, in 2020.", `
Có quy tắc|work, worked. play, played.
Bất quy tắc|go, went. have, had. see, saw. buy, bought.
Phủ định và câu hỏi|I didn't go. Did you go?
To be|I was, she was. You were, they were.`, `
I visited my grandparents last weekend.|Cuối tuần trước mình thăm ông bà.
We went to the beach yesterday.|Hôm qua tụi mình đi biển.
Did you sleep well?|Bạn ngủ ngon không?
She didn't call me.|Cô ấy không gọi cho mình.`, `
I didn't went there.|I didn't go there.|Sau “didn't” là động từ gốc.
Yesterday I go to the market.|Yesterday I went to the market.|Có “yesterday” thì động từ phải ở quá khứ.`, `
I ___ a new phone last month.|bought;buy;buyed|“Buy” là động từ bất quy tắc: bought.
Where ___ you last night?|were;was;did|“You” đi với “were”.
She ___ to the party.|didn't come;didn't came;doesn't came|Sau “didn't” là động từ gốc.
___ they enjoy the movie?|Did;Were;Do they|Câu hỏi quá khứ với động từ thường dùng “did”.
We ___ dinner at seven yesterday.|had;have;has|“Yesterday” cần quá khứ: had.
Chọn câu đúng.|I saw him two days ago.;I see him two days ago.;I saw him ago two days.|“Ago” đứng sau khoảng thời gian.`, `
Did you see my message yesterday?|Hôm qua bạn thấy tin nhắn của mình không?
We were very tired after the trip.|Sau chuyến đi tụi mình rất mệt.
He didn't finish his homework.|Cậu ấy chưa làm xong bài tập.`),
  g("tuong-lai", "A2", "Tương lai: “will” và “be going to”", "“Will” dùng khi quyết định ngay lúc nói, hứa hẹn hoặc đoán. “Be going to” dùng cho dự định đã có từ trước hoặc điều sắp xảy ra có dấu hiệu.", `
Quyết định ngay, lời hứa|I'll help you.
Dự định có sẵn|I'm going to study tonight.
Phủ định|I won't be late. She isn't going to come.
Câu hỏi|Will you come? Are you going to come?`, `
I'll call you later.|Lát mình gọi cho bạn.
We're going to visit Hue next month.|Tháng sau tụi mình định đi Huế.
Look at those clouds. It's going to rain.|Nhìn mây kìa. Trời sắp mưa rồi.
I think you'll like it.|Mình nghĩ bạn sẽ thích.`, `
I will to go.|I will go.|Sau “will” là động từ gốc, không có “to”.
I going to buy a car.|I'm going to buy a car.|“Going to” cần “am, is, are” ở trước.`, `
Điện thoại reo, bạn quyết định nghe máy.|I'll get it.;I'm going to get it since last week.;I get it yesterday.|Quyết định ngay lúc nói dùng “will”.
We ___ going to move next year.|are;will;do|“Be going to” cần “are” với “we”.
Don't worry. I ___ tell anyone.|won't;don't going to;am not|Lời hứa dùng “will not”, rút gọn là “won't”.
She has bought the paint. She ___ paint her room.|is going to;will to;going to|Đã có dự định từ trước.
___ you be at home tonight?|Will;Are;Do|Sau chỗ trống có “be” ở dạng gốc nên dùng “will”.
Chọn câu đúng.|Maybe it will be sunny tomorrow.;Maybe it wills be sunny tomorrow.;Maybe it will sunny tomorrow.|“Will” cộng “be” rồi mới tới tính từ.`, `
What are you going to do tonight?|Tối nay bạn định làm gì?
I will send you the photos later.|Lát mình gửi ảnh cho bạn.
They aren't going to buy that house.|Họ không định mua căn nhà đó.`),
  g("so-sanh", "A2", "So sánh hơn và so sánh nhất", "Từ ngắn thêm “er” và “est”. Từ dài dùng “more” và “the most”.", `
Từ ngắn|cheap, cheaper, the cheapest
Từ dài|beautiful, more beautiful, the most beautiful
Bất quy tắc|good, better, the best. bad, worse, the worst.
So sánh bằng|as tall as`, `
This bag is cheaper than that one.|Túi này rẻ hơn túi kia.
English is more useful than I thought.|Tiếng Anh hữu ích hơn mình tưởng.
It's the best noodle shop in town.|Đây là quán mì ngon nhất phố.
He's as tall as his father.|Cậu ấy cao bằng bố.`, `
more cheaper|cheaper|Không dùng “more” cùng với “er”.
She is taller me.|She is taller than me.|So sánh hơn cần “than”.`, `
Today is ___ than yesterday.|hotter;more hot;hottest|“Hot” là từ ngắn, gấp đôi “t” rồi thêm “er”.
This is ___ film I've ever seen.|the worst;the baddest;worse|“Bad” có dạng nhất là “the worst”.
My room is ___ than yours.|more comfortable;comfortabler;most comfortable|“Comfortable” là từ dài.
Is your bike as fast ___ mine?|as;than;like|Cấu trúc là “as ... as”.
Which is ___, the bus or the train?|better;gooder;best|Hai thứ thì dùng so sánh hơn: better.
Chọn câu đúng.|Hanoi is bigger than Hue.;Hanoi is more bigger than Hue.;Hanoi is bigger Hue.|“Bigger” cộng “than”.`, `
This phone is more expensive than mine.|Điện thoại này đắt hơn cái của mình.
She is the youngest in her family.|Cô ấy nhỏ tuổi nhất nhà.
My new job is better than the old one.|Việc mới của mình tốt hơn việc cũ.`),
  g("so-luong", "A2", "Some, any, much, many", "Tiếng Anh chia danh từ đếm được và không đếm được. Tiền, nước, thông tin, lời khuyên đều không đếm được.", `
Đếm được|many books, a few friends
Không đếm được|much time, a little money
Cả hai|a lot of, some, any
Câu hỏi|How many people? How much water?`, `
How many people are coming?|Bao nhiêu người sẽ đến?
I don't have much time.|Mình không có nhiều thời gian.
Is there any milk left?|Còn sữa không?
I need some advice.|Mình cần vài lời khuyên.`, `
many money|a lot of money|“Money” không đếm được nên không dùng “many”.
an advice|some advice|“Advice” không đếm được nên không có “an”.`, `
How ___ sugar do you want?|much;many;lot|“Sugar” không đếm được.
There are ___ students in the room.|many;much;a little|“Students” đếm được, số nhiều.
We don't have ___ eggs.|any;some;much|Câu phủ định thường dùng “any”.
I have ___ friends in Da Nang.|a few;a little;much|“Friends” đếm được nên dùng “a few”.
Would you like ___ tea?|some;many;few|Lời mời dùng “some” dù là câu hỏi.
Chọn câu đúng.|She gave me some useful information.;She gave me an useful information.;She gave me many informations.|“Information” không đếm được, không thêm “s”.`, `
How much does this shirt cost?|Chiếc áo này bao nhiêu tiền?
There isn't any bread at home.|Nhà không còn bánh mì.
We have a lot of homework today.|Hôm nay tụi mình có nhiều bài tập.`),

  g("hien-tai-hoan-thanh", "B1", "Hiện tại hoàn thành và quá khứ đơn", "Hiện tại hoàn thành nối quá khứ với hiện tại: trải nghiệm, việc vừa xong, việc kéo dài đến giờ. Có thời điểm cụ thể đã qua thì dùng quá khứ đơn.", `
Mẫu câu|have hoặc has + động từ dạng ba
Hay đi cùng|ever, never, just, already, yet, for, since
Quá khứ đơn|yesterday, last year, in 2020, ago`, `
I've been to Thailand twice.|Mình đã đến Thái Lan hai lần.
She has just left.|Cô ấy vừa đi.
We've known each other since 2019.|Tụi mình quen nhau từ năm 2019.
Have you eaten yet?|Bạn ăn chưa?`, `
I have seen him yesterday.|I saw him yesterday.|Có “yesterday” thì dùng quá khứ đơn.
I live here since 2020.|I've lived here since 2020.|Kéo dài từ quá khứ đến nay thì dùng hoàn thành.`, `
I ___ sushi before. It's my first time.|have never eaten;never ate have;didn't never eat|Nói về trải nghiệm tới nay dùng hoàn thành.
We ___ to Sapa last winter.|went;have gone;have been|“Last winter” là thời điểm đã qua.
She has worked here ___ five years.|for;since;from|“For” đi với khoảng thời gian.
They've been married ___ 2015.|since;for;in|“Since” đi với mốc bắt đầu.
Have you finished your report ___?|yet;already yet;since|“Yet” đứng cuối câu hỏi.
Chọn câu đúng.|He has lost his keys, so he can't get in.;He has lost his keys yesterday.;He have lost his keys.|Kết quả còn ở hiện tại thì dùng hoàn thành.`, `
Have you ever been to Japan?|Bạn từng đến Nhật chưa?
I haven't finished my homework yet.|Mình chưa làm xong bài tập.
She has lived here for ten years.|Cô ấy sống ở đây mười năm rồi.`),
  g("cau-dieu-kien", "B1", "Câu điều kiện loại 1 và 2", "Loại 1 nói về điều có thể xảy ra. Loại 2 nói về điều tưởng tượng hoặc khó xảy ra ở hiện tại.", `
Loại 1|If + hiện tại đơn, will + động từ
Loại 2|If + quá khứ đơn, would + động từ
Lời khuyên|If I were you, I would ...`, `
If it rains, we'll stay home.|Nếu trời mưa, tụi mình sẽ ở nhà.
If I had more time, I would learn to cook.|Nếu có nhiều thời gian hơn, mình sẽ học nấu ăn.
If I were you, I'd talk to her.|Nếu là bạn, mình sẽ nói chuyện với cô ấy.
What would you do if you won the lottery?|Bạn sẽ làm gì nếu trúng số?`, `
If it will rain, we'll stay home.|If it rains, we'll stay home.|Vế “if” không dùng “will”.
If I am rich, I would travel.|If I were rich, I would travel.|Điều tưởng tượng thì vế “if” lùi về quá khứ.`, `
If you ___ late, we'll start without you.|are;will be;were being|Loại 1, vế “if” dùng hiện tại đơn.
If I ___ a car, I'd drive to work.|had;have;will have|Loại 2, vế “if” dùng quá khứ đơn.
If I were you, I ___ accept the offer.|would;will;am|Lời khuyên với “If I were you” đi với “would”.
We'll miss the train if we ___ hurry.|don't;won't;didn't|Loại 1, vế “if” dùng hiện tại đơn.
What ___ you do if you lost your passport?|would;will;did|“Lost” báo đây là loại 2.
Câu nào nói về điều có thật là có khả năng xảy ra?|If I see Tom, I'll tell him.;If I were Tom, I'd be happy.;If I lived on the moon, I'd be lonely.|Loại 1 nói về điều có thể xảy ra.`, `
If I knew the answer, I would tell you.|Nếu biết câu trả lời, mình đã nói bạn rồi.
I will call you if I need help.|Mình sẽ gọi bạn nếu cần giúp.
If I were you, I would take the job.|Nếu là bạn, mình sẽ nhận việc đó.`),
  g("nguyen-nhan-ket-qua", "B1", "Nối ý: nguyên nhân, kết quả, tương phản", "Dùng để giải thích vì sao và kể mạch lạc hơn, thay vì nói từng câu rời.", `
Nguyên nhân|because + câu, because of + danh từ
Kết quả|so + câu, therefore, as a result
Tương phản|but, although + câu, despite + danh từ, however`, `
I stayed home because I was sick.|Mình ở nhà vì bị ốm.
The flight was late because of the storm.|Chuyến bay trễ vì cơn bão.
Although it was cold, we went swimming.|Dù trời lạnh, tụi mình vẫn đi bơi.
I missed the bus, so I took a taxi.|Mình lỡ xe buýt nên đi taxi.`, `
Although it rained, but we went out.|Although it rained, we went out.|Tiếng Anh không dùng “although” cùng “but”.
because of I was tired|because I was tired|Sau “because of” là danh từ, không phải cả câu.`, `
We were late ___ the traffic.|because of;because;so|“The traffic” là danh từ.
She was tired, ___ she went to bed early.|so;because;although|Vế sau là kết quả.
___ he studied hard, he didn't pass.|Although;Because;So|Hai ý trái ngược nhau.
___ the rain, the match continued.|Despite;Although;Because|“The rain” là danh từ và hai ý trái nhau.
The hotel was cheap. ___, it was very clean.|However;Because;So that|“However” nối hai câu trái ý, có dấu phẩy theo sau.
Chọn câu đúng.|Because I was hungry, I made a sandwich.;Because I was hungry, so I made a sandwich.;Because of I was hungry, I made a sandwich.|Đã có “because” thì không thêm “so”.`, `
I took an umbrella because it was raining.|Mình mang ô vì trời đang mưa.
Although he was busy, he helped me.|Dù bận, anh ấy vẫn giúp mình.
The road was closed, so we turned back.|Đường bị chặn nên tụi mình quay lại.`),
  g("cum-dong-tu", "B1", "Cụm động từ thường gặp (Phrasal verbs)", "Động từ cộng một từ nhỏ tạo nghĩa mới. Nên học cả cụm trong câu, không dịch từng chữ.", `
Tách được|turn the light off, turn off the light
Có “it, them” thì phải tách|turn it off
Không tách|look after a child, run out of milk`, `
Can you turn the music down?|Bạn vặn nhỏ nhạc được không?
We've run out of rice.|Nhà hết gạo rồi.
I look after my little brother.|Mình trông em trai.
She gave up smoking last year.|Năm ngoái cô ấy đã bỏ thuốc lá.`, `
Turn off it.|Turn it off.|“It” phải đứng giữa động từ và từ nhỏ.
I look after to my sister.|I look after my sister.|“Look after” đi thẳng với người.`, `
The meeting was put ___ until Monday.|off;up;in|“Put off” là hoãn lại.
I'm looking ___ my glasses. Have you seen them?|for;after;up|“Look for” là tìm.
Take ___ your shoes before you come in.|off;out;away|“Take off” là cởi ra.
I found this word hard, so I looked it ___.|up;for;after|“Look up” là tra cứu.
We need to ___ a solution quickly.|come up with;come into;come over|“Come up with” là nghĩ ra.
Chọn câu đúng.|Here's the form. Please fill it in.;Here's the form. Please fill in it.;Here's the form. Please it fill in.|“It” đứng giữa cụm.`, `
Please turn off the lights before you leave.|Tắt đèn trước khi bạn ra về nhé.
I'm looking forward to seeing you.|Mình rất mong gặp bạn.
We ran out of time.|Tụi mình hết giờ.`),

  g("cau-bi-dong", "B2", "Câu bị động (Passive)", "Dùng khi người làm không quan trọng, không biết là ai, hoặc muốn nhấn vào sự việc.", `
Mẫu câu|be + động từ dạng ba
Hiện tại|is made, are made
Quá khứ|was built, were built
Hoàn thành, tương lai|has been sent, will be sent`, `
This bridge was built in 1998.|Cây cầu này được xây năm 1998.
My bike has been stolen.|Xe đạp của mình bị lấy cắp rồi.
Breakfast is served until ten.|Bữa sáng được phục vụ đến mười giờ.
You'll be paid on Friday.|Bạn sẽ được trả lương vào thứ sáu.`, `
The house built in 1990.|The house was built in 1990.|Bị động cần “was” hoặc “were”.
It was happened yesterday.|It happened yesterday.|“Happen” không có dạng bị động.`, `
English ___ in many countries.|is spoken;speaks;is speaking|Tiếng Anh “được nói”, nên dùng bị động.
The letters ___ yesterday.|were sent;sent;was sent|“Letters” số nhiều và việc ở quá khứ.
The new school ___ next year.|will be opened;will opened;will be open by|Tương lai bị động: will be + động từ dạng ba.
My laptop ___. I can use it again.|has been repaired;has repaired;has being repaired|Việc vừa xong và còn kết quả ở hiện tại.
The song was written ___ a student.|by;from;with|Người thực hiện đi sau “by”.
Chọn câu đúng.|The accident happened at noon.;The accident was happened at noon.;The accident has happened by noon ago.|“Happen” không dùng bị động.`, `
The room is cleaned every morning.|Phòng được dọn mỗi sáng.
Two people were injured in the accident.|Hai người bị thương trong vụ tai nạn.
Your order has been sent.|Đơn hàng của bạn đã được gửi.`),
  g("menh-de-quan-he", "B2", "Mệnh đề quan hệ", "Dùng who, which, that, where, whose để thêm thông tin về người, vật hoặc nơi chốn mà không phải tách câu.", `
Người|the woman who called
Vật|the book that I bought
Nơi chốn, sở hữu|the city where I live, the man whose car broke down
Thông tin thêm|My brother, who lives in Hue, is a chef.`, `
The girl who sits next to me is from Laos.|Bạn nữ ngồi cạnh mình đến từ Lào.
This is the café where we first met.|Đây là quán cà phê nơi tụi mình gặp nhau lần đầu.
I lost the book you lent me.|Mình làm mất cuốn sách bạn cho mượn.
My boss, who is very kind, gave me a day off.|Sếp mình, người rất tốt bụng, cho mình nghỉ một ngày.`, `
The man which called you is here.|The man who called you is here.|Với người dùng “who” hoặc “that”.
The film that I watched it was good.|The film that I watched was good.|“That” đã thay cho phim nên không thêm “it”.`, `
The people ___ live next door are noisy.|who;which;where|“The people” là người.
That's the hospital ___ I was born.|where;which;who|Nơi chốn, và sau đó là câu đủ chủ ngữ.
She's the artist ___ paintings I love.|whose;who;that|Tranh của cô ấy, nên dùng “whose”.
Hanoi, ___ is the capital, is very old.|which;that;where|Có dấu phẩy nên không dùng “that”.
Câu nào bỏ được “that”?|The song that I like is old.;The song that won is old.;The man that called is here.|Bỏ được khi “that” không phải chủ ngữ của vế sau.
Chọn câu đúng.|The phone that I bought is broken.;The phone that I bought it is broken.;The phone who I bought is broken.|Không lặp lại “it”.`, `
The teacher who helped me was very patient.|Giáo viên đã giúp mình rất kiên nhẫn.
This is the restaurant where they met.|Đây là nhà hàng nơi họ gặp nhau.
The movie we watched was really funny.|Bộ phim tụi mình xem rất vui.`),
  g("cau-tuong-thuat", "B2", "Câu tường thuật (Reported speech)", "Dùng khi kể lại lời người khác. Động từ thường lùi một thì, đại từ và thời gian cũng đổi theo.", `
Lời kể|“I'm tired.” She said she was tired.
Tương lai|“I'll call.” He said he would call.
Câu hỏi|“Where do you live?” She asked where I lived.
Yêu cầu|“Wait here.” He told me to wait there.`, `
She said she was busy.|Cô ấy nói là đang bận.
He told me he would be late.|Anh ấy bảo mình là sẽ đến muộn.
They asked where I worked.|Họ hỏi mình làm ở đâu.
My mother told me to be careful.|Mẹ dặn mình cẩn thận.`, `
He said me that he was busy.|He told me that he was busy.|“Tell” đi với người nghe, còn “say” thì không.
She asked where did I live.|She asked where I lived.|Câu hỏi tường thuật xếp như câu kể.`, `
“I like jazz.” He said he ___ jazz.|liked;likes to;will like|Hiện tại lùi về quá khứ.
She ___ me that she was leaving.|told;said;asked|Có “me” thì dùng “told”.
“Will you come?” She asked me ___ I would come.|if;that;do|Câu hỏi có hoặc không dùng “if” hoặc “whether”.
“Don't touch it!” He told me ___ it.|not to touch;don't touch;to not touching|Yêu cầu phủ định: not to + động từ.
“Where is the bank?” He asked me where ___.|the bank was;was the bank;is the bank|Xếp như câu kể: chủ ngữ rồi mới tới động từ.
“I saw Lan yesterday.” He said he had seen Lan ___.|the day before;yesterday;tomorrow|“Yesterday” đổi thành “the day before” khi kể lại vào ngày khác.`, `
She asked me what I wanted.|Cô ấy hỏi mình muốn gì.
He told us not to worry.|Anh ấy bảo tụi mình đừng lo.
They said they would come back later.|Họ nói lát nữa sẽ quay lại.`),
  g("suy-doan", "B2", "Suy đoán: must, might, can't", "Dùng để nói mức độ chắc chắn khi bạn không biết rõ sự thật.", `
Gần như chắc chắn|must + động từ
Có thể|might, may, could + động từ
Gần như không thể|can't + động từ
Đoán về quá khứ|must have, might have, can't have + động từ dạng ba`, `
You must be tired after that flight.|Bay xong chắc bạn mệt lắm.
She might be at the library.|Có thể cô ấy đang ở thư viện.
That can't be true.|Chuyện đó không thể nào đúng.
He must have forgotten our meeting.|Chắc anh ấy quên buổi hẹn rồi.`, `
He mustn't be at home. The lights are off.|He can't be at home. The lights are off.|Đoán là “không thể” thì dùng “can't”. “Mustn't” là cấm.
She might to come.|She might come.|Sau “might” không có “to”.`, `
The lights are on, so they ___ be home.|must;can't;mustn't|Có dấu hiệu rõ nên gần như chắc chắn.
I'm not sure, but it ___ rain later.|might;must;can't|Không chắc thì dùng “might”.
He has just eaten. He ___ be hungry again.|can't;must;should to|Gần như không thể.
The ground is wet. It ___ last night.|must have rained;must rain;can't have rained|Đoán về quá khứ có dấu hiệu rõ.
I can't find my wallet. I ___ it on the bus.|might have left;might leave;must to leave|Đoán không chắc về quá khứ.
Câu nào nói “tôi khá chắc chắn”?|She must know him.;She might know him.;She could know him.|“Must” chắc hơn “might” và “could”.`, `
You must be very proud of her.|Chắc bạn tự hào về cô ấy lắm.
They might have missed the train.|Có thể họ đã lỡ chuyến tàu.
It can't be that difficult.|Chuyện đó không thể khó đến vậy.`),

  g("dao-ngu", "C1", "Đảo ngữ để nhấn mạnh", "Đưa cụm phủ định hoặc “only” lên đầu câu, rồi đảo trợ động từ lên trước chủ ngữ. Thường gặp trong bài nói trang trọng.", `
Phủ định|Never have I seen ...
Rarely, seldom|Rarely do we get ...
Only|Only then did I understand.
Not only|Not only did he come, but he also helped.`, `
Never have I felt so welcome.|Chưa bao giờ mình thấy được chào đón như vậy.
Only later did she realize her mistake.|Mãi sau cô ấy mới nhận ra lỗi của mình.
Not only is it cheap, but it's also healthy.|Nó không chỉ rẻ mà còn tốt cho sức khỏe.
Under no circumstances should you open this door.|Dù thế nào bạn cũng không được mở cửa này.`, `
Never I have seen this.|Never have I seen this.|Phải đảo “have” lên trước “I”.
Only then I understood.|Only then did I understand.|Không có trợ động từ thì thêm “did”.`, `
Rarely ___ such a good speaker.|do we hear;we hear;we do hear|Đảo “do” lên trước “we”.
Not until midnight ___ home.|did he get;he got;got he|Thêm “did” và động từ về dạng gốc.
Not only ___ late, but he also forgot the tickets.|was he;he was;did he|Câu gốc có “was”, đảo “was”.
Seldom ___ so many people in this square.|have I seen;I have seen;did I saw|Đảo “have” lên trước “I”.
Only by practicing every day ___ improve.|will you;you will;you|Đảo “will” ở vế chính.
Chọn câu đúng.|No sooner had we sat down than the phone rang.;No sooner we had sat down than the phone rang.;No sooner had we sat down when than the phone rang.|“No sooner had ... than”.`, `
Never have I heard such a story.|Chưa bao giờ mình nghe một câu chuyện như vậy.
Only then did we understand the problem.|Lúc đó tụi mình mới hiểu vấn đề.
Rarely does she make a mistake.|Hiếm khi cô ấy mắc lỗi.`),
  g("dieu-kien-3", "C1", "Điều kiện loại 3 và hỗn hợp", "Loại 3 nói về điều không có thật trong quá khứ. Loại hỗn hợp nối điều đã xảy ra với kết quả ở hiện tại.", `
Loại 3|If + had + dạng ba, would have + dạng ba
Hỗn hợp|If + had + dạng ba, would + động từ
Đảo ngữ|Had I known, I would have helped.`, `
If I had left earlier, I wouldn't have missed the train.|Nếu đi sớm hơn, mình đã không lỡ tàu.
If she had taken the job, she would be in London now.|Nếu nhận việc đó, giờ cô ấy đã ở London.
Had I known, I would have told you.|Nếu biết, mình đã nói với bạn.
We could have won if we had trained harder.|Tụi mình đã có thể thắng nếu tập chăm hơn.`, `
If I would have known, I would have come.|If I had known, I would have come.|Vế “if” dùng “had”, không dùng “would have”.
If you had asked, I would helped.|If you had asked, I would have helped.|Kết quả trong quá khứ cần “would have”.`, `
If he ___ the map, he wouldn't have got lost.|had checked;checked;would have checked|Điều không có thật trong quá khứ.
If I hadn't studied law, I ___ a teacher now.|would be;would have been;will be|Có “now” nên kết quả ở hiện tại.
We would have come if you ___ us.|had invited;invited;would invite|Vế “if” của loại 3 dùng “had”.
___ I seen the sign, I would have stopped.|Had;If;Have|Đảo ngữ bỏ “if” và đưa “had” lên đầu.
If it hadn't rained, the match ___ canceled.|wouldn't have been;wouldn't be;hadn't been|Kết quả trong quá khứ, bị động.
Câu nào có nghĩa “Cô ấy đã không gọi, nên tôi lo”?|If she had called, I wouldn't have worried.;If she called, I won't worry.;If she hadn't called, I would have worried.|Thực tế ngược lại với cả hai vế.`, `
If I had known, I would have helped you.|Nếu biết thì mình đã giúp bạn.
She would be here if she had caught the bus.|Nếu bắt kịp xe buýt thì giờ cô ấy đã ở đây.
Had we booked earlier, we would have saved money.|Nếu đặt sớm hơn, tụi mình đã tiết kiệm được tiền.`),
  g("nhan-manh-va-giam-nhe", "C1", "Nhấn mạnh và nói giảm nhẹ", "Dùng “It is ... that” hoặc “What ... is” để nhấn vào một ý. Dùng “seem, tend to, somewhat” để nêu ý kiến mà không quá khẳng định.", `
Nhấn mạnh|It was Lan who found the answer. What I need is time.
Giảm nhẹ|It seems that ... People tend to ... It's somewhat risky.
Giữ khoảng cách|It could be argued that ...`, `
What surprised me was his honesty.|Điều làm mình bất ngờ là sự thật thà của anh ấy.
It was her patience that saved us.|Chính sự kiên nhẫn của cô ấy đã cứu tụi mình.
Prices tend to rise in summer.|Giá thường có xu hướng tăng vào mùa hè.
It could be argued that both sides are right.|Có thể nói rằng cả hai bên đều đúng.`, `
What I need it is time.|What I need is time.|Không thêm “it” sau vế “what”.
People are tend to forget.|People tend to forget.|“Tend” là động từ thường, không cần “are”.`, `
___ I like most is the view.|What;That;Which one|“What” nghĩa là “điều mà”.
It was my sister ___ called you.|who;which;what|Nhấn vào người dùng “who” hoặc “that”.
Young people ___ to use their phones more.|tend;tends;are tend|“Tend to” chia như động từ thường.
The results ___ to support this idea.|seem;are seem;seeming|“Seem to” giúp kết luận bớt tuyệt đối.
Câu nào nêu ý kiến nhẹ nhàng nhất?|This may not be the best option.;This is a terrible option.;This is never the best option.|“May not” để ngỏ khả năng khác.
Chọn câu đúng.|It was in Hue that they met.;It was in Hue where that they met.;It in Hue was that they met.|Mẫu “It was ... that”.`, `
What we need is more practice.|Điều tụi mình cần là luyện tập nhiều hơn.
It was the noise that woke me up.|Chính tiếng ồn làm mình thức giấc.
People tend to forget their mistakes.|Người ta thường hay quên lỗi của mình.`),
];
