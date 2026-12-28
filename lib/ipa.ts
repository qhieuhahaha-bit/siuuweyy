/** 40 âm tiếng Anh giọng Mỹ. Trong từ mẫu, phần nằm giữa hai dấu * là chỗ phát ra âm đó. */
export type Sound = { id: string; ipa: string; how: string; trap: string; words: string[]; pair?: [string, string] };
export type SoundGroup = { id: string; title: string; sounds: Sound[] };
const s = (id: string, ipa: string, how: string, trap: string, words: string, pair?: string): Sound => ({ id, ipa, how, trap, words: words.split(" "), pair: pair ? (pair.split(" ") as [string, string]) : undefined });

export const soundGroups: SoundGroup[] = [
  {
    id: "nguyen-am-don", title: "Nguyên âm đơn",
    sounds: [
      s("i-dai", "iː", "Kéo hai khóe môi sang ngang như đang cười, lưỡi nâng cao về phía trước. Giữ âm dài.", "Đọc ngắn như “i” tiếng Việt, làm “sheep” nghe thành “ship”.", "s*ee* t*ea*ch p*eo*ple", "sheep ship"),
      s("i-ngan", "ɪ", "Môi và hàm thả lỏng, miệng mở hơn âm /iː/ một chút. Âm ngắn, nằm giữa “i” và “ê”.", "Đọc thành “i” căng như tiếng Việt.", "s*i*t b*i*g ch*i*cken", "fill feel"),
      s("e", "ɛ", "Miệng mở vừa, lưỡi ở phía trước. Gần giống “e” tiếng Việt nhưng ngắn.", "Đọc giống hệt /æ/, làm “bed” và “bad” không khác nhau.", "b*e*d fr*ie*nd h*ea*d", "men man"),
      s("ae", "æ", "Mở miệng thật rộng, hạ hàm xuống, lưỡi nằm thấp và đưa ra trước.", "Mở miệng chưa đủ rộng nên nghe thành “e”.", "c*a*t b*a*d th*a*nk", "bad bed"),
      s("a", "ɑː", "Mở miệng rộng như khi bác sĩ khám họng, lưỡi hạ thấp ra sau.", "Thấy chữ “o” nên đọc thành “o” hoặc “ô”, ví dụ “hot”.", "h*o*t f*a*ther j*o*b", "cop cup"),
      s("o-mo", "ɔː", "Môi hơi tròn, hàm hạ xuống, giữ âm dài.", "Đọc thành “ô” tròn môi quá mức.", "d*au*ghter t*a*lk *a*ll", "called cold"),
      s("u-ngan", "ʊ", "Môi hơi tròn nhưng thả lỏng, âm ngắn và nhẹ.", "Chu môi mạnh như “u” tiếng Việt.", "b*oo*k g*oo*d p*u*t", "full fool"),
      s("u-dai", "uː", "Môi tròn và đưa ra trước, giữ âm dài.", "Đọc quá ngắn, làm “fool” nghe thành “full”.", "f*oo*d bl*ue* sh*oe*", "fool full"),
      s("a-ngan", "ʌ", "Miệng mở nhẹ, lưỡi ở giữa, hơi bật ra ngắn. Gần giống “ă” hoặc “ớ” ngắn.", "Thấy chữ “u” nên đọc thành “u”, ví dụ “bus”.", "b*u*s l*o*ve m*o*ney", "luck lock"),
      s("schwa", "ə", "Thả lỏng hoàn toàn, phát ra một tiếng “ơ” rất ngắn và nhẹ. Âm này chỉ nằm ở âm tiết không nhấn.", "Đọc rõ mọi âm tiết. Người bản xứ lướt rất nhanh qua âm này.", "*a*bout teach*e*r b*a*nana"),
      s("er", "ɝː", "Đọc “ơ” kéo dài và cong lưỡi về phía sau, đầu lưỡi không chạm vòm miệng.", "Bỏ mất âm r, làm “bird” nghe thành “bớt”.", "b*ir*d w*or*k g*ir*l", "work walk"),
    ],
  },
  {
    id: "nguyen-am-doi", title: "Nguyên âm đôi",
    sounds: [
      s("ei", "eɪ", "Bắt đầu bằng “ê” rồi trượt nhẹ sang “i”.", "Đọc thành “ê” ngắn, không trượt sang “i”.", "d*ay* m*a*ke tr*ai*n", "late let"),
      s("ai", "aɪ", "Bắt đầu bằng “a” mở rộng rồi trượt sang “i”.", "Nuốt phụ âm đứng sau, ví dụ “like” thành “lai”.", "m*y* t*i*me r*igh*t", "light late"),
      s("oi", "ɔɪ", "Bắt đầu với môi tròn như “o” rồi trượt sang “i”.", "Đọc quá nhanh thành một âm.", "b*oy* c*oi*n enj*oy*"),
      s("au", "aʊ", "Bắt đầu bằng “a” mở rộng rồi chu môi dần về “u”.", "Nuốt phụ âm cuối, ví dụ “house” thành “hao”.", "n*ow* h*ou*se t*ow*n", "found fond"),
      s("ou", "oʊ", "Bắt đầu với “ô” rồi chu môi tròn hơn về “u”.", "Đọc thành “ô” đứng yên, ví dụ “no”.", "g*o* h*o*me ph*o*ne", "cold called"),
    ],
  },
  {
    id: "phu-am-cap", title: "Phụ âm đi theo cặp",
    sounds: [
      s("p", "p", "Mím môi rồi bật hơi mạnh. Để tay trước miệng sẽ thấy luồng hơi.", "Không bật hơi, làm “pen” nghe thành “ben”.", "*p*en ha*pp*y sto*p*", "pack back"),
      s("b", "b", "Mím môi rồi mở ra, cổ họng rung. Không bật hơi.", "Ở cuối từ hay bị đọc thành /p/ hoặc bỏ mất.", "*b*ook ta*b*le jo*b*", "cab cap"),
      s("t", "t", "Đầu lưỡi chạm phần lợi sau răng cửa trên rồi bật hơi.", "Bỏ mất /t/ ở cuối từ, ví dụ “right” thành “rai”.", "*t*en *t*ea ca*t*", "seat see"),
      s("d", "d", "Đặt lưỡi như /t/ nhưng cổ họng rung, không bật hơi.", "Ở cuối từ hay bị đọc thành /t/.", "*d*og la*d*y foo*d*", "bad bat"),
      s("k", "k", "Phần sau của lưỡi chạm vòm mềm rồi bật hơi.", "Không bật ra ở cuối từ, ví dụ “like”.", "*k*ey s*ch*ool boo*k*", "back bag"),
      s("g", "ɡ", "Đặt lưỡi như /k/ nhưng cổ họng rung.", "Đọc nhẹ như “g” trong “gà”. Âm này phải bật ra rõ.", "*g*o a*g*ain bi*g*", "gold cold"),
      s("f", "f", "Răng cửa trên chạm nhẹ môi dưới, thổi hơi ra.", "Bỏ mất ở cuối từ, ví dụ “wife” thành “wai”.", "*f*ish co*ff*ee lau*gh*", "fan van"),
      s("v", "v", "Đặt răng môi như /f/ nhưng cổ họng rung.", "Ở cuối từ hay bị bỏ mất, ví dụ “five” và “live”.", "*v*ery se*v*en fi*v*e", "vest west"),
      s("th-nhe", "θ", "Đặt đầu lưỡi giữa hai hàm răng rồi thổi hơi ra, cổ họng không rung.", "Đọc thành “th” tiếng Việt hoặc /t/, ví dụ “three” thành “tree”.", "*th*ink bir*th*day mou*th*", "three tree"),
      s("th-rung", "ð", "Đặt đầu lưỡi giữa hai hàm răng, cổ họng rung.", "Đọc thành “đ” hoặc “d”, ví dụ “they” thành “đây”.", "*th*is mo*th*er *th*ey", "they day"),
      s("s", "s", "Hai hàm răng khép gần nhau, hơi thoát ra thành tiếng xì.", "Quên /s/ ở cuối từ, làm mất dấu hiệu số nhiều và thì hiện tại.", "*s*un ri*c*e book*s*", "rice rise"),
      s("z", "z", "Đặt miệng như /s/ nhưng cổ họng rung, nghe như tiếng ong.", "Đọc thành /s/ hoặc “gi”, ví dụ “zero”.", "*z*ero mu*s*ic dog*s*", "eyes ice"),
      s("sh", "ʃ", "Môi tròn đưa ra trước, lưỡi lùi lại, thổi hơi như khi bảo ai đó im lặng.", "Đọc thành /s/, ví dụ “she” thành “si”.", "*sh*e sta*ti*on fi*sh*", "sheet seat"),
      s("zh", "ʒ", "Đặt miệng như /ʃ/ nhưng cổ họng rung.", "Đọc thành “gi” hoặc /z/, ví dụ “television”.", "televi*si*on u*su*ally mea*su*re"),
      s("ch", "tʃ", "Bắt đầu bằng /t/ rồi bật ngay sang /ʃ/, môi tròn.", "Đọc như “ch” tiếng Việt, không có hơi bật.", "*ch*air tea*ch*er wa*tch*", "chair share"),
      s("j", "dʒ", "Bắt đầu bằng /d/ rồi chuyển ngay sang /ʒ/, cổ họng rung.", "Đọc thành “gi” tiếng Việt, ví dụ “job”.", "*j*ob oran*ge* *j*uice", "jeep cheap"),
    ],
  },
  {
    id: "phu-am-khac", title: "Phụ âm còn lại",
    sounds: [
      s("m", "m", "Mím hai môi, hơi đi ra bằng mũi.", "Âm này dễ, chỉ cần khép môi hẳn ở cuối từ.", "*m*an su*mm*er ti*m*e", "some sun"),
      s("n", "n", "Đầu lưỡi chạm lợi sau răng cửa trên, hơi đi ra bằng mũi.", "Ở cuối từ phải để lưỡi chạm lợi, ví dụ “nine”.", "*n*o di*nn*er te*n*", "sin sing"),
      s("ng", "ŋ", "Phần sau của lưỡi chạm vòm mềm, hơi đi ra bằng mũi, giống “ng” tiếng Việt.", "Thêm “g” vào cuối, ví dụ “singg”.", "si*ng* thi*n*k eveni*ng*", "sing sin"),
      s("h", "h", "Mở miệng và thở hơi nhẹ ra.", "Âm này dễ. Nhớ rằng chữ “h” trong “hour” và “honest” không đọc.", "*h*ot be*h*ind *wh*o", "hear ear"),
      s("l", "l", "Đầu lưỡi chạm lợi sau răng cửa trên, hơi đi ra hai bên lưỡi.", "Ở cuối từ hay bị đọc thành “n” hoặc “u”, ví dụ “school”.", "*l*ove he*ll*o schoo*l*", "light right"),
      s("r", "r", "Cong lưỡi về phía sau, không chạm vòm miệng, môi hơi tròn.", "Rung lưỡi như “r” tiếng Việt, hoặc đọc thành “z”.", "*r*ed so*rr*y ca*r*", "read lead"),
      s("w", "w", "Chu môi tròn như “u” rồi mở nhanh sang âm sau.", "Đọc thành “v”, ví dụ “wine” thành “vine”.", "*w*e a*w*ay q*u*een", "wine vine"),
      s("y", "j", "Lưỡi nâng cao như “i” rồi trượt nhanh sang âm sau.", "Đọc thành “d” hoặc “gi”, ví dụ “yes”.", "*y*es *y*ou *y*ellow", "yet jet"),
    ],
  },
];
export const sounds = soundGroups.flatMap((g) => g.sounds);
export const plain = (w: string) => w.replaceAll("*", "");
/** Từ đọc riêng một mình cần dấu chấm để giọng hạ xuống tự nhiên. */
export const soundText = (w: string) => `${plain(w)[0].toUpperCase()}${plain(w).slice(1)}.`;

/** Quy tắc khi nói cả câu. Dấu ‿ là chỗ nối, chữ giữa hai dấu * là chỗ nhấn, ↗ ↘ là hướng giọng ở cuối câu. */
export type Example = { show: string; vi: string };
export type Rule = { id: string; title: string; how: string; examples: Example[] };
export const linking: Rule[] = [
  { id: "phu-nguyen", title: "Phụ âm nối sang nguyên âm", how: "Từ trước kết thúc bằng phụ âm, từ sau bắt đầu bằng nguyên âm: đọc liền như một từ.", examples: [{ show: "Pick‿it‿up, please.", vi: "Nhặt nó lên giúp mình." }, { show: "Can‿I have‿an‿apple?", vi: "Cho mình một quả táo được không?" }, { show: "Turn‿off the light.", vi: "Tắt đèn đi." }] },
  { id: "phu-phu", title: "Hai phụ âm giống nhau", how: "Chỉ đọc một lần nhưng giữ âm lâu hơn một chút, không dừng ở giữa.", examples: [{ show: "I need‿demo photos.", vi: "Mình cần ảnh mẫu." }, { show: "This is a big‿game.", vi: "Đây là một trận lớn." }, { show: "She has a red‿dress.", vi: "Cô ấy có một chiếc váy đỏ." }] },
  { id: "nguyen-nguyen", title: "Nguyên âm nối sang nguyên âm", how: "Sau âm “i” hoặc “ai” thì chêm nhẹ /j/. Sau âm “u” hoặc “âu” thì chêm nhẹ /w/. Âm chêm rất nhẹ, không đọc rõ thành chữ.", examples: [{ show: "I‿am tired.", vi: "Mình mệt." }, { show: "Do‿it now.", vi: "Làm ngay đi." }, { show: "Go‿out and play.", vi: "Ra ngoài chơi đi." }] },
  { id: "t-mem", title: "Âm /t/ giữa hai nguyên âm", how: "Trong giọng Mỹ, /t/ nằm giữa hai nguyên âm thường được đọc nhanh và mềm, gần giống /d/.", examples: [{ show: "I need some wa*t*er.", vi: "Mình cần chút nước." }, { show: "Tha*t*‿is be*tt*er.", vi: "Như vậy tốt hơn." }, { show: "Wai*t*‿a minute.", vi: "Đợi một phút." }] },
  { id: "bien-am", title: "/d/ và /t/ gặp /j/", how: "/d/ gặp “you” có thể thành /dʒ/, còn /t/ gặp “you” có thể thành /tʃ/ khi nói nhanh. Nói chậm và tách rõ cũng đúng.", examples: [{ show: "Di*d‿y*ou call me?", vi: "Bạn gọi mình à?" }, { show: "Nice to mee*t‿y*ou.", vi: "Rất vui được gặp bạn." }, { show: "Woul*d‿y*ou like some tea?", vi: "Bạn uống trà không?" }] },
];
export const melody: Rule[] = [
  { id: "nhan-tu", title: "Nhấn vào từ mang nghĩa", how: "Danh từ, động từ chính, tính từ và trạng từ được đọc rõ và cao hơn. Các từ như “a”, “the”, “to”, “of” thì đọc lướt.", examples: [{ show: "I *want* to *buy* a *new* *phone*.", vi: "Mình muốn mua điện thoại mới." }, { show: "She *works* in a *big* *hospital*.", vi: "Cô ấy làm ở một bệnh viện lớn." }, { show: "We *went* to the *beach* on *Sunday*.", vi: "Chủ nhật tụi mình đi biển." }] },
  { id: "cau-ke", title: "Câu kể thì xuống giọng", how: "Hạ giọng dần ở từ được nhấn cuối cùng để báo là bạn đã nói xong.", examples: [{ show: "I live in Hanoi. ↘", vi: "Mình sống ở Hà Nội." }, { show: "My brother is a doctor. ↘", vi: "Anh mình là bác sĩ." }, { show: "Thank you for your help. ↘", vi: "Cảm ơn bạn đã giúp." }] },
  { id: "cau-hoi-co-khong", title: "Câu hỏi có hoặc không thì lên giọng", how: "Câu trả lời là “yes” hoặc “no” thì thường nâng giọng ở cuối câu.", examples: [{ show: "Are you ready? ↗", vi: "Bạn sẵn sàng chưa?" }, { show: "Do you like coffee? ↗", vi: "Bạn thích cà phê không?" }, { show: "Is this your bag? ↗", vi: "Đây là túi của bạn à?" }] },
  { id: "cau-hoi-wh", title: "Câu hỏi có từ để hỏi thì xuống giọng", how: "Câu bắt đầu bằng what, where, when, who, why hoặc how thường hạ giọng ở cuối câu.", examples: [{ show: "Where do you live? ↘", vi: "Bạn sống ở đâu?" }, { show: "What time is it? ↘", vi: "Mấy giờ rồi?" }, { show: "How was your weekend? ↘", vi: "Cuối tuần của bạn thế nào?" }] },
];
export const ruleText = (show: string) => show.replaceAll("‿", " ").replace(/[*↗↘]/g, "").trim();
