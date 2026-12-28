// Tạo tự động từ content/bai-hoc bằng "npm run bai-hoc". Đừng sửa tay.
import type { LessonContent } from "./lessons";

export const moreLessons: Record<string, LessonContent> = {
 "so-dem-va-so-dien-thoai": {
  "goal": "Đọc số và trao đổi số điện thoại với một người bạn mới.",
  "scene": "Sau giờ học, Nam muốn xin số điện thoại của Emma để nhắn về bài tập.",
  "dialogue": [
   {
    "who": "Nam",
    "en": "Can I have your phone number?",
    "vi": "Cho mình xin số điện thoại của bạn được không?"
   },
   {
    "who": "Emma",
    "en": "Sure. It's five five five, zero one four two.",
    "vi": "Được chứ. Số mình là 555 0142."
   },
   {
    "who": "Nam",
    "en": "Five five five, zero one four two. Is that right?",
    "vi": "555 0142. Đúng không bạn?"
   },
   {
    "who": "Emma",
    "en": "Yes, that's right. What's yours?",
    "vi": "Đúng rồi. Còn số của bạn?"
   },
   {
    "who": "Nam",
    "en": "It's five five five, zero one six nine.",
    "vi": "Số mình là 555 0169."
   },
   {
    "who": "Emma",
    "en": "Sorry, is that one six nine or one five nine?",
    "vi": "Xin lỗi, 169 hay 159 vậy bạn?"
   },
   {
    "who": "Nam",
    "en": "One six nine.",
    "vi": "169 nhé."
   },
   {
    "who": "Emma",
    "en": "Thank you. How do you spell your name?",
    "vi": "Cảm ơn. Tên bạn đánh vần thế nào?"
   },
   {
    "who": "Nam",
    "en": "It's N, A, M. Nam.",
    "vi": "N, A, M. Nam."
   },
   {
    "who": "Emma",
    "en": "That's easy! How many students are in our class?",
    "vi": "Dễ quá! Lớp mình có bao nhiêu bạn nhỉ?"
   },
   {
    "who": "Nam",
    "en": "Twenty, I think. Eleven girls and nine boys.",
    "vi": "Chắc là hai mươi. Mười một nữ và chín nam."
   },
   {
    "who": "Emma",
    "en": "And what's our room number?",
    "vi": "Còn phòng học của mình số mấy?"
   },
   {
    "who": "Nam",
    "en": "It's room three zero four.",
    "vi": "Phòng 304."
   },
   {
    "who": "Emma",
    "en": "Great. I always forget that number!",
    "vi": "Tuyệt. Mình hay quên số đó lắm!"
   },
   {
    "who": "Nam",
    "en": "No problem. Is my number in your phone now?",
    "vi": "Không sao. Số mình có trong máy bạn chưa?"
   },
   {
    "who": "Emma",
    "en": "Got it. I'll text you tonight.",
    "vi": "Mình lưu rồi. Tối nay mình nhắn bạn nhé."
   }
  ],
  "tip": "Người Anh, Mỹ đọc số điện thoại theo từng chữ số. Số 0 đọc là “zero” hoặc “oh”.",
  "words": [
   {
    "en": "number",
    "ipa": "/ˈnʌmbɚ/",
    "vi": "số",
    "ex": "What's your phone number?",
    "exVi": "Số điện thoại của bạn là gì?"
   },
   {
    "en": "phone",
    "ipa": "/foʊn/",
    "vi": "điện thoại",
    "ex": "My phone is new.",
    "exVi": "Điện thoại của mình mới."
   },
   {
    "en": "right",
    "ipa": "/raɪt/",
    "vi": "đúng",
    "ex": "Is that right?",
    "exVi": "Như vậy đúng không?"
   },
   {
    "en": "yours",
    "ipa": "/jʊrz/",
    "vi": "cái của bạn",
    "ex": "This is my number. What's yours?",
    "exVi": "Đây là số của mình. Còn số của bạn?"
   },
   {
    "en": "zero",
    "ipa": "/ˈzɪroʊ/",
    "vi": "số không",
    "ex": "My number starts with zero.",
    "exVi": "Số của mình bắt đầu bằng số không."
   },
   {
    "en": "text",
    "ipa": "/tekst/",
    "vi": "nhắn tin",
    "ex": "Text me tonight.",
    "exVi": "Tối nay nhắn cho mình nhé."
   }
  ],
  "speak": [
   {
    "en": "Can I have your phone number?",
    "vi": "Cho mình xin số điện thoại của bạn được không?"
   },
   {
    "en": "Is that right?",
    "vi": "Như vậy đúng không?"
   },
   {
    "en": "What's yours?",
    "vi": "Còn của bạn thì sao?"
   }
  ],
  "quiz": [
   {
    "q": "Bạn muốn xin số điện thoại một cách lịch sự. Bạn nói gì?",
    "options": [
     "Give phone number.",
     "Can I have your phone number?",
     "How many is your phone?"
    ],
    "answer": 1,
    "why": "“Can I have…?” là cách xin một thứ gì đó lịch sự và dễ nhớ."
   },
   {
    "q": "Bạn đọc lại số và muốn kiểm tra xem đã đúng chưa.",
    "options": [
     "Is that right?",
     "Are you right?",
     "What's right?"
    ],
    "answer": 0,
    "why": "“That” chỉ dãy số bạn vừa đọc lại."
   },
   {
    "q": "Số 0 trong số điện thoại đọc thế nào?",
    "options": [
     "none",
     "empty",
     "zero hoặc oh"
    ],
    "answer": 2,
    "why": "Cả “zero” và “oh” đều dùng được khi đọc từng chữ số."
   },
   {
    "q": "Emma đã cho số của mình, rồi hỏi “What's yours?”. Emma muốn biết gì?",
    "options": [
     "Tên của bạn",
     "Số điện thoại của bạn",
     "Điện thoại của bạn màu gì"
    ],
    "answer": 1,
    "why": "“Yours” thay cho “your phone number”, nên không cần nhắc lại cả cụm."
   }
  ]
 },
 "hoi-gio": {
  "goal": "Hỏi giờ và nói giờ theo cách đơn giản nhất.",
  "scene": "Lan và Ben đang ngồi ở thư viện. Lan có lớp vào buổi chiều.",
  "dialogue": [
   {
    "who": "Lan",
    "en": "Excuse me, Ben. What time is it?",
    "vi": "Ben ơi, mấy giờ rồi?"
   },
   {
    "who": "Ben",
    "en": "It's two fifteen.",
    "vi": "Hai giờ mười lăm."
   },
   {
    "who": "Lan",
    "en": "My class starts at two thirty!",
    "vi": "Lớp của mình bắt đầu lúc hai rưỡi!"
   },
   {
    "who": "Ben",
    "en": "Don't worry. You have fifteen minutes.",
    "vi": "Đừng lo. Bạn còn mười lăm phút."
   },
   {
    "who": "Lan",
    "en": "Oh, good. Is the classroom near here?",
    "vi": "Ồ, may quá. Phòng học có gần đây không?"
   },
   {
    "who": "Ben",
    "en": "Yes. It's a five-minute walk.",
    "vi": "Có. Đi bộ năm phút thôi."
   },
   {
    "who": "Lan",
    "en": "What time does your class start?",
    "vi": "Lớp của bạn bắt đầu lúc mấy giờ?"
   },
   {
    "who": "Ben",
    "en": "It starts at three o'clock.",
    "vi": "Ba giờ bắt đầu."
   },
   {
    "who": "Lan",
    "en": "And what time do you have lunch?",
    "vi": "Vậy mấy giờ bạn ăn trưa?"
   },
   {
    "who": "Ben",
    "en": "At twelve thirty. And you?",
    "vi": "Mười hai giờ rưỡi. Còn bạn?"
   },
   {
    "who": "Lan",
    "en": "At eleven thirty. I get hungry early!",
    "vi": "Mười một giờ rưỡi. Mình đói sớm lắm!"
   },
   {
    "who": "Ben",
    "en": "Me too! Is your watch slow?",
    "vi": "Mình cũng vậy! Đồng hồ của bạn chạy chậm à?"
   },
   {
    "who": "Lan",
    "en": "Yes, it's ten minutes slow.",
    "vi": "Ừ, nó chậm mười phút."
   },
   {
    "who": "Ben",
    "en": "Then use your phone. It's always right.",
    "vi": "Vậy xem điện thoại đi. Lúc nào cũng đúng."
   },
   {
    "who": "Lan",
    "en": "What time do you finish today?",
    "vi": "Hôm nay mấy giờ bạn xong?"
   },
   {
    "who": "Ben",
    "en": "At five o'clock. See you then!",
    "vi": "Năm giờ. Hẹn gặp bạn lúc đó nhé!"
   }
  ],
  "tip": "Cách dễ nhất là đọc giờ trước, phút sau: 2:15 là “two fifteen”. Chỉ dùng “o'clock” cho giờ chẵn.",
  "words": [
   {
    "en": "time",
    "ipa": "/taɪm/",
    "vi": "giờ, thời gian",
    "ex": "What time is it?",
    "exVi": "Mấy giờ rồi?"
   },
   {
    "en": "o'clock",
    "ipa": "/əˈklɑːk/",
    "vi": "giờ (giờ chẵn)",
    "ex": "It's five o'clock.",
    "exVi": "Bây giờ là năm giờ."
   },
   {
    "en": "start",
    "ipa": "/stɑːrt/",
    "vi": "bắt đầu",
    "ex": "The class starts at two.",
    "exVi": "Lớp bắt đầu lúc hai giờ."
   },
   {
    "en": "finish",
    "ipa": "/ˈfɪnɪʃ/",
    "vi": "kết thúc, xong",
    "ex": "I finish at five.",
    "exVi": "Mình xong lúc năm giờ."
   },
   {
    "en": "minute",
    "ipa": "/ˈmɪnɪt/",
    "vi": "phút",
    "ex": "Wait a minute, please.",
    "exVi": "Vui lòng đợi một phút."
   },
   {
    "en": "worry",
    "ipa": "/ˈwɝːi/",
    "vi": "lo lắng",
    "ex": "Don't worry.",
    "exVi": "Đừng lo."
   }
  ],
  "speak": [
   {
    "en": "What time is it?",
    "vi": "Mấy giờ rồi?"
   },
   {
    "en": "What time do you finish today?",
    "vi": "Hôm nay mấy giờ bạn xong?"
   },
   {
    "en": "Don't worry. You have time.",
    "vi": "Đừng lo. Bạn còn thời gian mà."
   }
  ],
  "quiz": [
   {
    "q": "Bạn muốn hỏi “Mấy giờ rồi?”",
    "options": [
     "What hour is?",
     "How time is it?",
     "What time is it?"
    ],
    "answer": 2,
    "why": "Hỏi giờ luôn bắt đầu bằng “What time”."
   },
   {
    "q": "7:30 đọc thế nào?",
    "options": [
     "seven thirty",
     "thirty seven",
     "seven thirty o'clock"
    ],
    "answer": 0,
    "why": "Đọc giờ trước, phút sau. Có phút thì không thêm “o'clock”."
   },
   {
    "q": "Điền vào chỗ trống: “My class starts ___ nine.”",
    "options": [
     "in",
     "at",
     "on"
    ],
    "answer": 1,
    "why": "Trước giờ cụ thể dùng “at”."
   },
   {
    "q": "“Don't worry” nghĩa là gì?",
    "options": [
     "Đừng đi",
     "Đừng muộn",
     "Đừng lo"
    ],
    "answer": 2,
    "why": "“Worry” là lo lắng, thêm “don't” phía trước để khuyên đừng làm."
   }
  ]
 },
 "ngay-trong-tuan": {
  "goal": "Nói thứ trong tuần và lịch học đơn giản.",
  "scene": "Huy và Mia so lịch học đầu kỳ.",
  "dialogue": [
   {
    "who": "Huy",
    "en": "What day is it today?",
    "vi": "Hôm nay thứ mấy nhỉ?"
   },
   {
    "who": "Mia",
    "en": "It's Wednesday.",
    "vi": "Thứ Tư."
   },
   {
    "who": "Huy",
    "en": "Do you have class on Friday?",
    "vi": "Thứ Sáu bạn có lớp không?"
   },
   {
    "who": "Mia",
    "en": "No, I don't. I have class on Monday and Thursday.",
    "vi": "Không. Mình có lớp thứ Hai và thứ Năm."
   },
   {
    "who": "Huy",
    "en": "Lucky you! I have class every day.",
    "vi": "Sướng thế! Ngày nào mình cũng có lớp."
   },
   {
    "who": "Mia",
    "en": "Every day? Even on Saturday?",
    "vi": "Ngày nào cũng có? Cả thứ Bảy luôn?"
   },
   {
    "who": "Huy",
    "en": "Yes. I have English on Saturday morning.",
    "vi": "Ừ. Sáng thứ Bảy mình học tiếng Anh."
   },
   {
    "who": "Mia",
    "en": "What do you have today?",
    "vi": "Hôm nay bạn học môn gì?"
   },
   {
    "who": "Huy",
    "en": "I have math and history today.",
    "vi": "Hôm nay mình học toán và lịch sử."
   },
   {
    "who": "Mia",
    "en": "What's your favorite day?",
    "vi": "Bạn thích ngày nào nhất?"
   },
   {
    "who": "Huy",
    "en": "Tuesday. I only have one class.",
    "vi": "Thứ Ba. Mình chỉ có một lớp."
   },
   {
    "who": "Mia",
    "en": "My favorite day is Friday.",
    "vi": "Mình thích thứ Sáu nhất."
   },
   {
    "who": "Huy",
    "en": "What do you do on Friday?",
    "vi": "Thứ Sáu bạn làm gì?"
   },
   {
    "who": "Mia",
    "en": "I play badminton with my friends.",
    "vi": "Mình chơi cầu lông với bạn bè."
   },
   {
    "who": "Huy",
    "en": "That sounds fun. I need more free time!",
    "vi": "Nghe vui quá. Mình cần thêm thời gian rảnh!"
   },
   {
    "who": "Mia",
    "en": "At least we can rest on Sunday.",
    "vi": "Ít ra Chủ nhật mình được nghỉ."
   }
  ],
  "tip": "Trước thứ trong tuần dùng “on”: on Monday, on Friday. Tên thứ luôn viết hoa chữ đầu.",
  "words": [
   {
    "en": "day",
    "ipa": "/deɪ/",
    "vi": "ngày",
    "ex": "What day is it today?",
    "exVi": "Hôm nay thứ mấy?"
   },
   {
    "en": "Monday",
    "ipa": "/ˈmʌndeɪ/",
    "vi": "thứ Hai",
    "ex": "I have class on Monday.",
    "exVi": "Mình có lớp thứ Hai."
   },
   {
    "en": "Wednesday",
    "ipa": "/ˈwenzdeɪ/",
    "vi": "thứ Tư",
    "ex": "Today is Wednesday.",
    "exVi": "Hôm nay là thứ Tư."
   },
   {
    "en": "every day",
    "ipa": "/ˈevri deɪ/",
    "vi": "mỗi ngày",
    "ex": "I study English every day.",
    "exVi": "Mình học tiếng Anh mỗi ngày."
   },
   {
    "en": "rest",
    "ipa": "/rest/",
    "vi": "nghỉ ngơi",
    "ex": "I rest on Sunday.",
    "exVi": "Mình nghỉ vào Chủ nhật."
   },
   {
    "en": "lucky",
    "ipa": "/ˈlʌki/",
    "vi": "may mắn",
    "ex": "You are lucky.",
    "exVi": "Bạn may mắn thật."
   }
  ],
  "speak": [
   {
    "en": "What day is it today?",
    "vi": "Hôm nay thứ mấy?"
   },
   {
    "en": "Do you have class on Friday?",
    "vi": "Thứ Sáu bạn có lớp không?"
   },
   {
    "en": "I have class every day.",
    "vi": "Ngày nào mình cũng có lớp."
   }
  ],
  "quiz": [
   {
    "q": "Câu nào hỏi hôm nay là thứ mấy?",
    "options": [
     "What day is it today?",
     "What time is today?",
     "How is today?"
    ],
    "answer": 0,
    "why": "“Day” hỏi về thứ, còn “time” hỏi về giờ."
   },
   {
    "q": "Điền vào chỗ trống: “I have class ___ Monday.”",
    "options": [
     "at",
     "in",
     "on"
    ],
    "answer": 2,
    "why": "Trước thứ trong tuần dùng “on”."
   },
   {
    "q": "Chữ nào không được phát âm trong “Wednesday”?",
    "options": [
     "chữ s",
     "chữ d đầu tiên",
     "chữ y"
    ],
    "answer": 1,
    "why": "“Wednesday” đọc là /ˈwenzdeɪ/, chữ d đầu tiên bị câm."
   },
   {
    "q": "“Every day” nghĩa là gì?",
    "options": [
     "Mỗi ngày",
     "Một ngày nào đó",
     "Cả ngày hôm nay"
    ],
    "answer": 0,
    "why": "“Every” là mỗi, mọi. “Cả ngày” là “all day”."
   }
  ]
 },
 "hen-lich": {
  "goal": "Hẹn một buổi gặp: chọn ngày, giờ và địa điểm.",
  "scene": "Trang muốn rủ David học nhóm trước kỳ thi.",
  "dialogue": [
   {
    "who": "Trang",
    "en": "Do you want to study together this week?",
    "vi": "Tuần này bạn muốn học cùng không?"
   },
   {
    "who": "David",
    "en": "Good idea. Are you free on Tuesday?",
    "vi": "Ý hay đấy. Thứ Ba bạn rảnh không?"
   },
   {
    "who": "Trang",
    "en": "Sorry, I'm busy on Tuesday. How about Thursday?",
    "vi": "Tiếc quá, thứ Ba mình bận. Thứ Năm thì sao?"
   },
   {
    "who": "David",
    "en": "Thursday is fine. What time?",
    "vi": "Thứ Năm được. Mấy giờ?"
   },
   {
    "who": "Trang",
    "en": "Three o'clock, at the library?",
    "vi": "Ba giờ, ở thư viện nhé?"
   },
   {
    "who": "David",
    "en": "Which library? The big one or the small one?",
    "vi": "Thư viện nào? Cái lớn hay cái nhỏ?"
   },
   {
    "who": "Trang",
    "en": "The big one, near the park.",
    "vi": "Cái lớn, gần công viên."
   },
   {
    "who": "David",
    "en": "OK. How long do you want to study?",
    "vi": "Được. Bạn muốn học bao lâu?"
   },
   {
    "who": "Trang",
    "en": "About two hours. Is that OK?",
    "vi": "Khoảng hai tiếng. Được không?"
   },
   {
    "who": "David",
    "en": "Yes. I have to go home at five thirty.",
    "vi": "Được. Năm rưỡi mình phải về nhà."
   },
   {
    "who": "Trang",
    "en": "No problem. What do you want to study first?",
    "vi": "Không sao. Bạn muốn học gì trước?"
   },
   {
    "who": "David",
    "en": "Can we start with grammar?",
    "vi": "Mình bắt đầu bằng ngữ pháp được không?"
   },
   {
    "who": "Trang",
    "en": "Sure. I'll bring my notes.",
    "vi": "Được. Mình sẽ mang vở ghi."
   },
   {
    "who": "David",
    "en": "And I'll bring some snacks.",
    "vi": "Còn mình sẽ mang đồ ăn vặt."
   },
   {
    "who": "Trang",
    "en": "Great! Let's meet at the front door.",
    "vi": "Tuyệt! Gặp nhau ở cửa trước nhé."
   },
   {
    "who": "David",
    "en": "Perfect. See you on Thursday!",
    "vi": "Tuyệt. Hẹn thứ Năm gặp!"
   }
  ],
  "tip": "“How about…?” dùng để đề nghị một lựa chọn khác: How about Thursday? How about three o'clock?",
  "words": [
   {
    "en": "together",
    "ipa": "/təˈɡeðɚ/",
    "vi": "cùng nhau",
    "ex": "Let's study together.",
    "exVi": "Mình học cùng nhau đi."
   },
   {
    "en": "busy",
    "ipa": "/ˈbɪzi/",
    "vi": "bận",
    "ex": "I'm busy today.",
    "exVi": "Hôm nay mình bận."
   },
   {
    "en": "idea",
    "ipa": "/aɪˈdiːə/",
    "vi": "ý kiến, ý tưởng",
    "ex": "That's a good idea.",
    "exVi": "Ý đó hay đấy."
   },
   {
    "en": "library",
    "ipa": "/ˈlaɪbreri/",
    "vi": "thư viện",
    "ex": "I'm at the library.",
    "exVi": "Mình đang ở thư viện."
   },
   {
    "en": "week",
    "ipa": "/wiːk/",
    "vi": "tuần",
    "ex": "I'm free this week.",
    "exVi": "Tuần này mình rảnh."
   },
   {
    "en": "perfect",
    "ipa": "/ˈpɝːfɪkt/",
    "vi": "tuyệt, hoàn hảo",
    "ex": "Three o'clock is perfect.",
    "exVi": "Ba giờ là tuyệt nhất."
   }
  ],
  "speak": [
   {
    "en": "Are you free on Tuesday?",
    "vi": "Thứ Ba bạn rảnh không?"
   },
   {
    "en": "Sorry, I'm busy.",
    "vi": "Xin lỗi, mình bận."
   },
   {
    "en": "How about Thursday?",
    "vi": "Thứ Năm thì sao?"
   }
  ],
  "quiz": [
   {
    "q": "Bạn muốn hỏi bạn mình có rảnh không.",
    "options": [
     "Are you empty?",
     "Are you free?",
     "Do you free?"
    ],
    "answer": 1,
    "why": "“Free” là tính từ nên đi với “are”. “Empty” chỉ đồ vật trống rỗng."
   },
   {
    "q": "Bạn mình bận thứ Ba. Bạn đề nghị thứ Năm thế nào?",
    "options": [
     "How about Thursday?",
     "Who about Thursday?",
     "What Thursday?"
    ],
    "answer": 0,
    "why": "“How about…?” dùng để đưa ra một đề nghị."
   },
   {
    "q": "Từ nào trái nghĩa với “free” trong bài này?",
    "options": [
     "late",
     "tired",
     "busy"
    ],
    "answer": 2,
    "why": "“Free” là rảnh, “busy” là bận."
   },
   {
    "q": "Điền vào chỗ trống: “See you at three ___ the library.”",
    "options": [
     "on",
     "at",
     "to"
    ],
    "answer": 1,
    "why": "Dùng “at” cho một địa điểm cụ thể làm nơi gặp."
   }
  ]
 },
 "gioi-thieu-gia-dinh": {
  "goal": "Giới thiệu người thân và nói nhà mình có mấy người.",
  "scene": "Mai cho Jack xem một tấm ảnh gia đình.",
  "dialogue": [
   {
    "who": "Jack",
    "en": "Is this your family?",
    "vi": "Đây là gia đình bạn à?"
   },
   {
    "who": "Mai",
    "en": "Yes. This is my mother, and this is my father.",
    "vi": "Ừ. Đây là mẹ mình, còn đây là bố mình."
   },
   {
    "who": "Jack",
    "en": "Who is the boy next to you?",
    "vi": "Cậu bé cạnh bạn là ai vậy?"
   },
   {
    "who": "Mai",
    "en": "He's my younger brother. He's ten.",
    "vi": "Em trai mình đó. Em ấy mười tuổi."
   },
   {
    "who": "Jack",
    "en": "He's cute! Do you have any sisters?",
    "vi": "Dễ thương quá! Bạn có chị em gái không?"
   },
   {
    "who": "Mai",
    "en": "No, I don't. There are four people in my family.",
    "vi": "Không. Nhà mình có bốn người."
   },
   {
    "who": "Jack",
    "en": "Who is this? Is she your aunt?",
    "vi": "Đây là ai? Cô của bạn à?"
   },
   {
    "who": "Mai",
    "en": "No, she's my grandmother! She looks young.",
    "vi": "Không, bà mình đó! Bà trông trẻ lắm."
   },
   {
    "who": "Jack",
    "en": "Wow! How old is she?",
    "vi": "Ồ! Bà bao nhiêu tuổi rồi?"
   },
   {
    "who": "Mai",
    "en": "She's sixty-five.",
    "vi": "Bà sáu mươi lăm tuổi."
   },
   {
    "who": "Jack",
    "en": "Does she live with you?",
    "vi": "Bà có sống cùng nhà bạn không?"
   },
   {
    "who": "Mai",
    "en": "No, she lives near our house. How about your family?",
    "vi": "Không, bà sống gần nhà mình. Còn gia đình bạn?"
   },
   {
    "who": "Jack",
    "en": "I have two older sisters.",
    "vi": "Mình có hai chị gái."
   },
   {
    "who": "Mai",
    "en": "What do they do?",
    "vi": "Các chị làm nghề gì?"
   },
   {
    "who": "Jack",
    "en": "One is a nurse, and one is a teacher.",
    "vi": "Một chị là y tá, một chị là giáo viên."
   },
   {
    "who": "Mai",
    "en": "That's great! Do you have a photo?",
    "vi": "Hay quá! Bạn có ảnh không?"
   }
  ],
  "tip": "Tiếng Anh không bắt buộc phân biệt anh hay em. Cần nói rõ thì thêm “older” (lớn hơn) hoặc “younger” (nhỏ hơn).",
  "words": [
   {
    "en": "family",
    "ipa": "/ˈfæməli/",
    "vi": "gia đình",
    "ex": "I love my family.",
    "exVi": "Mình yêu gia đình mình."
   },
   {
    "en": "mother",
    "ipa": "/ˈmʌðɚ/",
    "vi": "mẹ",
    "ex": "My mother is a teacher.",
    "exVi": "Mẹ mình là giáo viên."
   },
   {
    "en": "father",
    "ipa": "/ˈfɑːðɚ/",
    "vi": "bố",
    "ex": "This is my father.",
    "exVi": "Đây là bố mình."
   },
   {
    "en": "brother",
    "ipa": "/ˈbrʌðɚ/",
    "vi": "anh trai, em trai",
    "ex": "I have one brother.",
    "exVi": "Mình có một anh trai."
   },
   {
    "en": "sister",
    "ipa": "/ˈsɪstɚ/",
    "vi": "chị gái, em gái",
    "ex": "My sister is a student.",
    "exVi": "Chị mình là sinh viên."
   },
   {
    "en": "younger",
    "ipa": "/ˈjʌŋɡɚ/",
    "vi": "nhỏ tuổi hơn",
    "ex": "He's my younger brother.",
    "exVi": "Em ấy là em trai mình."
   }
  ],
  "speak": [
   {
    "en": "This is my mother.",
    "vi": "Đây là mẹ mình."
   },
   {
    "en": "Do you have any sisters?",
    "vi": "Bạn có chị em gái không?"
   },
   {
    "en": "He's my younger brother.",
    "vi": "Em ấy là em trai mình."
   }
  ],
  "quiz": [
   {
    "q": "“Em trai” nói thế nào?",
    "options": [
     "small brother",
     "older brother",
     "younger brother"
    ],
    "answer": 2,
    "why": "“Younger” là nhỏ tuổi hơn, “older” là lớn tuổi hơn."
   },
   {
    "q": "Bạn giới thiệu bố mình với một người bạn.",
    "options": [
     "This is my father.",
     "He my father.",
     "Here my father is."
    ],
    "answer": 0,
    "why": "Mẫu câu giới thiệu người khác là “This is…”."
   },
   {
    "q": "Nói “Nhà mình có bốn người.”",
    "options": [
     "My family has four person.",
     "There are four people in my family.",
     "There is four people in my family."
    ],
    "answer": 1,
    "why": "“People” là số nhiều nên đi với “there are”."
   },
   {
    "q": "Điền vào chỗ trống: “Do you have ___ sisters?”",
    "options": [
     "a",
     "one",
     "any"
    ],
    "answer": 2,
    "why": "Trong câu hỏi với danh từ số nhiều, dùng “any”."
   }
  ]
 },
 "ta-ngoai-hinh": {
  "goal": "Tả một người để người khác nhận ra.",
  "scene": "Phúc đón Sara, bạn của Kate, ở quán cà phê. Phúc chưa gặp Sara bao giờ.",
  "dialogue": [
   {
    "who": "Phúc",
    "en": "What does Sara look like?",
    "vi": "Sara trông thế nào vậy?"
   },
   {
    "who": "Kate",
    "en": "She's tall, and she has short black hair.",
    "vi": "Bạn ấy cao, tóc đen ngắn."
   },
   {
    "who": "Phúc",
    "en": "Does she wear glasses?",
    "vi": "Bạn ấy có đeo kính không?"
   },
   {
    "who": "Kate",
    "en": "Yes, she does. And she's wearing a blue shirt today.",
    "vi": "Có. Và hôm nay bạn ấy mặc áo xanh dương."
   },
   {
    "who": "Phúc",
    "en": "Is she wearing a hat?",
    "vi": "Bạn ấy có đội mũ không?"
   },
   {
    "who": "Kate",
    "en": "No, but she has a big yellow bag.",
    "vi": "Không, nhưng bạn ấy có một chiếc túi vàng to."
   },
   {
    "who": "Phúc",
    "en": "How old is she?",
    "vi": "Bạn ấy bao nhiêu tuổi?"
   },
   {
    "who": "Kate",
    "en": "She's twenty, the same as you.",
    "vi": "Hai mươi, bằng tuổi bạn."
   },
   {
    "who": "Phúc",
    "en": "Is her hair straight or curly?",
    "vi": "Tóc bạn ấy thẳng hay xoăn?"
   },
   {
    "who": "Kate",
    "en": "It's curly, and very short.",
    "vi": "Tóc xoăn, và rất ngắn."
   },
   {
    "who": "Phúc",
    "en": "There are two girls with short hair here.",
    "vi": "Ở đây có hai bạn nữ tóc ngắn."
   },
   {
    "who": "Kate",
    "en": "Sara has a nice smile. Is one of them smiling?",
    "vi": "Sara cười rất tươi. Có ai trong hai người đang cười không?"
   },
   {
    "who": "Phúc",
    "en": "Yes! The tall girl is smiling at her phone.",
    "vi": "Có! Bạn cao đang cười với điện thoại."
   },
   {
    "who": "Kate",
    "en": "Does she have the yellow bag?",
    "vi": "Bạn ấy có cầm túi vàng không?"
   },
   {
    "who": "Phúc",
    "en": "Yes, she does! I see her now, near the door.",
    "vi": "Có! Mình thấy bạn ấy rồi, ở gần cửa."
   },
   {
    "who": "Kate",
    "en": "Great! Go and say hello.",
    "vi": "Tuyệt! Ra chào bạn ấy đi."
   }
  ],
  "tip": "“What does she look like?” hỏi về ngoại hình. Đáp bằng “She is” với tính từ (tall) và “She has” với đặc điểm (short hair).",
  "words": [
   {
    "en": "tall",
    "ipa": "/tɔːl/",
    "vi": "cao",
    "ex": "My brother is tall.",
    "exVi": "Anh mình cao."
   },
   {
    "en": "short",
    "ipa": "/ʃɔːrt/",
    "vi": "ngắn, thấp",
    "ex": "She has short hair.",
    "exVi": "Bạn ấy tóc ngắn."
   },
   {
    "en": "hair",
    "ipa": "/her/",
    "vi": "tóc",
    "ex": "His hair is black.",
    "exVi": "Tóc anh ấy màu đen."
   },
   {
    "en": "glasses",
    "ipa": "/ˈɡlæsɪz/",
    "vi": "kính mắt",
    "ex": "I wear glasses.",
    "exVi": "Mình đeo kính."
   },
   {
    "en": "shirt",
    "ipa": "/ʃɝːt/",
    "vi": "áo sơ mi, áo",
    "ex": "I like your shirt.",
    "exVi": "Mình thích áo của bạn."
   },
   {
    "en": "near",
    "ipa": "/nɪr/",
    "vi": "gần",
    "ex": "I live near here.",
    "exVi": "Mình sống gần đây."
   }
  ],
  "speak": [
   {
    "en": "What does she look like?",
    "vi": "Bạn ấy trông thế nào?"
   },
   {
    "en": "She has short black hair.",
    "vi": "Bạn ấy có mái tóc đen ngắn."
   },
   {
    "en": "Does she wear glasses?",
    "vi": "Bạn ấy có đeo kính không?"
   }
  ],
  "quiz": [
   {
    "q": "Câu nào hỏi về ngoại hình?",
    "options": [
     "What does she like?",
     "What does she look like?",
     "How is she?"
    ],
    "answer": 1,
    "why": "“Look like” là trông như thế nào. “What does she like?” hỏi cô ấy thích gì."
   },
   {
    "q": "Điền vào chỗ trống: “She ___ long hair.”",
    "options": [
     "is",
     "does",
     "has"
    ],
    "answer": 2,
    "why": "Nói về đặc điểm như tóc, mắt thì dùng “has”."
   },
   {
    "q": "Điền vào chỗ trống: “He ___ very tall.”",
    "options": [
     "is",
     "has",
     "does"
    ],
    "answer": 0,
    "why": "“Tall” là tính từ nên đi với “is”."
   },
   {
    "q": "“Glasses” trong “She wears glasses” là gì?",
    "options": [
     "Những cái ly",
     "Kính mắt",
     "Găng tay"
    ],
    "answer": 1,
    "why": "“Glasses” là kính mắt khi đi với “wear”. Trong ngữ cảnh khác, từ này cũng là những cái ly."
   }
  ]
 },
 "noi-ve-tinh-cach": {
  "goal": "Nói một người có tính cách ra sao.",
  "scene": "Quân hỏi Lucy về bạn cùng phòng mới của Lucy.",
  "dialogue": [
   {
    "who": "Quân",
    "en": "What's your new roommate like?",
    "vi": "Bạn cùng phòng mới của bạn là người thế nào?"
   },
   {
    "who": "Lucy",
    "en": "She's really nice. She's a little shy, though.",
    "vi": "Bạn ấy tốt lắm. Nhưng hơi nhút nhát."
   },
   {
    "who": "Quân",
    "en": "Is she friendly?",
    "vi": "Bạn ấy có thân thiện không?"
   },
   {
    "who": "Lucy",
    "en": "Yes, and she's very funny when you know her.",
    "vi": "Có, và quen rồi thì bạn ấy vui tính lắm."
   },
   {
    "who": "Quân",
    "en": "That sounds good. My roommate is quiet.",
    "vi": "Nghe hay đấy. Bạn cùng phòng mình thì ít nói."
   },
   {
    "who": "Lucy",
    "en": "Is he? Do you talk much?",
    "vi": "Vậy à? Hai bạn có hay nói chuyện không?"
   },
   {
    "who": "Quân",
    "en": "Not much. But he's very kind.",
    "vi": "Không nhiều. Nhưng bạn ấy rất tốt bụng."
   },
   {
    "who": "Lucy",
    "en": "How is he kind?",
    "vi": "Tốt bụng thế nào?"
   },
   {
    "who": "Quân",
    "en": "He helps me with my homework.",
    "vi": "Bạn ấy giúp mình làm bài tập."
   },
   {
    "who": "Lucy",
    "en": "He sounds smart, too.",
    "vi": "Nghe có vẻ bạn ấy cũng thông minh nữa."
   },
   {
    "who": "Quân",
    "en": "He is. But he's a little messy.",
    "vi": "Đúng vậy. Nhưng hơi bừa bộn."
   },
   {
    "who": "Lucy",
    "en": "Ha ha! My roommate is very tidy.",
    "vi": "Ha ha! Bạn cùng phòng mình thì rất ngăn nắp."
   },
   {
    "who": "Quân",
    "en": "Lucky you! And what are you like?",
    "vi": "Sướng thế! Còn bạn là người thế nào?"
   },
   {
    "who": "Lucy",
    "en": "I'm talkative. I love meeting people!",
    "vi": "Mình nói nhiều. Mình thích gặp gỡ mọi người lắm!"
   },
   {
    "who": "Quân",
    "en": "I can see that! I'm quiet, like my roommate.",
    "vi": "Nhìn là biết! Mình thì ít nói, giống bạn cùng phòng."
   },
   {
    "who": "Lucy",
    "en": "Quiet is good for studying!",
    "vi": "Ít nói thì học bài dễ mà!"
   }
  ],
  "tip": "“What's she like?” hỏi về tính cách. Đừng nhầm với “What does she like?”, câu này hỏi cô ấy thích gì.",
  "words": [
   {
    "en": "nice",
    "ipa": "/naɪs/",
    "vi": "tốt bụng, dễ mến",
    "ex": "Your friend is nice.",
    "exVi": "Bạn của bạn dễ mến thật."
   },
   {
    "en": "shy",
    "ipa": "/ʃaɪ/",
    "vi": "nhút nhát",
    "ex": "I'm a little shy.",
    "exVi": "Mình hơi nhút nhát."
   },
   {
    "en": "friendly",
    "ipa": "/ˈfrendli/",
    "vi": "thân thiện",
    "ex": "Our teacher is friendly.",
    "exVi": "Giáo viên của bọn mình thân thiện."
   },
   {
    "en": "funny",
    "ipa": "/ˈfʌni/",
    "vi": "vui tính, buồn cười",
    "ex": "Tom is very funny.",
    "exVi": "Tom rất vui tính."
   },
   {
    "en": "quiet",
    "ipa": "/ˈkwaɪət/",
    "vi": "ít nói, yên tĩnh",
    "ex": "She's quiet in class.",
    "exVi": "Trong lớp bạn ấy ít nói."
   },
   {
    "en": "roommate",
    "ipa": "/ˈruːmmeɪt/",
    "vi": "bạn cùng phòng",
    "ex": "My roommate is from Hue.",
    "exVi": "Bạn cùng phòng mình quê ở Huế."
   }
  ],
  "speak": [
   {
    "en": "What's she like?",
    "vi": "Bạn ấy là người thế nào?"
   },
   {
    "en": "She's really nice.",
    "vi": "Bạn ấy tốt lắm."
   },
   {
    "en": "I'm a little shy.",
    "vi": "Mình hơi nhút nhát."
   }
  ],
  "quiz": [
   {
    "q": "Bạn muốn hỏi về tính cách của một người.",
    "options": [
     "What does he like?",
     "What does he do?",
     "What's he like?"
    ],
    "answer": 2,
    "why": "“What's he like?” hỏi tính cách. “What does he like?” hỏi sở thích."
   },
   {
    "q": "Người hay làm mọi người cười là người thế nào?",
    "options": [
     "quiet",
     "funny",
     "shy"
    ],
    "answer": 1,
    "why": "“Funny” là vui tính, buồn cười."
   },
   {
    "q": "Câu nào đúng?",
    "options": [
     "She is very friendly.",
     "She has very friendly.",
     "She very friendly."
    ],
    "answer": 0,
    "why": "Tính từ chỉ tính cách đi với động từ “be”: is, am, are."
   },
   {
    "q": "“He's quiet” nghĩa là gì?",
    "options": [
     "Anh ấy đang bỏ đi",
     "Anh ấy khá cao",
     "Anh ấy ít nói"
    ],
    "answer": 2,
    "why": "Đừng nhầm “quiet” (ít nói) với “quite” (khá) và “quit” (bỏ)."
   }
  ]
 },
 "ke-ve-ban-than": {
  "goal": "Kể về bạn thân: quen từ đâu, hay làm gì cùng nhau.",
  "scene": "Alex hỏi Thảo về người bạn trong ảnh nền điện thoại.",
  "dialogue": [
   {
    "who": "Alex",
    "en": "Who's that in the photo?",
    "vi": "Ai trong ảnh vậy?"
   },
   {
    "who": "Thảo",
    "en": "That's Hoa, my best friend.",
    "vi": "Hoa đó, bạn thân nhất của mình."
   },
   {
    "who": "Alex",
    "en": "How do you know her?",
    "vi": "Sao hai bạn quen nhau?"
   },
   {
    "who": "Thảo",
    "en": "We went to the same high school.",
    "vi": "Bọn mình học cùng trường cấp ba."
   },
   {
    "who": "Alex",
    "en": "Were you in the same class?",
    "vi": "Hai bạn học cùng lớp à?"
   },
   {
    "who": "Thảo",
    "en": "Yes, we sat next to each other for three years.",
    "vi": "Ừ, bọn mình ngồi cạnh nhau suốt ba năm."
   },
   {
    "who": "Alex",
    "en": "What is she like?",
    "vi": "Bạn ấy là người thế nào?"
   },
   {
    "who": "Thảo",
    "en": "She's funny, and she listens well.",
    "vi": "Bạn ấy vui tính và rất biết lắng nghe."
   },
   {
    "who": "Alex",
    "en": "What do you do together?",
    "vi": "Hai bạn hay làm gì cùng nhau?"
   },
   {
    "who": "Thảo",
    "en": "We like cooking and watching movies.",
    "vi": "Bọn mình thích nấu ăn và xem phim."
   },
   {
    "who": "Alex",
    "en": "Is she a student, too?",
    "vi": "Bạn ấy cũng là sinh viên à?"
   },
   {
    "who": "Thảo",
    "en": "Yes, but she studies in another city.",
    "vi": "Ừ, nhưng bạn ấy học ở thành phố khác."
   },
   {
    "who": "Alex",
    "en": "Oh, I see. Do you miss her?",
    "vi": "À, ra vậy. Bạn có nhớ bạn ấy không?"
   },
   {
    "who": "Thảo",
    "en": "Yes, a lot!",
    "vi": "Có, nhớ lắm!"
   },
   {
    "who": "Alex",
    "en": "Do you see her often?",
    "vi": "Hai bạn có hay gặp nhau không?"
   },
   {
    "who": "Thảo",
    "en": "Not really, but we talk every weekend.",
    "vi": "Không hẳn, nhưng cuối tuần nào cũng nói chuyện."
   }
  ],
  "tip": "“Not really” là cách nói “không” nhẹ nhàng. Nghe mềm hơn chỉ nói “No”.",
  "words": [
   {
    "en": "best friend",
    "ipa": "/best frend/",
    "vi": "bạn thân nhất",
    "ex": "Hoa is my best friend.",
    "exVi": "Hoa là bạn thân nhất của mình."
   },
   {
    "en": "know",
    "ipa": "/noʊ/",
    "vi": "biết, quen",
    "ex": "How do you know him?",
    "exVi": "Sao bạn quen anh ấy?"
   },
   {
    "en": "same",
    "ipa": "/seɪm/",
    "vi": "giống, cùng",
    "ex": "We are in the same class.",
    "exVi": "Bọn mình học cùng lớp."
   },
   {
    "en": "high school",
    "ipa": "/ˈhaɪ skuːl/",
    "vi": "trường cấp ba",
    "ex": "We met in high school.",
    "exVi": "Bọn mình gặp nhau hồi cấp ba."
   },
   {
    "en": "often",
    "ipa": "/ˈɔːfən/",
    "vi": "thường xuyên",
    "ex": "I often call my mom.",
    "exVi": "Mình thường gọi cho mẹ."
   },
   {
    "en": "weekend",
    "ipa": "/ˈwiːkend/",
    "vi": "cuối tuần",
    "ex": "I sleep late on the weekend.",
    "exVi": "Cuối tuần mình ngủ dậy muộn."
   }
  ],
  "speak": [
   {
    "en": "How do you know her?",
    "vi": "Sao bạn quen bạn ấy?"
   },
   {
    "en": "She's my best friend.",
    "vi": "Bạn ấy là bạn thân nhất của mình."
   },
   {
    "en": "We talk every weekend.",
    "vi": "Cuối tuần nào bọn mình cũng nói chuyện."
   }
  ],
  "quiz": [
   {
    "q": "“How do you know her?” hỏi điều gì?",
    "options": [
     "Bạn có biết tên cô ấy không",
     "Hai người quen nhau thế nào",
     "Cô ấy dạo này ra sao"
    ],
    "answer": 1,
    "why": "Với người, “know” nghĩa là quen."
   },
   {
    "q": "Điền vào chỗ trống: “We went to the ___ school.”",
    "options": [
     "same",
     "some",
     "see"
    ],
    "answer": 0,
    "why": "“The same” là cùng một, còn “some” là một vài."
   },
   {
    "q": "Bạn muốn nói “không hẳn” cho nhẹ nhàng.",
    "options": [
     "Not good.",
     "Never.",
     "Not really."
    ],
    "answer": 2,
    "why": "“Not really” làm nhẹ câu trả lời phủ định."
   },
   {
    "q": "Quá khứ của “go” là gì?",
    "options": [
     "goed",
     "went",
     "gone to"
    ],
    "answer": 1,
    "why": "“Go” là động từ bất quy tắc: go, went."
   }
  ]
 },
 "trong-lop-hoc": {
  "goal": "Nhờ người khác nhắc lại, nói chậm hoặc giải thích khi chưa hiểu.",
  "scene": "Giờ tiếng Anh, An chưa nghe kịp lời cô Brown.",
  "dialogue": [
   {
    "who": "Ms. Brown",
    "en": "Please open your books to page twenty.",
    "vi": "Các em mở sách trang hai mươi."
   },
   {
    "who": "An",
    "en": "Sorry, can you repeat that, please?",
    "vi": "Xin lỗi, cô nhắc lại được không ạ?"
   },
   {
    "who": "Ms. Brown",
    "en": "Of course. Page twenty.",
    "vi": "Được chứ. Trang hai mươi."
   },
   {
    "who": "An",
    "en": "Thank you. What does this word mean?",
    "vi": "Em cảm ơn. Từ này nghĩa là gì ạ?"
   },
   {
    "who": "Ms. Brown",
    "en": "“Quick” means “fast”. Do you understand?",
    "vi": "“Quick” nghĩa là “nhanh”. Em hiểu chưa?"
   },
   {
    "who": "An",
    "en": "Yes, I understand now. Thank you.",
    "vi": "Dạ, giờ em hiểu rồi. Em cảm ơn cô."
   },
   {
    "who": "Ms. Brown",
    "en": "Good. Now, please read the first sentence, An.",
    "vi": "Tốt. Giờ An đọc câu đầu tiên nhé."
   },
   {
    "who": "An",
    "en": "The quick boy runs to school.",
    "vi": "Cậu bé nhanh nhẹn chạy tới trường."
   },
   {
    "who": "Ms. Brown",
    "en": "Very good! Can you write it on the board?",
    "vi": "Giỏi lắm! Em viết lên bảng được không?"
   },
   {
    "who": "An",
    "en": "Yes. How do you spell “quick”?",
    "vi": "Dạ được. “Quick” đánh vần thế nào ạ?"
   },
   {
    "who": "Ms. Brown",
    "en": "Q, U, I, C, K.",
    "vi": "Q, U, I, C, K."
   },
   {
    "who": "An",
    "en": "Thank you. Is this right?",
    "vi": "Em cảm ơn cô. Thế này đúng chưa ạ?"
   },
   {
    "who": "Ms. Brown",
    "en": "Yes, it's perfect. Any questions, class?",
    "vi": "Đúng, hoàn hảo rồi. Cả lớp có câu hỏi gì không?"
   },
   {
    "who": "An",
    "en": "Yes. How do you say this word?",
    "vi": "Dạ có. Từ này đọc thế nào ạ?"
   },
   {
    "who": "Ms. Brown",
    "en": "Listen and repeat: “school”.",
    "vi": "Nghe và đọc lại nhé: “school”."
   },
   {
    "who": "An",
    "en": "School. Thank you, Ms. Brown.",
    "vi": "School. Em cảm ơn cô Brown."
   }
  ],
  "tip": "Khi chưa hiểu, đừng chỉ gật đầu. “Can you repeat that, please?” là câu lịch sự và dùng được ở mọi nơi.",
  "words": [
   {
    "en": "repeat",
    "ipa": "/rɪˈpiːt/",
    "vi": "nhắc lại",
    "ex": "Can you repeat that?",
    "exVi": "Bạn nhắc lại được không?"
   },
   {
    "en": "mean",
    "ipa": "/miːn/",
    "vi": "có nghĩa là",
    "ex": "What does this mean?",
    "exVi": "Cái này nghĩa là gì?"
   },
   {
    "en": "understand",
    "ipa": "/ˌʌndɚˈstænd/",
    "vi": "hiểu",
    "ex": "I don't understand.",
    "exVi": "Mình không hiểu."
   },
   {
    "en": "word",
    "ipa": "/wɝːd/",
    "vi": "từ",
    "ex": "This word is new.",
    "exVi": "Từ này mới."
   },
   {
    "en": "page",
    "ipa": "/peɪdʒ/",
    "vi": "trang",
    "ex": "Open your book to page ten.",
    "exVi": "Mở sách trang mười."
   },
   {
    "en": "slowly",
    "ipa": "/ˈsloʊli/",
    "vi": "chậm",
    "ex": "Please speak slowly.",
    "exVi": "Xin nói chậm thôi."
   }
  ],
  "speak": [
   {
    "en": "Can you repeat that, please?",
    "vi": "Bạn nhắc lại được không?"
   },
   {
    "en": "What does this word mean?",
    "vi": "Từ này nghĩa là gì?"
   },
   {
    "en": "Sorry, I don't understand.",
    "vi": "Xin lỗi, mình không hiểu."
   }
  ],
  "quiz": [
   {
    "q": "Bạn chưa nghe kịp. Câu nào lịch sự nhất?",
    "options": [
     "What?",
     "Can you repeat that, please?",
     "Say again now."
    ],
    "answer": 1,
    "why": "“Can you…, please?” là cách nhờ lịch sự."
   },
   {
    "q": "Câu nào đúng để hỏi nghĩa của một từ?",
    "options": [
     "What means this word?",
     "What is this word mean?",
     "What does this word mean?"
    ],
    "answer": 2,
    "why": "“Mean” là động từ thường nên câu hỏi cần “does”."
   },
   {
    "q": "Bạn muốn người khác nói chậm lại.",
    "options": [
     "Please speak slowly.",
     "Please speak slow down it.",
     "Please speak late."
    ],
    "answer": 0,
    "why": "“Slowly” là trạng từ, đi sau động từ “speak”."
   },
   {
    "q": "“I understand now” nghĩa là gì?",
    "options": [
     "Bây giờ mình phải đi",
     "Giờ mình hiểu rồi",
     "Mình chưa hiểu"
    ],
    "answer": 1,
    "why": "“Understand” là hiểu, “now” là bây giờ."
   }
  ]
 },
 "nganh-hoc": {
  "goal": "Hỏi và nói về ngành học, năm học.",
  "scene": "Ở câu lạc bộ tiếng Anh, Khoa làm quen với Nina.",
  "dialogue": [
   {
    "who": "Nina",
    "en": "What's your major?",
    "vi": "Bạn học ngành gì?"
   },
   {
    "who": "Khoa",
    "en": "I'm studying economics. How about you?",
    "vi": "Mình học kinh tế. Còn bạn?"
   },
   {
    "who": "Nina",
    "en": "I'm studying design. I'm in my second year.",
    "vi": "Mình học thiết kế. Mình năm hai."
   },
   {
    "who": "Khoa",
    "en": "Do you like it?",
    "vi": "Bạn có thích không?"
   },
   {
    "who": "Nina",
    "en": "Yes, I love it! But we have a lot of homework.",
    "vi": "Có, mình mê lắm! Nhưng nhiều bài tập lắm."
   },
   {
    "who": "Khoa",
    "en": "Me too. Economics is hard but interesting.",
    "vi": "Mình cũng vậy. Kinh tế khó nhưng thú vị."
   },
   {
    "who": "Nina",
    "en": "What do you want to do after university?",
    "vi": "Học xong đại học bạn muốn làm gì?"
   },
   {
    "who": "Khoa",
    "en": "I want to work in a bank. And you?",
    "vi": "Mình muốn làm ở ngân hàng. Còn bạn?"
   },
   {
    "who": "Nina",
    "en": "I want to design books for children.",
    "vi": "Mình muốn thiết kế sách cho trẻ em."
   },
   {
    "who": "Khoa",
    "en": "That's a lovely idea! What year are you in again?",
    "vi": "Ý tưởng dễ thương quá! Bạn học năm mấy nhỉ?"
   },
   {
    "who": "Nina",
    "en": "My second year. And you?",
    "vi": "Năm hai. Còn bạn?"
   },
   {
    "who": "Khoa",
    "en": "I'm in my first year.",
    "vi": "Mình năm nhất."
   },
   {
    "who": "Nina",
    "en": "What's your favorite class?",
    "vi": "Bạn thích môn nào nhất?"
   },
   {
    "who": "Khoa",
    "en": "I like English best. It's fun.",
    "vi": "Mình thích tiếng Anh nhất. Vui lắm."
   },
   {
    "who": "Nina",
    "en": "Is that why you're here?",
    "vi": "Vì vậy nên bạn tới đây à?"
   },
   {
    "who": "Khoa",
    "en": "Yes! I want to speak better English.",
    "vi": "Đúng rồi! Mình muốn nói tiếng Anh tốt hơn."
   }
  ],
  "tip": "Nói năm học bằng “I'm in my first / second / third / fourth year”, nghĩa là năm nhất, hai, ba, tư.",
  "words": [
   {
    "en": "major",
    "ipa": "/ˈmeɪdʒɚ/",
    "vi": "ngành học chính",
    "ex": "My major is English.",
    "exVi": "Ngành của mình là tiếng Anh."
   },
   {
    "en": "economics",
    "ipa": "/ˌiːkəˈnɑːmɪks/",
    "vi": "kinh tế học",
    "ex": "She studies economics.",
    "exVi": "Bạn ấy học kinh tế."
   },
   {
    "en": "design",
    "ipa": "/dɪˈzaɪn/",
    "vi": "thiết kế",
    "ex": "I love design.",
    "exVi": "Mình mê thiết kế."
   },
   {
    "en": "homework",
    "ipa": "/ˈhoʊmwɝːk/",
    "vi": "bài tập về nhà",
    "ex": "I have homework tonight.",
    "exVi": "Tối nay mình có bài tập."
   },
   {
    "en": "hard",
    "ipa": "/hɑːrd/",
    "vi": "khó",
    "ex": "This exercise is hard.",
    "exVi": "Bài này khó."
   },
   {
    "en": "interesting",
    "ipa": "/ˈɪntrəstɪŋ/",
    "vi": "thú vị",
    "ex": "The book is interesting.",
    "exVi": "Cuốn sách thú vị."
   }
  ],
  "speak": [
   {
    "en": "What's your major?",
    "vi": "Bạn học ngành gì?"
   },
   {
    "en": "I'm in my second year.",
    "vi": "Mình là sinh viên năm hai."
   },
   {
    "en": "It's hard but interesting.",
    "vi": "Nó khó nhưng thú vị."
   }
  ],
  "quiz": [
   {
    "q": "Bạn muốn hỏi ngành học của một người.",
    "options": [
     "What's your job?",
     "What's your lesson?",
     "What's your major?"
    ],
    "answer": 2,
    "why": "“Major” là ngành học chính ở đại học."
   },
   {
    "q": "Nói “Mình là sinh viên năm nhất.”",
    "options": [
     "I'm in my first year.",
     "I'm one year.",
     "I have first year."
    ],
    "answer": 0,
    "why": "Dùng “in my” với số thứ tự: first, second, third, fourth."
   },
   {
    "q": "Câu nào đúng?",
    "options": [
     "I have a lot of homeworks.",
     "I have a lot of homework.",
     "I have many homework."
    ],
    "answer": 1,
    "why": "“Homework” không đếm được, nên không thêm s và không dùng “many”."
   },
   {
    "q": "Nina nói “I love design.” Bạn cũng vậy, bạn đáp gì?",
    "options": [
     "Me not.",
     "I'm too.",
     "Me too."
    ],
    "answer": 2,
    "why": "“Me too” nghĩa là mình cũng vậy."
   }
  ]
 },
 "lam-viec-nhom": {
  "goal": "Chia việc và đề nghị giúp đỡ khi làm bài nhóm.",
  "scene": "Nhóm của Vy, Leo và Sam chuẩn bị một bài thuyết trình.",
  "dialogue": [
   {
    "who": "Vy",
    "en": "Let's share the work. Who wants to make the slides?",
    "vi": "Mình chia việc đi. Ai muốn làm slide?"
   },
   {
    "who": "Leo",
    "en": "I can do that.",
    "vi": "Mình làm được."
   },
   {
    "who": "Vy",
    "en": "Great. Sam, can you find some photos?",
    "vi": "Tuyệt. Sam, bạn tìm vài tấm ảnh được không?"
   },
   {
    "who": "Sam",
    "en": "Sure. When do we need them?",
    "vi": "Được. Khi nào cần?"
   },
   {
    "who": "Vy",
    "en": "By Friday, please. I'll write the text.",
    "vi": "Trước hết thứ Sáu nhé. Mình sẽ viết nội dung."
   },
   {
    "who": "Sam",
    "en": "What's our topic again?",
    "vi": "Chủ đề của mình là gì nhỉ?"
   },
   {
    "who": "Vy",
    "en": "It's about healthy food.",
    "vi": "Về đồ ăn tốt cho sức khỏe."
   },
   {
    "who": "Leo",
    "en": "How many slides do we need?",
    "vi": "Mình cần bao nhiêu slide?"
   },
   {
    "who": "Vy",
    "en": "About ten. Is that too many?",
    "vi": "Khoảng mười. Có nhiều quá không?"
   },
   {
    "who": "Leo",
    "en": "No, ten is fine. Who is going to speak?",
    "vi": "Không, mười là vừa. Ai sẽ thuyết trình?"
   },
   {
    "who": "Sam",
    "en": "I'm a little shy. Can I speak last?",
    "vi": "Mình hơi nhát. Mình nói cuối được không?"
   },
   {
    "who": "Vy",
    "en": "Of course. I'll go first, then Leo, then you.",
    "vi": "Được chứ. Mình nói đầu, rồi tới Leo, rồi tới bạn."
   },
   {
    "who": "Leo",
    "en": "Let's practice together on Sunday.",
    "vi": "Chủ nhật mình tập cùng nhau đi."
   },
   {
    "who": "Sam",
    "en": "Good idea. I feel better now.",
    "vi": "Ý hay đó. Giờ mình thấy yên tâm hơn rồi."
   },
   {
    "who": "Vy",
    "en": "Don't worry, Sam. We're a team!",
    "vi": "Đừng lo, Sam. Mình là một đội mà!"
   },
   {
    "who": "Leo",
    "en": "Sounds good. Let me know if you need help.",
    "vi": "Được đấy. Cần giúp thì bảo mình nhé."
   }
  ],
  "tip": "“By Friday” nghĩa là chậm nhất là thứ Sáu. “On Friday” nghĩa là đúng vào thứ Sáu.",
  "words": [
   {
    "en": "share",
    "ipa": "/ʃer/",
    "vi": "chia sẻ, chia nhau",
    "ex": "Let's share the work.",
    "exVi": "Mình chia việc đi."
   },
   {
    "en": "find",
    "ipa": "/faɪnd/",
    "vi": "tìm thấy, tìm",
    "ex": "I can't find my pen.",
    "exVi": "Mình không tìm thấy bút."
   },
   {
    "en": "need",
    "ipa": "/niːd/",
    "vi": "cần",
    "ex": "I need your help.",
    "exVi": "Mình cần bạn giúp."
   },
   {
    "en": "help",
    "ipa": "/help/",
    "vi": "sự giúp đỡ, giúp",
    "ex": "Thanks for your help.",
    "exVi": "Cảm ơn bạn đã giúp."
   },
   {
    "en": "slide",
    "ipa": "/slaɪd/",
    "vi": "trang trình chiếu",
    "ex": "The slides look great.",
    "exVi": "Các slide trông rất đẹp."
   },
   {
    "en": "by",
    "ipa": "/baɪ/",
    "vi": "chậm nhất là",
    "ex": "Finish it by Monday.",
    "exVi": "Làm xong chậm nhất thứ Hai nhé."
   }
  ],
  "speak": [
   {
    "en": "I can do that.",
    "vi": "Mình làm được việc đó."
   },
   {
    "en": "When do we need them?",
    "vi": "Khi nào mình cần chúng?"
   },
   {
    "en": "Let me know if you need help.",
    "vi": "Cần giúp thì bảo mình nhé."
   }
  ],
  "quiz": [
   {
    "q": "Bạn muốn nhận một việc.",
    "options": [
     "I can do that.",
     "I do can that.",
     "That can me."
    ],
    "answer": 0,
    "why": "“I can do that” là cách nhận việc ngắn gọn."
   },
   {
    "q": "“Please finish by Friday” nghĩa là gì?",
    "options": [
     "Bắt đầu từ thứ Sáu",
     "Xong chậm nhất là thứ Sáu",
     "Làm xong sau thứ Sáu"
    ],
    "answer": 1,
    "why": "“By” đặt ra hạn cuối."
   },
   {
    "q": "Điền vào chỗ trống: “___ share the work.”",
    "options": [
     "Let",
     "We's",
     "Let's"
    ],
    "answer": 2,
    "why": "“Let's” cộng động từ nguyên mẫu để rủ cùng làm."
   },
   {
    "q": "“Let me know if you need help” dùng khi nào?",
    "options": [
     "Khi sẵn sàng giúp người khác",
     "Khi muốn được giúp",
     "Khi từ chối giúp"
    ],
    "answer": 0,
    "why": "Câu này nghĩa là: nếu cần giúp thì báo mình."
   }
  ]
 },
 "gap-giang-vien": {
  "goal": "Nói chuyện lịch sự với giảng viên và xin gặp để hỏi bài.",
  "scene": "Hết giờ học, Nhi tới gặp thầy Wilson.",
  "dialogue": [
   {
    "who": "Nhi",
    "en": "Excuse me, Professor Wilson. Do you have a minute?",
    "vi": "Em chào thầy Wilson. Thầy có rảnh một chút không ạ?"
   },
   {
    "who": "Prof. Wilson",
    "en": "Sure, Nhi. How can I help you?",
    "vi": "Có chứ, Nhi. Thầy giúp gì được em?"
   },
   {
    "who": "Nhi",
    "en": "I have a question about the homework.",
    "vi": "Em có một câu hỏi về bài tập ạ."
   },
   {
    "who": "Prof. Wilson",
    "en": "I have a class now. Can you come to my office tomorrow?",
    "vi": "Giờ thầy có lớp rồi. Mai em tới văn phòng thầy được không?"
   },
   {
    "who": "Nhi",
    "en": "Yes. What time is good for you?",
    "vi": "Dạ được. Mấy giờ thì tiện cho thầy ạ?"
   },
   {
    "who": "Prof. Wilson",
    "en": "I'm free in the morning, from nine to eleven.",
    "vi": "Buổi sáng thầy rảnh, từ chín giờ tới mười một giờ."
   },
   {
    "who": "Nhi",
    "en": "I have a class at nine. It finishes at nine fifty.",
    "vi": "Em có lớp lúc chín giờ. Chín giờ năm mươi thì xong ạ."
   },
   {
    "who": "Prof. Wilson",
    "en": "Then come after your class.",
    "vi": "Vậy em học xong thì tới nhé."
   },
   {
    "who": "Nhi",
    "en": "Thank you. Where is your office?",
    "vi": "Em cảm ơn thầy. Văn phòng thầy ở đâu ạ?"
   },
   {
    "who": "Prof. Wilson",
    "en": "It's room twelve, on the second floor.",
    "vi": "Phòng mười hai, tầng hai."
   },
   {
    "who": "Nhi",
    "en": "Should I bring anything?",
    "vi": "Em có cần mang gì không ạ?"
   },
   {
    "who": "Prof. Wilson",
    "en": "Yes, please bring your homework and your book.",
    "vi": "Có, em mang bài tập và sách nhé."
   },
   {
    "who": "Nhi",
    "en": "OK. Can my friend come, too?",
    "vi": "Dạ vâng. Bạn em tới cùng được không ạ?"
   },
   {
    "who": "Prof. Wilson",
    "en": "Sure. Does your friend have a question, too?",
    "vi": "Được chứ. Bạn em cũng có câu hỏi à?"
   },
   {
    "who": "Nhi",
    "en": "Yes, we have the same question. So, is ten o'clock OK?",
    "vi": "Dạ, bọn em có cùng một câu hỏi. Vậy mười giờ được không ạ?"
   },
   {
    "who": "Prof. Wilson",
    "en": "Ten o'clock. See you tomorrow.",
    "vi": "Mười giờ nhé. Hẹn mai gặp em."
   }
  ],
  "tip": "Gọi giảng viên bằng chức danh và họ, ví dụ “Professor Wilson”. Không gọi “Teacher Wilson” như cách nói tiếng Việt.",
  "words": [
   {
    "en": "professor",
    "ipa": "/prəˈfesɚ/",
    "vi": "giảng viên, giáo sư",
    "ex": "Good morning, Professor Lee.",
    "exVi": "Em chào thầy Lee."
   },
   {
    "en": "question",
    "ipa": "/ˈkwestʃən/",
    "vi": "câu hỏi",
    "ex": "I have a question.",
    "exVi": "Mình có một câu hỏi."
   },
   {
    "en": "office",
    "ipa": "/ˈɔːfɪs/",
    "vi": "văn phòng",
    "ex": "His office is on the second floor.",
    "exVi": "Văn phòng thầy ở tầng hai."
   },
   {
    "en": "tomorrow",
    "ipa": "/təˈmɑːroʊ/",
    "vi": "ngày mai",
    "ex": "See you tomorrow.",
    "exVi": "Mai gặp nhé."
   },
   {
    "en": "about",
    "ipa": "/əˈbaʊt/",
    "vi": "về",
    "ex": "It's a book about music.",
    "exVi": "Đó là sách về âm nhạc."
   },
   {
    "en": "excuse me",
    "ipa": "/ɪkˈskjuːz mi/",
    "vi": "xin lỗi (để bắt chuyện)",
    "ex": "Excuse me, are you Mr. Wilson?",
    "exVi": "Xin lỗi, thầy là thầy Wilson phải không ạ?"
   }
  ],
  "speak": [
   {
    "en": "Do you have a minute?",
    "vi": "Bạn có rảnh một chút không?"
   },
   {
    "en": "I have a question about the homework.",
    "vi": "Em có một câu hỏi về bài tập."
   },
   {
    "en": "What time is good for you?",
    "vi": "Mấy giờ thì tiện cho bạn?"
   }
  ],
  "quiz": [
   {
    "q": "Bạn muốn bắt chuyện lịch sự với giảng viên.",
    "options": [
     "Hey you!",
     "Excuse me, Professor Wilson.",
     "Teacher, listen!"
    ],
    "answer": 1,
    "why": "“Excuse me” cộng chức danh và họ là cách mở lời lịch sự."
   },
   {
    "q": "“Do you have a minute?” nghĩa là gì?",
    "options": [
     "Bạn có đồng hồ không?",
     "Còn một phút nữa à?",
     "Bạn có rảnh một chút không?"
    ],
    "answer": 2,
    "why": "Người hỏi muốn xin một ít thời gian, không hỏi giờ."
   },
   {
    "q": "Điền vào chỗ trống: “I have a question ___ the test.”",
    "options": [
     "about",
     "for to",
     "at"
    ],
    "answer": 0,
    "why": "“A question about…” là câu hỏi về điều gì đó."
   },
   {
    "q": "Bạn muốn hỏi giờ nào tiện cho thầy cô.",
    "options": [
     "What time are you good?",
     "What time is good for you?",
     "Are you time?"
    ],
    "answer": 1,
    "why": "“Good for you” ở đây nghĩa là tiện cho bạn."
   }
  ]
 },
 "goi-ca-phe": {
  "goal": "Gọi đồ uống, chọn cỡ và nói uống tại quán hay mang đi.",
  "scene": "Ngọc vào một quán cà phê trên đường tới trường.",
  "dialogue": [
   {
    "who": "Barista",
    "en": "Hi there! What can I get you?",
    "vi": "Chào bạn! Bạn dùng gì ạ?"
   },
   {
    "who": "Ngọc",
    "en": "Can I get an iced coffee, please?",
    "vi": "Cho mình một cà phê đá nhé."
   },
   {
    "who": "Barista",
    "en": "Sure. What size would you like?",
    "vi": "Vâng. Bạn muốn cỡ nào?"
   },
   {
    "who": "Ngọc",
    "en": "Medium, please. With less sugar.",
    "vi": "Cỡ vừa ạ. Ít đường nhé."
   },
   {
    "who": "Barista",
    "en": "OK, less sugar. Would you like milk?",
    "vi": "Vâng, ít đường. Bạn có dùng sữa không?"
   },
   {
    "who": "Ngọc",
    "en": "Yes, please. Do you have oat milk?",
    "vi": "Có ạ. Quán có sữa yến mạch không?"
   },
   {
    "who": "Barista",
    "en": "Yes, we do. It's fifty cents extra.",
    "vi": "Có ạ. Thêm năm mươi xu nhé."
   },
   {
    "who": "Ngọc",
    "en": "That's fine.",
    "vi": "Vậy cũng được."
   },
   {
    "who": "Barista",
    "en": "Anything to eat? The muffins are fresh.",
    "vi": "Bạn dùng thêm đồ ăn không? Bánh muffin mới ra lò ạ."
   },
   {
    "who": "Ngọc",
    "en": "They look good! I'll have one blueberry muffin.",
    "vi": "Trông ngon quá! Cho mình một bánh muffin việt quất."
   },
   {
    "who": "Barista",
    "en": "Would you like it warm?",
    "vi": "Bạn có muốn hâm nóng không?"
   },
   {
    "who": "Ngọc",
    "en": "Yes, please.",
    "vi": "Có ạ."
   },
   {
    "who": "Barista",
    "en": "Can I have your name for the order?",
    "vi": "Cho mình xin tên để gọi món nhé?"
   },
   {
    "who": "Ngọc",
    "en": "It's Ngọc. N, G, O, C.",
    "vi": "Mình là Ngọc. N, G, O, C."
   },
   {
    "who": "Barista",
    "en": "For here or to go?",
    "vi": "Uống tại quán hay mang đi ạ?"
   },
   {
    "who": "Ngọc",
    "en": "To go, please. Thank you!",
    "vi": "Mang đi ạ. Cảm ơn bạn!"
   }
  ],
  "tip": "“Can I get…?” là cách gọi món tự nhiên. Tránh “Give me…”, vì câu này nghe như ra lệnh.",
  "words": [
   {
    "en": "iced",
    "ipa": "/aɪst/",
    "vi": "có đá",
    "ex": "I'd like an iced tea.",
    "exVi": "Cho mình một trà đá."
   },
   {
    "en": "size",
    "ipa": "/saɪz/",
    "vi": "cỡ",
    "ex": "What size would you like?",
    "exVi": "Bạn muốn cỡ nào?"
   },
   {
    "en": "medium",
    "ipa": "/ˈmiːdiəm/",
    "vi": "vừa",
    "ex": "A medium coffee, please.",
    "exVi": "Cho mình một cà phê cỡ vừa."
   },
   {
    "en": "sugar",
    "ipa": "/ˈʃʊɡɚ/",
    "vi": "đường",
    "ex": "No sugar, please.",
    "exVi": "Không đường nhé."
   },
   {
    "en": "less",
    "ipa": "/les/",
    "vi": "ít hơn",
    "ex": "Less ice, please.",
    "exVi": "Ít đá nhé."
   },
   {
    "en": "to go",
    "ipa": "/tə ˈɡoʊ/",
    "vi": "mang đi",
    "ex": "Two coffees to go, please.",
    "exVi": "Cho mình hai cà phê mang đi."
   }
  ],
  "speak": [
   {
    "en": "Can I get an iced coffee, please?",
    "vi": "Cho mình một cà phê đá nhé."
   },
   {
    "en": "Medium, please. With less sugar.",
    "vi": "Cỡ vừa ạ. Ít đường nhé."
   },
   {
    "en": "To go, please.",
    "vi": "Mang đi ạ."
   }
  ],
  "quiz": [
   {
    "q": "Câu nào gọi đồ uống tự nhiên và lịch sự?",
    "options": [
     "Give me coffee.",
     "I am a coffee.",
     "Can I get a coffee, please?"
    ],
    "answer": 2,
    "why": "“Can I get…, please?” là mẫu câu gọi món thông dụng."
   },
   {
    "q": "Nhân viên hỏi “For here or to go?”. Họ muốn biết gì?",
    "options": [
     "Bạn uống ở đây hay mang đi",
     "Bạn đi đâu bây giờ",
     "Bạn tới đây bằng gì"
    ],
    "answer": 0,
    "why": "“To go” nghĩa là mang đi, “for here” là dùng tại quán."
   },
   {
    "q": "Bạn muốn ít đường.",
    "options": [
     "Little sugar me.",
     "With less sugar, please.",
     "Sugar is small, please."
    ],
    "answer": 1,
    "why": "“Less” đứng trước danh từ để nói ít hơn bình thường."
   },
   {
    "q": "“What size would you like?” Câu nào đáp phù hợp?",
    "options": [
     "Yes, please.",
     "I like it.",
     "Large, please."
    ],
    "answer": 2,
    "why": "Câu hỏi về cỡ nên trả lời bằng small, medium hoặc large."
   }
  ]
 },
 "goi-mon-o-quan": {
  "goal": "Xin bàn, hỏi món ngon và gọi món.",
  "scene": "Bình và Amy ăn tối ở một nhà hàng nhỏ.",
  "dialogue": [
   {
    "who": "Server",
    "en": "Good evening. A table for two?",
    "vi": "Chào buổi tối. Bàn cho hai người ạ?"
   },
   {
    "who": "Bình",
    "en": "Yes, please.",
    "vi": "Vâng."
   },
   {
    "who": "Server",
    "en": "Are you ready to order?",
    "vi": "Anh chị gọi món được chưa ạ?"
   },
   {
    "who": "Amy",
    "en": "What do you recommend?",
    "vi": "Quán có món nào ngon vậy ạ?"
   },
   {
    "who": "Server",
    "en": "The grilled chicken is very popular.",
    "vi": "Món gà nướng được nhiều người gọi lắm ạ."
   },
   {
    "who": "Bình",
    "en": "Does it come with rice?",
    "vi": "Món đó có kèm cơm không?"
   },
   {
    "who": "Server",
    "en": "Yes, it comes with rice and vegetables.",
    "vi": "Có ạ, kèm cơm và rau."
   },
   {
    "who": "Amy",
    "en": "Is it a big dish?",
    "vi": "Phần ăn có lớn không ạ?"
   },
   {
    "who": "Server",
    "en": "It's good for one person.",
    "vi": "Vừa cho một người ạ."
   },
   {
    "who": "Amy",
    "en": "And what's the soup today?",
    "vi": "Hôm nay có súp gì vậy ạ?"
   },
   {
    "who": "Server",
    "en": "It's tomato soup.",
    "vi": "Súp cà chua ạ."
   },
   {
    "who": "Amy",
    "en": "That sounds nice. Let's share one, Bình.",
    "vi": "Nghe ngon đấy. Mình gọi một phần ăn chung nhé, Bình."
   },
   {
    "who": "Server",
    "en": "Sure, one tomato soup. And for the main course?",
    "vi": "Vâng, một súp cà chua. Còn món chính thì sao ạ?"
   },
   {
    "who": "Bình",
    "en": "I'll have the grilled chicken and a glass of water, please.",
    "vi": "Cho tôi món gà nướng và một ly nước."
   },
   {
    "who": "Amy",
    "en": "The same for me, please.",
    "vi": "Cho tôi giống vậy nhé."
   },
   {
    "who": "Server",
    "en": "Great. Your food will be ready in fifteen minutes.",
    "vi": "Vâng ạ. Mười lăm phút nữa sẽ có món."
   }
  ],
  "tip": "“I'll have…” là câu gọi món rất phổ biến. Muốn gọi giống người đi cùng, nói “The same for me, please”.",
  "words": [
   {
    "en": "order",
    "ipa": "/ˈɔːrdɚ/",
    "vi": "gọi món",
    "ex": "Are you ready to order?",
    "exVi": "Bạn gọi món được chưa?"
   },
   {
    "en": "ready",
    "ipa": "/ˈredi/",
    "vi": "sẵn sàng",
    "ex": "I'm ready.",
    "exVi": "Mình sẵn sàng rồi."
   },
   {
    "en": "recommend",
    "ipa": "/ˌrekəˈmend/",
    "vi": "gợi ý, giới thiệu",
    "ex": "What do you recommend?",
    "exVi": "Bạn gợi ý món nào?"
   },
   {
    "en": "popular",
    "ipa": "/ˈpɑːpjələr/",
    "vi": "được ưa chuộng",
    "ex": "This dish is popular.",
    "exVi": "Món này được nhiều người thích."
   },
   {
    "en": "grilled",
    "ipa": "/ɡrɪld/",
    "vi": "nướng",
    "ex": "I like grilled fish.",
    "exVi": "Mình thích cá nướng."
   },
   {
    "en": "menu",
    "ipa": "/ˈmenjuː/",
    "vi": "thực đơn",
    "ex": "Can I see the menu, please?",
    "exVi": "Cho mình xem thực đơn được không?"
   }
  ],
  "speak": [
   {
    "en": "What do you recommend?",
    "vi": "Bạn gợi ý món nào?"
   },
   {
    "en": "I'll have the grilled chicken, please.",
    "vi": "Cho tôi món gà nướng."
   },
   {
    "en": "The same for me, please.",
    "vi": "Cho tôi giống vậy nhé."
   }
  ],
  "quiz": [
   {
    "q": "Bạn chưa biết ăn gì và muốn nhân viên gợi ý.",
    "options": [
     "What do you eat?",
     "What do you recommend?",
     "What are you order?"
    ],
    "answer": 1,
    "why": "“Recommend” là gợi ý một món mà họ thấy ngon."
   },
   {
    "q": "Bạn mình gọi món gà. Bạn muốn gọi giống vậy.",
    "options": [
     "I'm the same.",
     "Same you please me.",
     "The same for me, please."
    ],
    "answer": 2,
    "why": "“I'm the same” nghĩa là tôi cũng thế, không dùng để gọi món."
   },
   {
    "q": "Điền vào chỗ trống: “I'll ___ the soup, please.”",
    "options": [
     "have",
     "am",
     "make"
    ],
    "answer": 0,
    "why": "Khi gọi món, “I'll have” nghĩa là cho tôi."
   },
   {
    "q": "“Are you ready to order?” Bạn cần thêm thời gian, bạn nói gì?",
    "options": [
     "Yes, I order.",
     "Can we have a few more minutes, please?",
     "No, thank you, goodbye."
    ],
    "answer": 1,
    "why": "“A few more minutes” là thêm vài phút nữa."
   }
  ]
 },
 "di-ung-va-khau-vi": {
  "goal": "Nói mình dị ứng với gì, không ăn được gì và hỏi về thành phần món ăn.",
  "scene": "Hà bị dị ứng đậu phộng và đi ăn trưa với đồng nghiệp.",
  "dialogue": [
   {
    "who": "Hà",
    "en": "Excuse me, does this have peanuts in it?",
    "vi": "Xin hỏi, món này có đậu phộng không ạ?"
   },
   {
    "who": "Server",
    "en": "Let me check. Do you have any allergies?",
    "vi": "Để tôi kiểm tra. Chị có dị ứng gì không ạ?"
   },
   {
    "who": "Hà",
    "en": "Yes, I'm allergic to peanuts.",
    "vi": "Có, tôi dị ứng đậu phộng."
   },
   {
    "who": "Server",
    "en": "Then please don't have the noodles. The soup has no peanuts.",
    "vi": "Vậy chị đừng dùng món mì. Món súp không có đậu phộng ạ."
   },
   {
    "who": "Hà",
    "en": "Good. Is there any shrimp in the soup?",
    "vi": "Tốt quá. Trong súp có tôm không ạ?"
   },
   {
    "who": "Server",
    "en": "No, it's only vegetables and chicken.",
    "vi": "Không ạ, chỉ có rau và thịt gà."
   },
   {
    "who": "Hà",
    "en": "Great. Do you cook it in the same pan as the noodles?",
    "vi": "Hay quá. Quán có nấu chung chảo với món mì không ạ?"
   },
   {
    "who": "Server",
    "en": "No, we use a different pan. I'll tell the chef, too.",
    "vi": "Không ạ, quán dùng chảo khác. Tôi cũng sẽ báo với đầu bếp."
   },
   {
    "who": "Hà",
    "en": "Thank you. It's very important for me.",
    "vi": "Cảm ơn. Chuyện này rất quan trọng với tôi."
   },
   {
    "who": "Server",
    "en": "I understand. We'll be careful.",
    "vi": "Tôi hiểu ạ. Quán sẽ cẩn thận."
   },
   {
    "who": "Hà",
    "en": "Is the soup spicy?",
    "vi": "Súp có cay không?"
   },
   {
    "who": "Server",
    "en": "A little. We can make it mild for you.",
    "vi": "Hơi cay. Quán có thể làm không cay cho chị."
   },
   {
    "who": "Hà",
    "en": "That would be great. Thank you.",
    "vi": "Vậy thì tốt quá. Cảm ơn."
   },
   {
    "who": "Server",
    "en": "You're welcome. Anything to drink?",
    "vi": "Không có gì ạ. Chị dùng đồ uống gì không?"
   },
   {
    "who": "Hà",
    "en": "Just water, please. No ice.",
    "vi": "Cho tôi nước lọc thôi. Không đá nhé."
   },
   {
    "who": "Server",
    "en": "Of course. I'll be right back.",
    "vi": "Vâng ạ. Tôi quay lại ngay."
   }
  ],
  "tip": "Nếu bạn dị ứng, hãy nói rõ “I'm allergic to…”. “I don't like…” chỉ nghĩa là không thích, người nghe có thể không chú ý.",
  "words": [
   {
    "en": "allergic",
    "ipa": "/əˈlɝːdʒɪk/",
    "vi": "bị dị ứng",
    "ex": "I'm allergic to shrimp.",
    "exVi": "Tôi dị ứng tôm."
   },
   {
    "en": "allergy",
    "ipa": "/ˈælɚdʒi/",
    "vi": "chứng dị ứng",
    "ex": "Do you have any allergies?",
    "exVi": "Bạn có dị ứng gì không?"
   },
   {
    "en": "peanut",
    "ipa": "/ˈpiːnʌt/",
    "vi": "đậu phộng",
    "ex": "There are peanuts in this sauce.",
    "exVi": "Trong nước sốt này có đậu phộng."
   },
   {
    "en": "spicy",
    "ipa": "/ˈspaɪsi/",
    "vi": "cay",
    "ex": "I can't eat spicy food.",
    "exVi": "Mình không ăn được đồ cay."
   },
   {
    "en": "mild",
    "ipa": "/maɪld/",
    "vi": "nhẹ, không cay",
    "ex": "I like mild curry.",
    "exVi": "Mình thích cà ri không cay."
   },
   {
    "en": "check",
    "ipa": "/tʃek/",
    "vi": "kiểm tra",
    "ex": "Let me check.",
    "exVi": "Để tôi kiểm tra."
   }
  ],
  "speak": [
   {
    "en": "I'm allergic to peanuts.",
    "vi": "Tôi dị ứng đậu phộng."
   },
   {
    "en": "Does this have peanuts in it?",
    "vi": "Món này có đậu phộng không?"
   },
   {
    "en": "Is the soup spicy?",
    "vi": "Súp có cay không?"
   }
  ],
  "quiz": [
   {
    "q": "Bạn bị dị ứng tôm. Bạn cần nói gì với nhân viên?",
    "options": [
     "I don't like shrimp.",
     "I'm allergic to shrimp.",
     "I'm allergy shrimp."
    ],
    "answer": 1,
    "why": "“Allergic to” nói rõ đây là vấn đề sức khỏe, không chỉ là sở thích."
   },
   {
    "q": "Bạn muốn hỏi món này có sữa không.",
    "options": [
     "Does this have milk in it?",
     "Is this milk have?",
     "Do you have milk?"
    ],
    "answer": 0,
    "why": "“Do you have milk?” là hỏi quán có bán sữa không."
   },
   {
    "q": "Từ nào trái nghĩa với “spicy” trong bài?",
    "options": [
     "sweet",
     "hot",
     "mild"
    ],
    "answer": 2,
    "why": "“Mild” là vị nhẹ, không cay. “Hot” cũng có thể nghĩa là cay."
   },
   {
    "q": "Điền vào chỗ trống: “I'm allergic ___ eggs.”",
    "options": [
     "with",
     "to",
     "of"
    ],
    "answer": 1,
    "why": "“Allergic” luôn đi với “to”."
   }
  ]
 },
 "thanh-toan": {
  "goal": "Xin hóa đơn, hỏi cách trả tiền và chia tiền.",
  "scene": "Ăn xong, Dũng và Chris gọi nhân viên để tính tiền.",
  "dialogue": [
   {
    "who": "Dũng",
    "en": "Excuse me, can we have the check, please?",
    "vi": "Cho chúng tôi xin hóa đơn với."
   },
   {
    "who": "Server",
    "en": "Of course. Together or separate?",
    "vi": "Vâng ạ. Tính chung hay tính riêng ạ?"
   },
   {
    "who": "Chris",
    "en": "Separate, please.",
    "vi": "Tính riêng ạ."
   },
   {
    "who": "Dũng",
    "en": "Thanks. Oh, I think there's a mistake here.",
    "vi": "Cảm ơn. Ồ, hình như chỗ này bị nhầm."
   },
   {
    "who": "Server",
    "en": "Oh, I'm sorry. What's wrong?",
    "vi": "Ôi, xin lỗi anh. Sai chỗ nào ạ?"
   },
   {
    "who": "Dũng",
    "en": "We had two coffees, not three.",
    "vi": "Chúng tôi gọi hai cà phê, không phải ba."
   },
   {
    "who": "Server",
    "en": "You're right. Let me fix that for you.",
    "vi": "Đúng rồi ạ. Để tôi sửa lại cho anh."
   },
   {
    "who": "Chris",
    "en": "Thank you. Is service included?",
    "vi": "Cảm ơn. Đã gồm phí phục vụ chưa ạ?"
   },
   {
    "who": "Server",
    "en": "Yes, it is. Here are your new checks.",
    "vi": "Rồi ạ. Hóa đơn mới của anh đây."
   },
   {
    "who": "Chris",
    "en": "I'll pay in cash. Here's twenty dollars.",
    "vi": "Tôi trả tiền mặt. Đây là hai mươi đô."
   },
   {
    "who": "Server",
    "en": "Thank you. Here's your change.",
    "vi": "Cảm ơn anh. Tiền thừa của anh đây ạ."
   },
   {
    "who": "Dũng",
    "en": "Can I pay by card?",
    "vi": "Tôi trả bằng thẻ được không?"
   },
   {
    "who": "Server",
    "en": "Yes, card or cash is fine.",
    "vi": "Được ạ, thẻ hay tiền mặt đều được."
   },
   {
    "who": "Dũng",
    "en": "Great. Could I have a receipt, too?",
    "vi": "Tốt quá. Cho tôi xin biên lai luôn nhé?"
   },
   {
    "who": "Server",
    "en": "Sure. Here's your receipt.",
    "vi": "Vâng, biên lai của anh đây ạ."
   },
   {
    "who": "Dũng",
    "en": "Thank you. The food was great!",
    "vi": "Cảm ơn. Đồ ăn ngon lắm!"
   }
  ],
  "tip": "Ở Mỹ, hóa đơn trong quán ăn gọi là “check”. Ở Anh, người ta nói “bill”.",
  "words": [
   {
    "en": "check",
    "ipa": "/tʃek/",
    "vi": "hóa đơn (ở quán ăn, Mỹ)",
    "ex": "Can we have the check?",
    "exVi": "Cho chúng tôi xin hóa đơn."
   },
   {
    "en": "receipt",
    "ipa": "/rɪˈsiːt/",
    "vi": "biên lai",
    "ex": "Do you need a receipt?",
    "exVi": "Bạn có cần biên lai không?"
   },
   {
    "en": "cash",
    "ipa": "/kæʃ/",
    "vi": "tiền mặt",
    "ex": "I don't have cash.",
    "exVi": "Mình không có tiền mặt."
   },
   {
    "en": "card",
    "ipa": "/kɑːrd/",
    "vi": "thẻ",
    "ex": "Can I pay by card?",
    "exVi": "Mình trả bằng thẻ được không?"
   },
   {
    "en": "separate",
    "ipa": "/ˈseprət/",
    "vi": "riêng",
    "ex": "We'd like separate checks.",
    "exVi": "Chúng tôi muốn tính riêng."
   },
   {
    "en": "pay",
    "ipa": "/peɪ/",
    "vi": "trả tiền",
    "ex": "I'll pay for lunch.",
    "exVi": "Mình sẽ trả tiền bữa trưa."
   }
  ],
  "speak": [
   {
    "en": "Can we have the check, please?",
    "vi": "Cho chúng tôi xin hóa đơn."
   },
   {
    "en": "Can I pay by card?",
    "vi": "Tôi trả bằng thẻ được không?"
   },
   {
    "en": "Could I have a receipt?",
    "vi": "Cho tôi xin biên lai được không?"
   }
  ],
  "quiz": [
   {
    "q": "Bạn ăn xong và muốn tính tiền.",
    "options": [
     "How many money?",
     "Can I have the menu, please?",
     "Can we have the check, please?"
    ],
    "answer": 2,
    "why": "“The check” là hóa đơn ở quán ăn theo cách nói Mỹ."
   },
   {
    "q": "“Together or separate?” nghĩa là gì?",
    "options": [
     "Tính chung hay tính riêng?",
     "Ngồi chung hay ngồi riêng?",
     "Ăn ở đây hay mang đi?"
    ],
    "answer": 0,
    "why": "Khi tính tiền, câu này hỏi cả nhóm trả chung hay mỗi người tự trả."
   },
   {
    "q": "Chữ nào bị câm trong từ “receipt”?",
    "options": [
     "c",
     "p",
     "t"
    ],
    "answer": 1,
    "why": "“Receipt” đọc là /rɪˈsiːt/, không đọc chữ p."
   },
   {
    "q": "Điền vào chỗ trống: “Can I pay ___ card?”",
    "options": [
     "on",
     "at",
     "by"
    ],
    "answer": 2,
    "why": "Nói cách trả tiền: by card. Với tiền mặt có thể nói “in cash”."
   }
  ]
 },
 "hoi-gia": {
  "goal": "Hỏi giá, nói đắt quá và hỏi có giảm giá không.",
  "scene": "Hằng thấy một chiếc túi đẹp trong cửa hàng.",
  "dialogue": [
   {
    "who": "Hằng",
    "en": "Excuse me, how much is this bag?",
    "vi": "Cho mình hỏi chiếc túi này bao nhiêu tiền?"
   },
   {
    "who": "Clerk",
    "en": "It's thirty dollars.",
    "vi": "Ba mươi đô ạ."
   },
   {
    "who": "Hằng",
    "en": "Hmm, that's a little expensive for me.",
    "vi": "Ừm, hơi đắt với mình."
   },
   {
    "who": "Clerk",
    "en": "The small one is on sale. It's eighteen dollars.",
    "vi": "Chiếc nhỏ đang giảm giá. Mười tám đô ạ."
   },
   {
    "who": "Hằng",
    "en": "Eighteen? Can I have a look at it?",
    "vi": "Mười tám à? Cho mình xem được không?"
   },
   {
    "who": "Clerk",
    "en": "Of course. Here you are.",
    "vi": "Vâng, đây ạ."
   },
   {
    "who": "Hằng",
    "en": "It's pretty. Do you have it in other colors?",
    "vi": "Đẹp quá. Có màu khác không ạ?"
   },
   {
    "who": "Clerk",
    "en": "Yes, we have black, brown, and green.",
    "vi": "Có ạ, có màu đen, nâu và xanh lá."
   },
   {
    "who": "Hằng",
    "en": "I like the green one. Is it real leather?",
    "vi": "Mình thích chiếc xanh lá. Là da thật à?"
   },
   {
    "who": "Clerk",
    "en": "No, it isn't. That's why it's cheaper.",
    "vi": "Không ạ. Vì vậy nên giá rẻ hơn."
   },
   {
    "who": "Hằng",
    "en": "I see. When does the sale end?",
    "vi": "Ra vậy. Khi nào hết giảm giá ạ?"
   },
   {
    "who": "Clerk",
    "en": "It ends this Sunday.",
    "vi": "Chủ nhật này là hết ạ."
   },
   {
    "who": "Hằng",
    "en": "Oh, good. How much are these keychains?",
    "vi": "Ồ, may quá. Mấy móc khóa này bao nhiêu?"
   },
   {
    "who": "Clerk",
    "en": "They're two dollars each.",
    "vi": "Hai đô một chiếc ạ."
   },
   {
    "who": "Hằng",
    "en": "OK, I'll take the small bag, please.",
    "vi": "Được, mình lấy chiếc túi nhỏ nhé."
   },
   {
    "who": "Clerk",
    "en": "Great choice! You can pay over here.",
    "vi": "Bạn chọn khéo quá! Mời bạn thanh toán ở đây ạ."
   }
  ],
  "tip": "Một món thì hỏi “How much is this?”. Nhiều món thì hỏi “How much are these?”.",
  "words": [
   {
    "en": "how much",
    "ipa": "/haʊ ˈmʌtʃ/",
    "vi": "bao nhiêu (tiền)",
    "ex": "How much is it?",
    "exVi": "Cái này bao nhiêu tiền?"
   },
   {
    "en": "expensive",
    "ipa": "/ɪkˈspensɪv/",
    "vi": "đắt",
    "ex": "This phone is expensive.",
    "exVi": "Điện thoại này đắt."
   },
   {
    "en": "cheap",
    "ipa": "/tʃiːp/",
    "vi": "rẻ",
    "ex": "The food here is cheap.",
    "exVi": "Đồ ăn ở đây rẻ."
   },
   {
    "en": "on sale",
    "ipa": "/ɑːn ˈseɪl/",
    "vi": "đang giảm giá",
    "ex": "These shoes are on sale.",
    "exVi": "Đôi giày này đang giảm giá."
   },
   {
    "en": "each",
    "ipa": "/iːtʃ/",
    "vi": "mỗi cái",
    "ex": "They're one dollar each.",
    "exVi": "Mỗi cái một đô."
   },
   {
    "en": "take",
    "ipa": "/teɪk/",
    "vi": "lấy, mua",
    "ex": "I'll take it.",
    "exVi": "Mình lấy cái này."
   }
  ],
  "speak": [
   {
    "en": "How much is this bag?",
    "vi": "Chiếc túi này bao nhiêu tiền?"
   },
   {
    "en": "That's a little expensive for me.",
    "vi": "Hơi đắt với mình."
   },
   {
    "en": "I'll take it.",
    "vi": "Mình lấy cái này."
   }
  ],
  "quiz": [
   {
    "q": "Bạn hỏi giá một đôi giày.",
    "options": [
     "How much is these shoes?",
     "How much are these shoes?",
     "How many are these shoes?"
    ],
    "answer": 1,
    "why": "“Shoes” là số nhiều nên dùng “are these”."
   },
   {
    "q": "Bạn quyết định mua.",
    "options": [
     "I'll make it.",
     "I'm buy.",
     "I'll take it."
    ],
    "answer": 2,
    "why": "“I'll take it” là câu quen thuộc khi quyết định mua."
   },
   {
    "q": "“It's on sale” nghĩa là gì?",
    "options": [
     "Món này đang giảm giá",
     "Món này đã bán hết",
     "Món này không bán"
    ],
    "answer": 0,
    "why": "Đừng nhầm với “for sale”, nghĩa là được rao bán."
   },
   {
    "q": "“They're three dollars each.” Mua hai cái hết bao nhiêu?",
    "options": [
     "3 đô",
     "6 đô",
     "9 đô"
    ],
    "answer": 1,
    "why": "“Each” nghĩa là mỗi cái, nên hai cái là sáu đô."
   }
  ]
 },
 "thu-do": {
  "goal": "Hỏi cỡ, xin thử đồ và nói đồ có vừa không.",
  "scene": "Tú muốn mua một chiếc áo khoác.",
  "dialogue": [
   {
    "who": "Tú",
    "en": "Do you have this jacket in medium?",
    "vi": "Áo khoác này có cỡ vừa không ạ?"
   },
   {
    "who": "Clerk",
    "en": "Yes, here you are.",
    "vi": "Có, của anh đây ạ."
   },
   {
    "who": "Tú",
    "en": "Can I try it on?",
    "vi": "Tôi mặc thử được không?"
   },
   {
    "who": "Clerk",
    "en": "Sure. The fitting room is over there.",
    "vi": "Được ạ. Phòng thử đồ ở đằng kia."
   },
   {
    "who": "Tú",
    "en": "It's too tight. Do you have a bigger size?",
    "vi": "Chật quá. Có cỡ lớn hơn không ạ?"
   },
   {
    "who": "Clerk",
    "en": "Here's a large. How does it fit?",
    "vi": "Đây là cỡ lớn. Anh mặc có vừa không?"
   },
   {
    "who": "Tú",
    "en": "Let me see. Is there a mirror here?",
    "vi": "Để tôi xem. Ở đây có gương không?"
   },
   {
    "who": "Clerk",
    "en": "Yes, right behind you.",
    "vi": "Có ạ, ngay sau lưng anh."
   },
   {
    "who": "Tú",
    "en": "The sleeves are good. What do you think?",
    "vi": "Tay áo vừa rồi. Bạn thấy sao?"
   },
   {
    "who": "Clerk",
    "en": "It looks great on you.",
    "vi": "Anh mặc trông đẹp lắm ạ."
   },
   {
    "who": "Tú",
    "en": "Do you have it in dark blue?",
    "vi": "Có màu xanh đậm không ạ?"
   },
   {
    "who": "Clerk",
    "en": "Yes, but only in large.",
    "vi": "Có ạ, nhưng chỉ còn cỡ lớn."
   },
   {
    "who": "Tú",
    "en": "Large is perfect. Can I try the blue one?",
    "vi": "Cỡ lớn là vừa đẹp. Cho tôi thử chiếc xanh nhé?"
   },
   {
    "who": "Clerk",
    "en": "Here you go. How is it?",
    "vi": "Của anh đây. Anh thấy thế nào ạ?"
   },
   {
    "who": "Tú",
    "en": "It fits well. I like it.",
    "vi": "Vừa lắm. Tôi thích chiếc này."
   },
   {
    "who": "Clerk",
    "en": "Would you like to buy it?",
    "vi": "Anh lấy chiếc này chứ ạ?"
   }
  ],
  "tip": "“Fit” nói về kích cỡ có vừa không. “Suit” nói về việc có hợp với bạn không: “Blue suits you”.",
  "words": [
   {
    "en": "try on",
    "ipa": "/traɪ ˈɑːn/",
    "vi": "mặc thử",
    "ex": "Can I try this on?",
    "exVi": "Mình thử cái này được không?"
   },
   {
    "en": "fit",
    "ipa": "/fɪt/",
    "vi": "vừa vặn",
    "ex": "These jeans fit well.",
    "exVi": "Chiếc quần jeans này vừa lắm."
   },
   {
    "en": "tight",
    "ipa": "/taɪt/",
    "vi": "chật",
    "ex": "The shoes are too tight.",
    "exVi": "Đôi giày chật quá."
   },
   {
    "en": "loose",
    "ipa": "/luːs/",
    "vi": "rộng",
    "ex": "This shirt is too loose.",
    "exVi": "Áo này rộng quá."
   },
   {
    "en": "fitting room",
    "ipa": "/ˈfɪtɪŋ ruːm/",
    "vi": "phòng thử đồ",
    "ex": "Where's the fitting room?",
    "exVi": "Phòng thử đồ ở đâu?"
   },
   {
    "en": "bigger",
    "ipa": "/ˈbɪɡɚ/",
    "vi": "lớn hơn",
    "ex": "I need a bigger size.",
    "exVi": "Mình cần cỡ lớn hơn."
   }
  ],
  "speak": [
   {
    "en": "Can I try it on?",
    "vi": "Tôi mặc thử được không?"
   },
   {
    "en": "Do you have a bigger size?",
    "vi": "Có cỡ lớn hơn không?"
   },
   {
    "en": "It fits well.",
    "vi": "Mặc vừa lắm."
   }
  ],
  "quiz": [
   {
    "q": "Bạn muốn mặc thử một chiếc áo.",
    "options": [
     "Can I try it on?",
     "Can I wear out it?",
     "Can I try to it?"
    ],
    "answer": 0,
    "why": "“Try on” là mặc thử. “It” đứng giữa hai từ: try it on."
   },
   {
    "q": "Quần chật quá, bạn cần nói gì?",
    "options": [
     "It's too loose.",
     "It fits well.",
     "It's too tight."
    ],
    "answer": 2,
    "why": "“Tight” là chật, “loose” là rộng."
   },
   {
    "q": "Điền vào chỗ trống: “Do you have this ___ large?”",
    "options": [
     "on",
     "in",
     "at"
    ],
    "answer": 1,
    "why": "Nói về cỡ và màu dùng “in”: in large, in black."
   },
   {
    "q": "“How does it fit?” hỏi điều gì?",
    "options": [
     "Mặc có vừa không",
     "Giá bao nhiêu",
     "Bạn thích màu gì"
    ],
    "answer": 0,
    "why": "“Fit” chỉ độ vừa vặn của quần áo, giày dép."
   }
  ]
 },
 "doi-tra": {
  "goal": "Đổi hoặc trả lại món hàng và nói lý do.",
  "scene": "Oanh mua một chiếc tai nghe hôm qua nhưng nó không hoạt động.",
  "dialogue": [
   {
    "who": "Oanh",
    "en": "Hi, I'd like to return these headphones.",
    "vi": "Chào bạn, mình muốn trả lại chiếc tai nghe này."
   },
   {
    "who": "Clerk",
    "en": "I'm sorry to hear that. What's the problem?",
    "vi": "Rất tiếc ạ. Tai nghe bị sao vậy bạn?"
   },
   {
    "who": "Oanh",
    "en": "The left side doesn't work.",
    "vi": "Bên trái không nghe được."
   },
   {
    "who": "Clerk",
    "en": "Do you have the receipt?",
    "vi": "Bạn có biên lai không?"
   },
   {
    "who": "Oanh",
    "en": "Yes, here it is. I bought them yesterday.",
    "vi": "Có, đây ạ. Mình mua hôm qua."
   },
   {
    "who": "Clerk",
    "en": "Thank you. Did you drop them or get them wet?",
    "vi": "Cảm ơn bạn. Bạn có làm rơi hay làm ướt tai nghe không?"
   },
   {
    "who": "Oanh",
    "en": "No, I only used them one time.",
    "vi": "Không, mình mới dùng một lần."
   },
   {
    "who": "Clerk",
    "en": "OK. Do you have the box, too?",
    "vi": "Vâng. Bạn có mang hộp theo không?"
   },
   {
    "who": "Oanh",
    "en": "Yes, it's in this bag.",
    "vi": "Có, trong túi này ạ."
   },
   {
    "who": "Clerk",
    "en": "Great. Let me test them quickly.",
    "vi": "Tốt quá. Để mình thử nhanh nhé."
   },
   {
    "who": "Oanh",
    "en": "Sure. Can you hear anything on the left?",
    "vi": "Vâng. Bạn có nghe thấy gì ở bên trái không?"
   },
   {
    "who": "Clerk",
    "en": "No, you're right. They're broken.",
    "vi": "Không, đúng như bạn nói. Tai nghe bị hỏng rồi."
   },
   {
    "who": "Oanh",
    "en": "So, what can I do?",
    "vi": "Vậy giờ mình làm sao ạ?"
   },
   {
    "who": "Clerk",
    "en": "Would you like a refund or an exchange?",
    "vi": "Bạn muốn hoàn tiền hay đổi cái khác?"
   },
   {
    "who": "Oanh",
    "en": "An exchange, please.",
    "vi": "Cho mình đổi cái khác."
   },
   {
    "who": "Clerk",
    "en": "No problem. I'll get you a new pair.",
    "vi": "Không vấn đề gì. Mình lấy cho bạn chiếc mới nhé."
   }
  ],
  "tip": "“Return” là trả lại, “refund” là tiền được hoàn, “exchange” là đổi lấy món khác.",
  "words": [
   {
    "en": "return",
    "ipa": "/rɪˈtɝːn/",
    "vi": "trả lại",
    "ex": "I'd like to return this.",
    "exVi": "Mình muốn trả lại món này."
   },
   {
    "en": "refund",
    "ipa": "/ˈriːfʌnd/",
    "vi": "tiền hoàn lại",
    "ex": "Can I get a refund?",
    "exVi": "Mình được hoàn tiền không?"
   },
   {
    "en": "exchange",
    "ipa": "/ɪksˈtʃeɪndʒ/",
    "vi": "đổi, việc đổi hàng",
    "ex": "I'd like to exchange this shirt.",
    "exVi": "Mình muốn đổi chiếc áo này."
   },
   {
    "en": "work",
    "ipa": "/wɝːk/",
    "vi": "hoạt động (máy móc)",
    "ex": "My phone doesn't work.",
    "exVi": "Điện thoại của mình không hoạt động."
   },
   {
    "en": "problem",
    "ipa": "/ˈprɑːbləm/",
    "vi": "vấn đề",
    "ex": "There's a problem with it.",
    "exVi": "Nó có vấn đề."
   },
   {
    "en": "buy",
    "ipa": "/baɪ/",
    "vi": "mua (quá khứ: bought)",
    "ex": "I bought it yesterday.",
    "exVi": "Mình mua nó hôm qua."
   }
  ],
  "speak": [
   {
    "en": "I'd like to return this.",
    "vi": "Mình muốn trả lại món này."
   },
   {
    "en": "It doesn't work.",
    "vi": "Nó không hoạt động."
   },
   {
    "en": "Can I get a refund?",
    "vi": "Mình được hoàn tiền không?"
   }
  ],
  "quiz": [
   {
    "q": "Bạn muốn lấy lại tiền. Bạn cần từ nào?",
    "options": [
     "receipt",
     "refund",
     "exchange"
    ],
    "answer": 1,
    "why": "“Refund” là tiền hoàn lại, “receipt” là biên lai."
   },
   {
    "q": "Máy bị hỏng, bạn nói gì?",
    "options": [
     "It isn't working hard.",
     "It doesn't job.",
     "It doesn't work."
    ],
    "answer": 2,
    "why": "Với máy móc, “work” nghĩa là hoạt động."
   },
   {
    "q": "Câu nào lịch sự hơn “I want to return this”?",
    "options": [
     "I'd like to return this.",
     "I return this now.",
     "You take this back."
    ],
    "answer": 0,
    "why": "“I'd like to” là “I would like to”, lịch sự hơn “I want to”."
   },
   {
    "q": "Quá khứ của “buy” là gì?",
    "options": [
     "buyed",
     "brought",
     "bought"
    ],
    "answer": 2,
    "why": "“Bought” là quá khứ của “buy”, còn “brought” là của “bring”."
   }
  ]
 },
 "o-sieu-thi": {
  "goal": "Hỏi tìm đồ trong siêu thị và nói chuyện ở quầy tính tiền.",
  "scene": "Khánh đi siêu thị mua đồ nấu bữa tối.",
  "dialogue": [
   {
    "who": "Khánh",
    "en": "Excuse me, where can I find the eggs?",
    "vi": "Cho mình hỏi trứng ở đâu ạ?"
   },
   {
    "who": "Clerk",
    "en": "They're in aisle four, next to the milk.",
    "vi": "Ở lối số bốn, cạnh sữa ạ."
   },
   {
    "who": "Khánh",
    "en": "Thanks. Do you have any fresh basil?",
    "vi": "Cảm ơn. Có húng quế tươi không ạ?"
   },
   {
    "who": "Clerk",
    "en": "Sorry, we're out of basil today.",
    "vi": "Xin lỗi, hôm nay hết húng quế rồi ạ."
   },
   {
    "who": "Khánh",
    "en": "That's OK. What about tomatoes?",
    "vi": "Không sao. Còn cà chua thì sao ạ?"
   },
   {
    "who": "Clerk",
    "en": "They're over there, near the front door.",
    "vi": "Ở đằng kia, gần cửa trước ạ."
   },
   {
    "who": "Khánh",
    "en": "How much are they?",
    "vi": "Bao nhiêu tiền vậy ạ?"
   },
   {
    "who": "Clerk",
    "en": "They're two dollars a kilo.",
    "vi": "Hai đô một ký ạ."
   },
   {
    "who": "Khánh",
    "en": "And where do I weigh them?",
    "vi": "Mình cân ở đâu ạ?"
   },
   {
    "who": "Clerk",
    "en": "You can weigh them at the checkout.",
    "vi": "Anh cân ở quầy tính tiền nhé."
   },
   {
    "who": "Khánh",
    "en": "Great, thanks for your help.",
    "vi": "Tuyệt, cảm ơn bạn đã giúp."
   },
   {
    "who": "Cashier",
    "en": "Hello! Did you find everything?",
    "vi": "Xin chào! Anh tìm được đủ đồ chưa ạ?"
   },
   {
    "who": "Khánh",
    "en": "Almost everything, thank you.",
    "vi": "Gần đủ rồi, cảm ơn bạn."
   },
   {
    "who": "Cashier",
    "en": "Do you need a bag?",
    "vi": "Anh có cần túi không ạ?"
   },
   {
    "who": "Khánh",
    "en": "No, thanks. I have my own.",
    "vi": "Không, cảm ơn. Mình có túi rồi."
   },
   {
    "who": "Cashier",
    "en": "Your total is fourteen dollars.",
    "vi": "Tổng cộng mười bốn đô ạ."
   }
  ],
  "tip": "“We're out of basil” nghĩa là đã hết húng quế. Bạn cũng dùng được ở nhà: “We're out of milk”.",
  "words": [
   {
    "en": "aisle",
    "ipa": "/aɪl/",
    "vi": "lối đi giữa các kệ",
    "ex": "The rice is in aisle two.",
    "exVi": "Gạo ở lối số hai."
   },
   {
    "en": "next to",
    "ipa": "/ˈnekst tə/",
    "vi": "bên cạnh",
    "ex": "It's next to the bread.",
    "exVi": "Nó ở cạnh bánh mì."
   },
   {
    "en": "fresh",
    "ipa": "/freʃ/",
    "vi": "tươi",
    "ex": "I want fresh vegetables.",
    "exVi": "Mình muốn mua rau tươi."
   },
   {
    "en": "out of",
    "ipa": "/ˈaʊt əv/",
    "vi": "hết",
    "ex": "We're out of eggs.",
    "exVi": "Nhà mình hết trứng rồi."
   },
   {
    "en": "egg",
    "ipa": "/eɡ/",
    "vi": "trứng",
    "ex": "I need six eggs.",
    "exVi": "Mình cần sáu quả trứng."
   },
   {
    "en": "own",
    "ipa": "/oʊn/",
    "vi": "của riêng mình",
    "ex": "I have my own bag.",
    "exVi": "Mình có túi riêng."
   }
  ],
  "speak": [
   {
    "en": "Where can I find the eggs?",
    "vi": "Trứng ở đâu ạ?"
   },
   {
    "en": "Do you have any fresh vegetables?",
    "vi": "Có rau tươi không ạ?"
   },
   {
    "en": "No, thanks. I have my own.",
    "vi": "Không, cảm ơn. Mình có rồi."
   }
  ],
  "quiz": [
   {
    "q": "Bạn không tìm thấy gạo.",
    "options": [
     "Where can I look rice?",
     "Where can I find the rice?",
     "Who has the rice?"
    ],
    "answer": 1,
    "why": "“Where can I find…?” là câu hỏi vị trí món đồ rất tự nhiên."
   },
   {
    "q": "“We're out of milk” nghĩa là gì?",
    "options": [
     "Hết sữa rồi",
     "Sữa ở bên ngoài",
     "Đừng mua sữa"
    ],
    "answer": 0,
    "why": "“Out of” cộng danh từ nghĩa là đã hết thứ đó."
   },
   {
    "q": "“Aisle” đọc giống từ nào?",
    "options": [
     "also",
     "ice",
     "I'll"
    ],
    "answer": 2,
    "why": "“Aisle” đọc là /aɪl/, chữ s bị câm."
   },
   {
    "q": "Điền vào chỗ trống: “The milk is next ___ the eggs.”",
    "options": [
     "of",
     "to",
     "at"
    ],
    "answer": 1,
    "why": "Cụm đúng là “next to”, nghĩa là bên cạnh."
   }
  ]
 },
 "hoi-duong": {
  "goal": "Hỏi đường và hiểu những chỉ dẫn cơ bản.",
  "scene": "Yến đang tìm bảo tàng và hỏi một người trên phố.",
  "dialogue": [
   {
    "who": "Yến",
    "en": "Excuse me, how do I get to the museum?",
    "vi": "Xin lỗi, tới bảo tàng đi đường nào ạ?"
   },
   {
    "who": "Man",
    "en": "Go straight, then turn left at the traffic light.",
    "vi": "Đi thẳng, rồi rẽ trái ở đèn giao thông."
   },
   {
    "who": "Yến",
    "en": "Turn left at the traffic light. OK.",
    "vi": "Rẽ trái ở đèn giao thông. Vâng."
   },
   {
    "who": "Man",
    "en": "It's on your right, across from the bank.",
    "vi": "Nó ở bên phải, đối diện ngân hàng."
   },
   {
    "who": "Yến",
    "en": "Is it far from here?",
    "vi": "Có xa đây không ạ?"
   },
   {
    "who": "Man",
    "en": "No, it's about a ten-minute walk.",
    "vi": "Không, đi bộ khoảng mười phút."
   },
   {
    "who": "Yến",
    "en": "Great. Is there a bus, too?",
    "vi": "Hay quá. Có xe buýt không ạ?"
   },
   {
    "who": "Man",
    "en": "Yes, but walking is faster.",
    "vi": "Có, nhưng đi bộ nhanh hơn."
   },
   {
    "who": "Yến",
    "en": "OK, I'll walk. Do I cross this street?",
    "vi": "Vâng, vậy tôi đi bộ. Tôi có phải qua đường này không?"
   },
   {
    "who": "Man",
    "en": "Yes, cross here and go past the park.",
    "vi": "Có, qua đường ở đây rồi đi qua công viên."
   },
   {
    "who": "Yến",
    "en": "Past the park, then left at the light?",
    "vi": "Qua công viên, rồi rẽ trái ở đèn đúng không ạ?"
   },
   {
    "who": "Man",
    "en": "That's right. You'll see a big white building.",
    "vi": "Đúng rồi. Bạn sẽ thấy một tòa nhà trắng lớn."
   },
   {
    "who": "Yến",
    "en": "Is that the museum?",
    "vi": "Đó là bảo tàng ạ?"
   },
   {
    "who": "Man",
    "en": "Yes, it is. You can't miss it.",
    "vi": "Đúng vậy. Dễ thấy lắm."
   },
   {
    "who": "Yến",
    "en": "Thank you so much for your help!",
    "vi": "Cảm ơn anh nhiều lắm!"
   },
   {
    "who": "Man",
    "en": "You're welcome. Enjoy the museum!",
    "vi": "Không có gì. Chúc bạn tham quan vui vẻ!"
   }
  ],
  "tip": "Nhắc lại chỉ dẫn, như Yến làm, để vừa nhớ vừa kiểm tra mình nghe đúng.",
  "words": [
   {
    "en": "straight",
    "ipa": "/streɪt/",
    "vi": "thẳng",
    "ex": "Go straight.",
    "exVi": "Đi thẳng."
   },
   {
    "en": "turn",
    "ipa": "/tɝːn/",
    "vi": "rẽ",
    "ex": "Turn right here.",
    "exVi": "Rẽ phải ở đây."
   },
   {
    "en": "traffic light",
    "ipa": "/ˈtræfɪk laɪt/",
    "vi": "đèn giao thông",
    "ex": "Stop at the traffic light.",
    "exVi": "Dừng ở đèn giao thông."
   },
   {
    "en": "across from",
    "ipa": "/əˈkrɔːs frəm/",
    "vi": "đối diện",
    "ex": "The bank is across from the school.",
    "exVi": "Ngân hàng đối diện trường học."
   },
   {
    "en": "far",
    "ipa": "/fɑːr/",
    "vi": "xa",
    "ex": "Is it far?",
    "exVi": "Có xa không?"
   },
   {
    "en": "walk",
    "ipa": "/wɔːk/",
    "vi": "đi bộ, quãng đi bộ",
    "ex": "It's a short walk.",
    "exVi": "Đi bộ một quãng ngắn thôi."
   }
  ],
  "speak": [
   {
    "en": "How do I get to the museum?",
    "vi": "Tới bảo tàng đi đường nào?"
   },
   {
    "en": "Is it far from here?",
    "vi": "Có xa đây không?"
   },
   {
    "en": "Turn left at the traffic light.",
    "vi": "Rẽ trái ở đèn giao thông."
   }
  ],
  "quiz": [
   {
    "q": "Bạn muốn hỏi đường tới nhà ga.",
    "options": [
     "How do I get to the station?",
     "How do I go station?",
     "Where do I get station?"
    ],
    "answer": 0,
    "why": "“How do I get to…?” là mẫu câu hỏi đường phổ biến nhất."
   },
   {
    "q": "“Go straight” nghĩa là gì?",
    "options": [
     "Rẽ phải",
     "Quay lại",
     "Đi thẳng"
    ],
    "answer": 2,
    "why": "“Straight” là thẳng. “Right” là bên phải."
   },
   {
    "q": "“It's across from the bank.” Nơi đó ở đâu?",
    "options": [
     "Phía sau ngân hàng",
     "Đối diện ngân hàng",
     "Bên trong ngân hàng"
    ],
    "answer": 1,
    "why": "“Across from” là ở phía bên kia, đối diện."
   },
   {
    "q": "Điền vào chỗ trống: “It's ___ your left.”",
    "options": [
     "in",
     "at",
     "on"
    ],
    "answer": 2,
    "why": "Nói bên trái, bên phải dùng “on”: on your left, on the right."
   }
  ]
 },
 "bat-xe": {
  "goal": "Nói điểm đến, hỏi thời gian đi và nhờ tài xế dừng xe.",
  "scene": "Long đặt xe tới ga tàu và đang vội.",
  "dialogue": [
   {
    "who": "Driver",
    "en": "Hi, are you Long?",
    "vi": "Chào bạn, bạn là Long phải không?"
   },
   {
    "who": "Long",
    "en": "Yes. To the train station, please.",
    "vi": "Vâng. Cho mình tới ga tàu."
   },
   {
    "who": "Driver",
    "en": "No problem.",
    "vi": "Được rồi bạn."
   },
   {
    "who": "Long",
    "en": "How long will it take?",
    "vi": "Đi mất bao lâu ạ?"
   },
   {
    "who": "Driver",
    "en": "About twenty minutes. The traffic is heavy now.",
    "vi": "Khoảng hai mươi phút. Giờ này đường đông."
   },
   {
    "who": "Long",
    "en": "Oh no. My train leaves at five.",
    "vi": "Ôi. Năm giờ tàu của mình chạy rồi."
   },
   {
    "who": "Driver",
    "en": "Don't worry. We have enough time.",
    "vi": "Đừng lo. Mình còn đủ thời gian."
   },
   {
    "who": "Long",
    "en": "Is there a faster way?",
    "vi": "Có đường nào nhanh hơn không ạ?"
   },
   {
    "who": "Driver",
    "en": "Yes, I can take the river road.",
    "vi": "Có, tôi đi đường ven sông được."
   },
   {
    "who": "Long",
    "en": "Yes, please. Could you turn on the air conditioning?",
    "vi": "Vâng, anh đi giúp mình. Anh bật điều hòa được không ạ?"
   },
   {
    "who": "Driver",
    "en": "Sure. Is this OK, or is it too cold?",
    "vi": "Được chứ. Vầy được chưa, hay lạnh quá?"
   },
   {
    "who": "Long",
    "en": "It's perfect, thanks.",
    "vi": "Vừa rồi ạ, cảm ơn anh."
   },
   {
    "who": "Driver",
    "en": "We're almost there. Where should I stop?",
    "vi": "Sắp tới rồi. Tôi dừng ở đâu đây?"
   },
   {
    "who": "Long",
    "en": "You can drop me off at the main entrance.",
    "vi": "Anh cho mình xuống ở cổng chính nhé."
   },
   {
    "who": "Driver",
    "en": "Here we are. Have a good trip!",
    "vi": "Tới nơi rồi. Chúc bạn đi vui vẻ!"
   },
   {
    "who": "Long",
    "en": "Thank you. Have a nice day!",
    "vi": "Cảm ơn anh. Chúc anh một ngày tốt lành!"
   }
  ],
  "tip": "Lên xe, chỉ cần nói “To” cộng nơi đến và “please”. Khi muốn xuống, nói “You can drop me off here”.",
  "words": [
   {
    "en": "traffic",
    "ipa": "/ˈtræfɪk/",
    "vi": "giao thông, xe cộ",
    "ex": "There's a lot of traffic.",
    "exVi": "Đường đông xe quá."
   },
   {
    "en": "heavy",
    "ipa": "/ˈhevi/",
    "vi": "nặng, dày đặc",
    "ex": "Traffic is heavy today.",
    "exVi": "Hôm nay đường rất đông."
   },
   {
    "en": "drop off",
    "ipa": "/ˌdrɑːp ˈɔːf/",
    "vi": "cho xuống xe",
    "ex": "Drop me off here, please.",
    "exVi": "Cho mình xuống ở đây nhé."
   },
   {
    "en": "take",
    "ipa": "/teɪk/",
    "vi": "mất (thời gian)",
    "ex": "It takes ten minutes.",
    "exVi": "Mất mười phút."
   },
   {
    "en": "entrance",
    "ipa": "/ˈentrəns/",
    "vi": "lối vào",
    "ex": "Where's the entrance?",
    "exVi": "Lối vào ở đâu?"
   },
   {
    "en": "trip",
    "ipa": "/trɪp/",
    "vi": "chuyến đi",
    "ex": "Have a good trip!",
    "exVi": "Chúc chuyến đi vui vẻ!"
   }
  ],
  "speak": [
   {
    "en": "To the train station, please.",
    "vi": "Cho mình tới ga tàu."
   },
   {
    "en": "How long will it take?",
    "vi": "Đi mất bao lâu?"
   },
   {
    "en": "You can drop me off here.",
    "vi": "Cho mình xuống ở đây nhé."
   }
  ],
  "quiz": [
   {
    "q": "Bạn muốn biết đi mất bao lâu.",
    "options": [
     "How far time?",
     "How long will it take?",
     "When long is it?"
    ],
    "answer": 1,
    "why": "“How long” hỏi khoảng thời gian, “take” nghĩa là mất."
   },
   {
    "q": "“The traffic is heavy” nghĩa là gì?",
    "options": [
     "Xe chở nặng",
     "Đường vắng",
     "Đường đông xe"
    ],
    "answer": 2,
    "why": "“Heavy traffic” là đường đông, dễ kẹt."
   },
   {
    "q": "Bạn muốn xuống xe ngay chỗ này.",
    "options": [
     "You can drop me off here.",
     "You can drop me here off it.",
     "You fall me here."
    ],
    "answer": 0,
    "why": "Cụm đúng là “drop me off”."
   },
   {
    "q": "Điền vào chỗ trống: “It ___ about an hour.”",
    "options": [
     "makes",
     "takes",
     "does"
    ],
    "answer": 1,
    "why": "Nói tốn bao nhiêu thời gian dùng “take”."
   }
  ]
 },
 "xe-buyt-tau": {
  "goal": "Hỏi tuyến, mua vé và hỏi trạm cần xuống.",
  "scene": "Diệp muốn đi xe buýt vào trung tâm thành phố.",
  "dialogue": [
   {
    "who": "Diệp",
    "en": "Excuse me, does this bus go downtown?",
    "vi": "Xin hỏi, xe này có vào trung tâm không ạ?"
   },
   {
    "who": "Woman",
    "en": "No, you need the number eight.",
    "vi": "Không, bạn phải đi xe số tám."
   },
   {
    "who": "Diệp",
    "en": "Where can I catch it?",
    "vi": "Mình bắt xe đó ở đâu ạ?"
   },
   {
    "who": "Woman",
    "en": "Right here. It comes every fifteen minutes.",
    "vi": "Ngay đây. Cứ mười lăm phút có một chuyến."
   },
   {
    "who": "Diệp",
    "en": "How much is the ticket?",
    "vi": "Vé bao nhiêu tiền ạ?"
   },
   {
    "who": "Woman",
    "en": "It's one dollar for students.",
    "vi": "Sinh viên thì một đô."
   },
   {
    "who": "Diệp",
    "en": "Can I pay the driver?",
    "vi": "Mình trả cho tài xế được không ạ?"
   },
   {
    "who": "Woman",
    "en": "No, buy a ticket from that machine.",
    "vi": "Không, bạn mua vé ở máy kia nhé."
   },
   {
    "who": "Diệp",
    "en": "OK, thanks. How long is the ride?",
    "vi": "Vâng, cảm ơn. Đi mất bao lâu ạ?"
   },
   {
    "who": "Woman",
    "en": "About half an hour.",
    "vi": "Khoảng nửa tiếng."
   },
   {
    "who": "Diệp",
    "en": "Is the bus usually crowded?",
    "vi": "Xe có hay đông không ạ?"
   },
   {
    "who": "Woman",
    "en": "Only in the morning. It's fine now.",
    "vi": "Chỉ buổi sáng thôi. Giờ này thì ổn."
   },
   {
    "who": "Diệp",
    "en": "Good. I want to go to the big market.",
    "vi": "May quá. Mình muốn tới khu chợ lớn."
   },
   {
    "who": "Woman",
    "en": "Oh, I go there every week!",
    "vi": "Ồ, tuần nào tôi cũng tới đó!"
   },
   {
    "who": "Diệp",
    "en": "Do I need to change buses?",
    "vi": "Mình có phải đổi xe không?"
   },
   {
    "who": "Woman",
    "en": "No. Get off at Central Market.",
    "vi": "Không. Bạn xuống ở Chợ Trung Tâm nhé."
   }
  ],
  "tip": "Xe buýt, tàu, máy bay dùng “get on” và “get off”. Ô tô con và taxi dùng “get in” và “get out of”.",
  "words": [
   {
    "en": "downtown",
    "ipa": "/ˌdaʊnˈtaʊn/",
    "vi": "khu trung tâm",
    "ex": "I'm going downtown.",
    "exVi": "Mình đang vào trung tâm."
   },
   {
    "en": "catch",
    "ipa": "/kætʃ/",
    "vi": "bắt (xe)",
    "ex": "I need to catch the bus.",
    "exVi": "Mình phải bắt xe buýt."
   },
   {
    "en": "get off",
    "ipa": "/ˌɡet ˈɔːf/",
    "vi": "xuống (xe buýt, tàu)",
    "ex": "Get off at the next stop.",
    "exVi": "Xuống ở trạm tiếp theo."
   },
   {
    "en": "change",
    "ipa": "/tʃeɪndʒ/",
    "vi": "đổi (tuyến)",
    "ex": "You need to change trains.",
    "exVi": "Bạn cần đổi tàu."
   },
   {
    "en": "stop",
    "ipa": "/stɑːp/",
    "vi": "trạm dừng",
    "ex": "Which stop is this?",
    "exVi": "Đây là trạm nào?"
   },
   {
    "en": "ticket",
    "ipa": "/ˈtɪkɪt/",
    "vi": "vé",
    "ex": "One ticket, please.",
    "exVi": "Cho mình một vé."
   }
  ],
  "speak": [
   {
    "en": "Does this bus go downtown?",
    "vi": "Xe này có vào trung tâm không?"
   },
   {
    "en": "Where can I buy a ticket?",
    "vi": "Mình mua vé ở đâu?"
   },
   {
    "en": "Which stop should I get off at?",
    "vi": "Mình nên xuống ở trạm nào?"
   }
  ],
  "quiz": [
   {
    "q": "Bạn muốn hỏi xe này có đi sân bay không.",
    "options": [
     "Is this bus go to the airport?",
     "Does this bus go to the airport?",
     "This bus airport?"
    ],
    "answer": 1,
    "why": "“Go” là động từ thường nên câu hỏi dùng “does”."
   },
   {
    "q": "“Xuống xe buýt” nói thế nào?",
    "options": [
     "get off the bus",
     "get out the bus",
     "go down the bus"
    ],
    "answer": 0,
    "why": "Với xe buýt và tàu, dùng “get off”."
   },
   {
    "q": "“It comes every ten minutes” nghĩa là gì?",
    "options": [
     "Còn mười phút nữa xe tới",
     "Xe chạy mất mười phút",
     "Cứ mười phút có một chuyến"
    ],
    "answer": 2,
    "why": "“Every” cộng khoảng thời gian chỉ sự lặp lại."
   },
   {
    "q": "“Do I need to change?” trên tàu hỏi điều gì?",
    "options": [
     "Có phải thay đồ không",
     "Có phải đổi tàu không",
     "Có tiền lẻ không"
    ],
    "answer": 1,
    "why": "Khi đi tàu xe, “change” là chuyển sang tuyến khác."
   }
  ]
 },
 "o-san-bay": {
  "goal": "Làm thủ tục, gửi hành lý và hỏi cổng ra máy bay.",
  "scene": "Thư làm thủ tục tại quầy trước chuyến bay đi Singapore.",
  "dialogue": [
   {
    "who": "Agent",
    "en": "Good morning. May I see your passport, please?",
    "vi": "Chào chị. Cho tôi xem hộ chiếu ạ."
   },
   {
    "who": "Thư",
    "en": "Here you are.",
    "vi": "Đây ạ."
   },
   {
    "who": "Agent",
    "en": "Are you checking any bags?",
    "vi": "Chị có ký gửi hành lý không?"
   },
   {
    "who": "Thư",
    "en": "Yes, just this one.",
    "vi": "Có, chỉ chiếc này thôi."
   },
   {
    "who": "Agent",
    "en": "Please put it here. Did you pack it yourself?",
    "vi": "Chị đặt lên đây giúp tôi. Chị tự xếp đồ phải không ạ?"
   },
   {
    "who": "Thư",
    "en": "Yes, I did.",
    "vi": "Vâng, đúng vậy."
   },
   {
    "who": "Agent",
    "en": "It's twenty-one kilos. The limit is twenty.",
    "vi": "Hành lý nặng hai mươi mốt ký. Giới hạn là hai mươi ạ."
   },
   {
    "who": "Thư",
    "en": "Oh, sorry. Can I take something out?",
    "vi": "Ôi, xin lỗi. Tôi lấy bớt đồ ra được không?"
   },
   {
    "who": "Agent",
    "en": "Of course. Take your time.",
    "vi": "Vâng, chị cứ từ từ."
   },
   {
    "who": "Thư",
    "en": "I'll carry this book. Is it OK now?",
    "vi": "Tôi sẽ cầm cuốn sách này. Giờ được chưa ạ?"
   },
   {
    "who": "Agent",
    "en": "Yes, it's nineteen and a half now.",
    "vi": "Được rồi ạ, giờ còn mười chín ký rưỡi."
   },
   {
    "who": "Thư",
    "en": "Great. Can I choose my seat?",
    "vi": "Tốt quá. Tôi chọn chỗ ngồi được không ạ?"
   },
   {
    "who": "Agent",
    "en": "Would you like a window or an aisle seat?",
    "vi": "Chị muốn ghế cạnh cửa sổ hay cạnh lối đi?"
   },
   {
    "who": "Thư",
    "en": "A window seat, please. What gate is it?",
    "vi": "Cho tôi ghế cửa sổ. Cổng số mấy ạ?"
   },
   {
    "who": "Agent",
    "en": "Gate twelve. Boarding starts at nine thirty.",
    "vi": "Cổng mười hai. Chín rưỡi bắt đầu lên máy bay ạ."
   },
   {
    "who": "Thư",
    "en": "Thank you very much.",
    "vi": "Cảm ơn chị nhiều."
   }
  ],
  "tip": "Hành lý ký gửi là “checked bag”, hành lý xách tay là “carry-on”. “Boarding” là lúc bắt đầu lên máy bay.",
  "words": [
   {
    "en": "passport",
    "ipa": "/ˈpæspɔːrt/",
    "vi": "hộ chiếu",
    "ex": "Here is my passport.",
    "exVi": "Đây là hộ chiếu của tôi."
   },
   {
    "en": "window seat",
    "ipa": "/ˈwɪndoʊ siːt/",
    "vi": "ghế cạnh cửa sổ",
    "ex": "I'd like a window seat.",
    "exVi": "Tôi muốn ghế cạnh cửa sổ."
   },
   {
    "en": "gate",
    "ipa": "/ɡeɪt/",
    "vi": "cổng ra máy bay",
    "ex": "Where is gate five?",
    "exVi": "Cổng số năm ở đâu?"
   },
   {
    "en": "boarding",
    "ipa": "/ˈbɔːrdɪŋ/",
    "vi": "việc lên máy bay",
    "ex": "Boarding starts soon.",
    "exVi": "Sắp bắt đầu lên máy bay."
   },
   {
    "en": "carry-on",
    "ipa": "/ˈkæri ɑːn/",
    "vi": "hành lý xách tay",
    "ex": "This is my carry-on.",
    "exVi": "Đây là hành lý xách tay của tôi."
   },
   {
    "en": "flight",
    "ipa": "/flaɪt/",
    "vi": "chuyến bay",
    "ex": "My flight is at ten.",
    "exVi": "Chuyến bay của tôi lúc mười giờ."
   }
  ],
  "speak": [
   {
    "en": "I'd like a window seat, please.",
    "vi": "Cho tôi ghế cạnh cửa sổ."
   },
   {
    "en": "What gate is it?",
    "vi": "Cổng số mấy ạ?"
   },
   {
    "en": "What time does boarding start?",
    "vi": "Mấy giờ bắt đầu lên máy bay?"
   }
  ],
  "quiz": [
   {
    "q": "Nhân viên hỏi “Are you checking any bags?”. Họ muốn biết gì?",
    "options": [
     "Bạn có ký gửi hành lý không",
     "Bạn có kiểm tra túi chưa",
     "Bạn có mua túi không"
    ],
    "answer": 0,
    "why": "Ở sân bay, “check a bag” nghĩa là gửi hành lý."
   },
   {
    "q": "Bạn muốn ngồi cạnh lối đi.",
    "options": [
     "A window seat, please.",
     "An aisle seat, please.",
     "A middle seat, please."
    ],
    "answer": 1,
    "why": "“Aisle” là lối đi, đọc là /aɪl/."
   },
   {
    "q": "“Boarding starts at nine” nghĩa là gì?",
    "options": [
     "Máy bay cất cánh lúc chín giờ",
     "Quầy mở lúc chín giờ",
     "Chín giờ bắt đầu lên máy bay"
    ],
    "answer": 2,
    "why": "“Boarding” là lên máy bay, diễn ra trước giờ cất cánh."
   },
   {
    "q": "Hành lý bạn mang theo lên khoang gọi là gì?",
    "options": [
     "checked bag",
     "carry-on",
     "gate"
    ],
    "answer": 1,
    "why": "“Carry on” là mang theo người."
   }
  ]
 },
 "hoi-thue-phong": {
  "goal": "Hỏi thông tin phòng trọ và hẹn xem phòng.",
  "scene": "Tâm gọi cho cô Green về phòng đang cho thuê.",
  "dialogue": [
   {
    "who": "Tâm",
    "en": "Hello, I'm calling about the room. Is it still available?",
    "vi": "Chào cô, cháu gọi hỏi về căn phòng. Phòng còn trống không ạ?"
   },
   {
    "who": "Mrs. Green",
    "en": "Yes, it is. It's on the second floor.",
    "vi": "Còn cháu. Phòng ở tầng hai."
   },
   {
    "who": "Tâm",
    "en": "How much is the rent?",
    "vi": "Tiền thuê bao nhiêu ạ?"
   },
   {
    "who": "Mrs. Green",
    "en": "Two hundred dollars a month.",
    "vi": "Hai trăm đô một tháng."
   },
   {
    "who": "Tâm",
    "en": "OK. How big is the room?",
    "vi": "Vâng. Phòng rộng bao nhiêu ạ?"
   },
   {
    "who": "Mrs. Green",
    "en": "It's about twenty square meters.",
    "vi": "Khoảng hai mươi mét vuông."
   },
   {
    "who": "Tâm",
    "en": "Does it have a bed and a desk?",
    "vi": "Phòng có giường và bàn học không ạ?"
   },
   {
    "who": "Mrs. Green",
    "en": "Yes, and a small wardrobe.",
    "vi": "Có, và một tủ quần áo nhỏ nữa."
   },
   {
    "who": "Tâm",
    "en": "Is it near the university?",
    "vi": "Có gần trường đại học không ạ?"
   },
   {
    "who": "Mrs. Green",
    "en": "Yes, it's ten minutes by bike.",
    "vi": "Gần, đi xe đạp mười phút thôi."
   },
   {
    "who": "Tâm",
    "en": "Can I cook in the room?",
    "vi": "Cháu nấu ăn trong phòng được không ạ?"
   },
   {
    "who": "Mrs. Green",
    "en": "No, but there's a shared kitchen.",
    "vi": "Không được, nhưng có bếp dùng chung."
   },
   {
    "who": "Tâm",
    "en": "Are water and electricity included?",
    "vi": "Đã gồm điện nước chưa ạ?"
   },
   {
    "who": "Mrs. Green",
    "en": "Water is, but electricity isn't.",
    "vi": "Gồm nước rồi, nhưng chưa gồm điện."
   },
   {
    "who": "Tâm",
    "en": "Can I come and see it tomorrow?",
    "vi": "Mai cháu tới xem phòng được không ạ?"
   },
   {
    "who": "Mrs. Green",
    "en": "Sure. Come at four o'clock.",
    "vi": "Được. Cháu tới lúc bốn giờ nhé."
   }
  ],
  "tip": "Luôn hỏi “Is … included?” để biết tiền thuê đã gồm những gì. Hỏi trước dễ hơn là bất ngờ về sau.",
  "words": [
   {
    "en": "available",
    "ipa": "/əˈveɪləbl/",
    "vi": "còn trống, có sẵn",
    "ex": "Is the room available?",
    "exVi": "Phòng còn trống không?"
   },
   {
    "en": "rent",
    "ipa": "/rent/",
    "vi": "tiền thuê, thuê",
    "ex": "The rent is due today.",
    "exVi": "Hôm nay đến hạn trả tiền thuê."
   },
   {
    "en": "include",
    "ipa": "/ɪnˈkluːd/",
    "vi": "bao gồm",
    "ex": "Is breakfast included?",
    "exVi": "Có gồm bữa sáng không?"
   },
   {
    "en": "electricity",
    "ipa": "/ɪˌlekˈtrɪsəti/",
    "vi": "điện",
    "ex": "Electricity is not included.",
    "exVi": "Chưa gồm tiền điện."
   },
   {
    "en": "floor",
    "ipa": "/flɔːr/",
    "vi": "tầng, sàn",
    "ex": "I live on the third floor.",
    "exVi": "Mình sống ở tầng ba."
   },
   {
    "en": "month",
    "ipa": "/mʌnθ/",
    "vi": "tháng",
    "ex": "I pay every month.",
    "exVi": "Mình trả tiền mỗi tháng."
   }
  ],
  "speak": [
   {
    "en": "Is the room still available?",
    "vi": "Phòng còn trống không?"
   },
   {
    "en": "How much is the rent?",
    "vi": "Tiền thuê bao nhiêu?"
   },
   {
    "en": "Can I come and see it tomorrow?",
    "vi": "Mai mình tới xem được không?"
   }
  ],
  "quiz": [
   {
    "q": "Bạn muốn biết phòng còn cho thuê không.",
    "options": [
     "Is the room free of money?",
     "Is the room still available?",
     "Does the room have still?"
    ],
    "answer": 1,
    "why": "“Still available” nghĩa là vẫn còn trống."
   },
   {
    "q": "Bạn muốn hỏi tiền thuê đã gồm nước chưa.",
    "options": [
     "Is water included?",
     "Is water including?",
     "Does water include?"
    ],
    "answer": 0,
    "why": "“Is … included?” nghĩa là có được tính gồm trong đó không."
   },
   {
    "q": "“Two hundred dollars a month” nghĩa là gì?",
    "options": [
     "200 đô cho một năm",
     "200 đô, thuê được một tháng thôi",
     "200 đô mỗi tháng"
    ],
    "answer": 2,
    "why": "“A month” ở đây nghĩa là mỗi tháng."
   },
   {
    "q": "Điền vào chỗ trống: “The room is ___ the second floor.”",
    "options": [
     "in",
     "on",
     "at"
    ],
    "answer": 1,
    "why": "Nói tầng dùng “on”: on the second floor."
   }
  ]
 },
 "ta-can-phong": {
  "goal": "Tả phòng của mình: có gì, ở đâu, thích điều gì.",
  "scene": "Uyên gọi video cho Emily để khoe phòng trọ mới.",
  "dialogue": [
   {
    "who": "Emily",
    "en": "So, what's your new room like?",
    "vi": "Phòng mới của bạn thế nào?"
   },
   {
    "who": "Uyên",
    "en": "It's small but bright. There's a big window.",
    "vi": "Nhỏ nhưng sáng. Có một cửa sổ lớn."
   },
   {
    "who": "Emily",
    "en": "Is there a desk?",
    "vi": "Có bàn học không?"
   },
   {
    "who": "Uyên",
    "en": "Yes, there's a desk under the window.",
    "vi": "Có, có một chiếc bàn dưới cửa sổ."
   },
   {
    "who": "Emily",
    "en": "Nice! What can you see from the window?",
    "vi": "Thích thế! Từ cửa sổ bạn nhìn thấy gì?"
   },
   {
    "who": "Uyên",
    "en": "I can see a small garden and some trees.",
    "vi": "Mình thấy một khu vườn nhỏ và mấy cái cây."
   },
   {
    "who": "Emily",
    "en": "Is it quiet at night?",
    "vi": "Ban đêm có yên tĩnh không?"
   },
   {
    "who": "Uyên",
    "en": "Yes, it's very quiet.",
    "vi": "Có, yên tĩnh lắm."
   },
   {
    "who": "Emily",
    "en": "What's on the wall behind you?",
    "vi": "Trên tường sau lưng bạn là gì vậy?"
   },
   {
    "who": "Uyên",
    "en": "Those are photos of my family.",
    "vi": "Đó là ảnh gia đình mình."
   },
   {
    "who": "Emily",
    "en": "That's sweet! And where do you put your books?",
    "vi": "Dễ thương quá! Thế bạn để sách ở đâu?"
   },
   {
    "who": "Uyên",
    "en": "On the shelf, between the bed and the door.",
    "vi": "Trên kệ, giữa giường và cửa ra vào."
   },
   {
    "who": "Emily",
    "en": "Do you have your own bathroom?",
    "vi": "Bạn có phòng tắm riêng không?"
   },
   {
    "who": "Uyên",
    "en": "Yes, but there isn't a kitchen. I share one downstairs.",
    "vi": "Có, nhưng không có bếp. Mình dùng chung bếp ở tầng dưới."
   },
   {
    "who": "Emily",
    "en": "It looks cozy!",
    "vi": "Trông ấm cúng đấy!"
   },
   {
    "who": "Uyên",
    "en": "Thanks! Come and visit me soon.",
    "vi": "Cảm ơn bạn! Sớm tới chơi với mình nhé."
   }
  ],
  "tip": "“There is” cho một vật, “there are” cho nhiều vật. Đừng dịch từng chữ thành “My room have…”.",
  "words": [
   {
    "en": "bright",
    "ipa": "/braɪt/",
    "vi": "sáng sủa",
    "ex": "The room is bright.",
    "exVi": "Căn phòng sáng sủa."
   },
   {
    "en": "desk",
    "ipa": "/desk/",
    "vi": "bàn học, bàn làm việc",
    "ex": "My desk is small.",
    "exVi": "Bàn học của mình nhỏ."
   },
   {
    "en": "kitchen",
    "ipa": "/ˈkɪtʃɪn/",
    "vi": "nhà bếp",
    "ex": "We cook in the kitchen.",
    "exVi": "Bọn mình nấu ăn trong bếp."
   },
   {
    "en": "bathroom",
    "ipa": "/ˈbæθruːm/",
    "vi": "phòng tắm",
    "ex": "Where's the bathroom?",
    "exVi": "Phòng tắm ở đâu?"
   },
   {
    "en": "downstairs",
    "ipa": "/ˌdaʊnˈsterz/",
    "vi": "ở tầng dưới",
    "ex": "The kitchen is downstairs.",
    "exVi": "Bếp ở tầng dưới."
   },
   {
    "en": "cozy",
    "ipa": "/ˈkoʊzi/",
    "vi": "ấm cúng",
    "ex": "Your room is cozy.",
    "exVi": "Phòng của bạn ấm cúng ghê."
   }
  ],
  "speak": [
   {
    "en": "There's a big window.",
    "vi": "Có một cửa sổ lớn."
   },
   {
    "en": "It's small but bright.",
    "vi": "Nó nhỏ nhưng sáng."
   },
   {
    "en": "Is there a kitchen?",
    "vi": "Có bếp không?"
   }
  ],
  "quiz": [
   {
    "q": "Nói “Có hai cái ghế trong phòng mình.”",
    "options": [
     "There is two chairs in my room.",
     "My room have two chairs.",
     "There are two chairs in my room."
    ],
    "answer": 2,
    "why": "Hai cái là số nhiều nên dùng “there are”."
   },
   {
    "q": "“The desk is under the window.” Cái bàn ở đâu?",
    "options": [
     "Trên cửa sổ",
     "Dưới cửa sổ",
     "Cạnh cửa sổ"
    ],
    "answer": 1,
    "why": "“Under” là ở dưới."
   },
   {
    "q": "Điền vào chỗ trống: “___ there a bathroom?”",
    "options": [
     "Is",
     "Are",
     "Do"
    ],
    "answer": 0,
    "why": "“A bathroom” là một vật nên hỏi “Is there”."
   },
   {
    "q": "Nhỏ và ấm cúng, dễ chịu. Từ nào hợp nhất?",
    "options": [
     "empty",
     "dark",
     "cozy"
    ],
    "answer": 2,
    "why": "“Cozy” nói về nơi nhỏ, ấm áp và dễ chịu."
   }
  ]
 },
 "bao-hong-hoc": {
  "goal": "Báo đồ trong phòng bị hỏng và nhờ người tới sửa.",
  "scene": "Vòi nước phòng Sơn bị rò. Sơn gọi cho chủ nhà.",
  "dialogue": [
   {
    "who": "Sơn",
    "en": "Hi, Mr. Clark. There's a problem with my sink.",
    "vi": "Chào chú Clark. Bồn rửa phòng cháu bị hỏng ạ."
   },
   {
    "who": "Mr. Clark",
    "en": "What's wrong with it?",
    "vi": "Nó bị sao vậy cháu?"
   },
   {
    "who": "Sơn",
    "en": "It's leaking. There's water on the floor.",
    "vi": "Nó bị rò nước. Nước chảy ra sàn ạ."
   },
   {
    "who": "Mr. Clark",
    "en": "When did it start?",
    "vi": "Bị từ lúc nào?"
   },
   {
    "who": "Sơn",
    "en": "I saw it early this morning.",
    "vi": "Sáng sớm nay cháu mới thấy ạ."
   },
   {
    "who": "Mr. Clark",
    "en": "Is there a lot of water?",
    "vi": "Nước có nhiều không?"
   },
   {
    "who": "Sơn",
    "en": "Not much, but it doesn't stop.",
    "vi": "Không nhiều, nhưng cứ chảy mãi ạ."
   },
   {
    "who": "Mr. Clark",
    "en": "Did you turn off the water under the sink?",
    "vi": "Cháu khóa nước dưới bồn rửa chưa?"
   },
   {
    "who": "Sơn",
    "en": "Not yet. How do I do that?",
    "vi": "Dạ chưa. Làm thế nào ạ?"
   },
   {
    "who": "Mr. Clark",
    "en": "There's a small handle. Turn it to the right.",
    "vi": "Có một cái van nhỏ. Cháu vặn sang phải nhé."
   },
   {
    "who": "Sơn",
    "en": "OK, I'm turning it now. It stopped!",
    "vi": "Vâng, cháu đang vặn đây. Nước ngừng rồi ạ!"
   },
   {
    "who": "Mr. Clark",
    "en": "Good job. Is anything else broken?",
    "vi": "Giỏi lắm. Còn gì hỏng nữa không?"
   },
   {
    "who": "Sơn",
    "en": "Yes, the light in the bathroom doesn't work.",
    "vi": "Dạ có, đèn phòng tắm không sáng ạ."
   },
   {
    "who": "Mr. Clark",
    "en": "OK, we'll check that, too.",
    "vi": "Được, chú sẽ cho kiểm tra luôn."
   },
   {
    "who": "Sơn",
    "en": "Thank you. Could you send someone to fix them today?",
    "vi": "Cháu cảm ơn chú. Hôm nay chú cho người tới sửa giúp cháu được không?"
   },
   {
    "who": "Mr. Clark",
    "en": "Yes, someone will be there this afternoon.",
    "vi": "Được, chiều nay sẽ có người tới."
   }
  ],
  "tip": "Báo hỏng theo ba bước: có vấn đề gì (“There's a problem with…”), bị sao (“It's leaking”), và nhờ sửa (“Could you…?”).",
  "words": [
   {
    "en": "sink",
    "ipa": "/sɪŋk/",
    "vi": "bồn rửa",
    "ex": "The sink is full.",
    "exVi": "Bồn rửa đầy rồi."
   },
   {
    "en": "leak",
    "ipa": "/liːk/",
    "vi": "rò rỉ",
    "ex": "The pipe is leaking.",
    "exVi": "Ống nước đang bị rò."
   },
   {
    "en": "fix",
    "ipa": "/fɪks/",
    "vi": "sửa",
    "ex": "Can you fix it?",
    "exVi": "Bạn sửa được không?"
   },
   {
    "en": "broken",
    "ipa": "/ˈbroʊkən/",
    "vi": "bị hỏng, bị vỡ",
    "ex": "The fan is broken.",
    "exVi": "Cái quạt bị hỏng."
   },
   {
    "en": "wrong",
    "ipa": "/rɔːŋ/",
    "vi": "sai, có vấn đề",
    "ex": "What's wrong?",
    "exVi": "Có chuyện gì vậy?"
   },
   {
    "en": "send",
    "ipa": "/send/",
    "vi": "gửi, cử",
    "ex": "Please send someone today.",
    "exVi": "Hôm nay cho người tới giúp nhé."
   }
  ],
  "speak": [
   {
    "en": "There's a problem with my sink.",
    "vi": "Bồn rửa của mình có vấn đề."
   },
   {
    "en": "Could you send someone to fix it?",
    "vi": "Bạn cho người tới sửa được không?"
   },
   {
    "en": "The fan is broken.",
    "vi": "Cái quạt bị hỏng."
   }
  ],
  "quiz": [
   {
    "q": "Bạn muốn báo máy lạnh có vấn đề.",
    "options": [
     "There's a problem with the air conditioner.",
     "The air conditioner has a question.",
     "There's a problem of me the air conditioner."
    ],
    "answer": 0,
    "why": "Mẫu câu là “There's a problem with” cộng đồ vật."
   },
   {
    "q": "“It's leaking” nghĩa là gì?",
    "options": [
     "Nó đang kêu",
     "Nó bị mất điện",
     "Nó đang rò nước"
    ],
    "answer": 2,
    "why": "“Leak” là rò rỉ."
   },
   {
    "q": "Câu nào nhờ lịch sự nhất?",
    "options": [
     "Fix it now.",
     "Could you fix it, please?",
     "You must fix it."
    ],
    "answer": 1,
    "why": "“Could you…?” lịch sự hơn câu mệnh lệnh."
   },
   {
    "q": "Cái đèn không sáng nữa. Câu nào sai?",
    "options": [
     "The light is broken.",
     "The light doesn't work.",
     "The light is wrong with."
    ],
    "answer": 2,
    "why": "Có thể nói “Something is wrong with the light”, không nói “The light is wrong with”."
   }
  ]
 },
 "o-cung-ban": {
  "goal": "Nói chuyện nhẹ nhàng với bạn cùng phòng về việc nhà và tiếng ồn.",
  "scene": "Nga và Kelly ở chung phòng. Nga có bài thi ngày mai.",
  "dialogue": [
   {
    "who": "Nga",
    "en": "Hey Kelly, can I ask you a favor?",
    "vi": "Kelly ơi, mình nhờ bạn một việc được không?"
   },
   {
    "who": "Kelly",
    "en": "Sure, what is it?",
    "vi": "Được, việc gì vậy?"
   },
   {
    "who": "Nga",
    "en": "Would you mind turning the music down? I have an exam tomorrow.",
    "vi": "Bạn vặn nhỏ nhạc giúp mình được không? Mai mình thi."
   },
   {
    "who": "Kelly",
    "en": "Oh, sorry! I didn't know.",
    "vi": "Ôi, xin lỗi! Mình không biết."
   },
   {
    "who": "Nga",
    "en": "No worries. It's my chemistry exam, and it's really hard.",
    "vi": "Không sao đâu. Mình thi môn hóa, khó lắm."
   },
   {
    "who": "Kelly",
    "en": "I'll use my headphones, then.",
    "vi": "Vậy mình dùng tai nghe nhé."
   },
   {
    "who": "Nga",
    "en": "Thanks, that really helps.",
    "vi": "Cảm ơn, vậy thì đỡ quá."
   },
   {
    "who": "Kelly",
    "en": "What time do you want to sleep?",
    "vi": "Mấy giờ bạn muốn đi ngủ?"
   },
   {
    "who": "Nga",
    "en": "Around eleven. Is that OK?",
    "vi": "Khoảng mười một giờ. Được không bạn?"
   },
   {
    "who": "Kelly",
    "en": "Sure. I'll turn off the big light at eleven.",
    "vi": "Được chứ. Mười một giờ mình tắt đèn lớn."
   },
   {
    "who": "Nga",
    "en": "Great. Do you need the desk tonight?",
    "vi": "Tuyệt. Tối nay bạn có cần dùng bàn không?"
   },
   {
    "who": "Kelly",
    "en": "No, you can use it. I'll read in bed.",
    "vi": "Không, bạn cứ dùng đi. Mình đọc sách trên giường."
   },
   {
    "who": "Nga",
    "en": "You're the best! And it's my turn to clean today, right?",
    "vi": "Bạn là nhất! Mà hôm nay tới lượt mình dọn phải không?"
   },
   {
    "who": "Kelly",
    "en": "Yes, but I can do it. You should study.",
    "vi": "Ừ, nhưng để mình làm cho. Bạn học đi."
   },
   {
    "who": "Nga",
    "en": "Thank you so much! I'll do it next time.",
    "vi": "Cảm ơn bạn nhiều! Lần sau mình làm."
   },
   {
    "who": "Kelly",
    "en": "Deal! Good luck tomorrow.",
    "vi": "Chốt vậy nhé! Mai thi tốt nha."
   }
  ],
  "tip": "“Would you mind” đi với động từ đuôi -ing. Đồng ý thì đáp “Not at all” hoặc “Sure”, vì câu hỏi có nghĩa là “bạn có phiền không”.",
  "words": [
   {
    "en": "favor",
    "ipa": "/ˈfeɪvɚ/",
    "vi": "việc nhờ giúp",
    "ex": "Can you do me a favor?",
    "exVi": "Bạn giúp mình một việc được không?"
   },
   {
    "en": "mind",
    "ipa": "/maɪnd/",
    "vi": "phiền, ngại",
    "ex": "Do you mind?",
    "exVi": "Bạn có phiền không?"
   },
   {
    "en": "turn down",
    "ipa": "/ˌtɝːn ˈdaʊn/",
    "vi": "vặn nhỏ",
    "ex": "Please turn down the TV.",
    "exVi": "Vặn nhỏ TV giúp mình nhé."
   },
   {
    "en": "turn",
    "ipa": "/tɝːn/",
    "vi": "lượt",
    "ex": "It's your turn.",
    "exVi": "Tới lượt bạn."
   },
   {
    "en": "clean",
    "ipa": "/kliːn/",
    "vi": "dọn dẹp, sạch",
    "ex": "I clean my room on Sunday.",
    "exVi": "Mình dọn phòng vào Chủ nhật."
   },
   {
    "en": "exam",
    "ipa": "/ɪɡˈzæm/",
    "vi": "bài thi",
    "ex": "Good luck on your exam!",
    "exVi": "Chúc bạn thi tốt!"
   }
  ],
  "speak": [
   {
    "en": "Can I ask you a favor?",
    "vi": "Mình nhờ bạn một việc được không?"
   },
   {
    "en": "Would you mind turning the music down?",
    "vi": "Bạn vặn nhỏ nhạc giúp mình được không?"
   },
   {
    "en": "It's my turn to clean.",
    "vi": "Tới lượt mình dọn."
   }
  ],
  "quiz": [
   {
    "q": "Điền vào chỗ trống: “Would you mind ___ the door?”",
    "options": [
     "close",
     "to close",
     "closing"
    ],
    "answer": 2,
    "why": "Sau “would you mind” là động từ thêm -ing."
   },
   {
    "q": "“Would you mind helping me?” Bạn đồng ý giúp, bạn đáp gì?",
    "options": [
     "Not at all.",
     "Yes, I mind.",
     "No, I can't."
    ],
    "answer": 0,
    "why": "Câu hỏi là “bạn có phiền không”, nên “Not at all” nghĩa là không phiền, mình giúp."
   },
   {
    "q": "“It's your turn” nghĩa là gì?",
    "options": [
     "Bạn rẽ ở đây",
     "Tới lượt bạn",
     "Bạn quay lại đi"
    ],
    "answer": 1,
    "why": "“Turn” ở đây là lượt."
   },
   {
    "q": "Bạn mình xin lỗi vì chuyện nhỏ. Bạn đáp gì?",
    "options": [
     "You're wrong.",
     "Yes, you are.",
     "No worries."
    ],
    "answer": 2,
    "why": "“No worries” nghĩa là không sao đâu."
   }
  ]
 },
 "noi-ve-so-thich": {
  "goal": "Nói về sở thích, hỏi thêm để cuộc trò chuyện kéo dài.",
  "scene": "Đạt và Olivia ngồi cạnh nhau trên xe đi dã ngoại của trường.",
  "dialogue": [
   {
    "who": "Olivia",
    "en": "What do you do in your free time?",
    "vi": "Lúc rảnh bạn hay làm gì?"
   },
   {
    "who": "Đạt",
    "en": "I'm really into photography. I take photos every weekend.",
    "vi": "Mình rất mê chụp ảnh. Cuối tuần nào mình cũng đi chụp."
   },
   {
    "who": "Olivia",
    "en": "Cool! What kind of photos do you take?",
    "vi": "Hay quá! Bạn chụp thể loại gì?"
   },
   {
    "who": "Đạt",
    "en": "Mostly street photos. What about you?",
    "vi": "Chủ yếu là ảnh đường phố. Còn bạn?"
   },
   {
    "who": "Olivia",
    "en": "I enjoy baking. It helps me relax after a long week.",
    "vi": "Mình thích làm bánh. Nó giúp mình thư giãn sau một tuần dài."
   },
   {
    "who": "Đạt",
    "en": "How did you get into it?",
    "vi": "Sao bạn lại thích làm bánh vậy?"
   },
   {
    "who": "Olivia",
    "en": "My grandmother taught me when I was a kid.",
    "vi": "Hồi nhỏ bà mình dạy mình."
   },
   {
    "who": "Đạt",
    "en": "That's sweet. What do you like to bake most?",
    "vi": "Dễ thương quá. Bạn thích làm bánh gì nhất?"
   },
   {
    "who": "Olivia",
    "en": "Probably banana bread. It's easy and it smells amazing.",
    "vi": "Chắc là bánh mì chuối. Dễ làm mà thơm lắm."
   },
   {
    "who": "Đạt",
    "en": "I've never baked anything in my life!",
    "vi": "Cả đời mình chưa làm bánh bao giờ!"
   },
   {
    "who": "Olivia",
    "en": "Really? You should try it. It's a lot of fun.",
    "vi": "Thật à? Bạn nên thử đi. Vui lắm."
   },
   {
    "who": "Đạt",
    "en": "Maybe you could teach me one day.",
    "vi": "Có khi hôm nào bạn dạy mình nhé."
   },
   {
    "who": "Olivia",
    "en": "Sure, if you teach me how to take better photos.",
    "vi": "Được, nếu bạn dạy mình chụp ảnh đẹp hơn."
   },
   {
    "who": "Đạt",
    "en": "Deal! Do you have a camera?",
    "vi": "Chốt! Bạn có máy ảnh không?"
   },
   {
    "who": "Olivia",
    "en": "No, I just use my phone. Is that OK?",
    "vi": "Không, mình chỉ dùng điện thoại. Được không?"
   },
   {
    "who": "Đạt",
    "en": "Of course. A good photo starts with a good eye.",
    "vi": "Được chứ. Ảnh đẹp bắt đầu từ con mắt tinh."
   }
  ],
  "tip": "Muốn nói chuyện lâu hơn, hãy hỏi thêm “What kind of…?” hoặc “How did you get into it?” thay vì chỉ nói “Me too”.",
  "words": [
   {
    "en": "be into",
    "ipa": "/bi ˈɪntuː/",
    "vi": "mê, rất thích",
    "ex": "I'm into music.",
    "exVi": "Mình mê âm nhạc."
   },
   {
    "en": "enjoy",
    "ipa": "/ɪnˈdʒɔɪ/",
    "vi": "thích, tận hưởng",
    "ex": "I enjoy cooking.",
    "exVi": "Mình thích nấu ăn."
   },
   {
    "en": "free time",
    "ipa": "/ˌfriː ˈtaɪm/",
    "vi": "thời gian rảnh",
    "ex": "I read in my free time.",
    "exVi": "Lúc rảnh mình đọc sách."
   },
   {
    "en": "mostly",
    "ipa": "/ˈmoʊstli/",
    "vi": "chủ yếu",
    "ex": "I mostly listen to pop.",
    "exVi": "Mình chủ yếu nghe nhạc pop."
   },
   {
    "en": "relax",
    "ipa": "/rɪˈlæks/",
    "vi": "thư giãn",
    "ex": "Music helps me relax.",
    "exVi": "Âm nhạc giúp mình thư giãn."
   },
   {
    "en": "kind",
    "ipa": "/kaɪnd/",
    "vi": "loại",
    "ex": "What kind of music do you like?",
    "exVi": "Bạn thích thể loại nhạc nào?"
   }
  ],
  "speak": [
   {
    "en": "What do you do in your free time?",
    "vi": "Lúc rảnh bạn hay làm gì?"
   },
   {
    "en": "I'm really into photography.",
    "vi": "Mình rất mê chụp ảnh."
   },
   {
    "en": "How did you get into it?",
    "vi": "Sao bạn lại thích việc đó?"
   }
  ],
  "quiz": [
   {
    "q": "Điền vào chỗ trống: “I enjoy ___ books.”",
    "options": [
     "read",
     "to read",
     "reading"
    ],
    "answer": 2,
    "why": "Sau “enjoy” là động từ thêm -ing."
   },
   {
    "q": "“I'm into hiking” nghĩa là gì?",
    "options": [
     "Mình đang đi vào núi",
     "Mình mê đi bộ đường dài",
     "Mình bị lạc khi leo núi"
    ],
    "answer": 1,
    "why": "“Be into something” là rất thích điều đó."
   },
   {
    "q": "Bạn mình nói “I love music.” Câu nào giúp trò chuyện tiếp?",
    "options": [
     "What kind of music do you like?",
     "OK.",
     "I know."
    ],
    "answer": 0,
    "why": "Hỏi thêm chi tiết giúp người kia có điều để kể."
   },
   {
    "q": "“How did you get into it?” hỏi điều gì?",
    "options": [
     "Bạn vào đó bằng cửa nào",
     "Bạn làm việc đó khi nào",
     "Bạn bắt đầu thích nó như thế nào"
    ],
    "answer": 2,
    "why": "“Get into” ở đây là bắt đầu quan tâm, yêu thích."
   }
  ]
 },
 "ru-di-choi": {
  "goal": "Rủ bạn đi chơi, nhận lời và chốt giờ giấc.",
  "scene": "Chiều thứ Sáu, Kiên nhắn rủ Zoe đi chơi cuối tuần.",
  "dialogue": [
   {
    "who": "Kiên",
    "en": "Are you doing anything on Saturday?",
    "vi": "Thứ Bảy bạn có làm gì không?"
   },
   {
    "who": "Zoe",
    "en": "Not really. Why?",
    "vi": "Cũng không. Sao vậy?"
   },
   {
    "who": "Kiên",
    "en": "Do you want to check out the night market?",
    "vi": "Bạn muốn đi thử chợ đêm không?"
   },
   {
    "who": "Zoe",
    "en": "I'd love to! What time should we meet?",
    "vi": "Thích quá! Mấy giờ mình gặp nhau?"
   },
   {
    "who": "Kiên",
    "en": "How about six thirty, in front of the cinema?",
    "vi": "Sáu rưỡi, trước rạp chiếu phim nhé?"
   },
   {
    "who": "Zoe",
    "en": "Works for me. Should I bring anything?",
    "vi": "Được đấy. Mình có cần mang gì không?"
   },
   {
    "who": "Kiên",
    "en": "No, there's plenty of food there. Do you like seafood?",
    "vi": "Không cần, ở đó nhiều đồ ăn lắm. Bạn thích hải sản không?"
   },
   {
    "who": "Zoe",
    "en": "I love it! Is anyone else coming?",
    "vi": "Mình mê luôn! Có ai đi nữa không?"
   },
   {
    "who": "Kiên",
    "en": "Yes, my cousin Linh might join us.",
    "vi": "Có, chị họ mình là Linh có thể sẽ đi cùng."
   },
   {
    "who": "Zoe",
    "en": "Great, the more the merrier. How are we getting there?",
    "vi": "Tuyệt, càng đông càng vui. Mình đi bằng gì?"
   },
   {
    "who": "Kiên",
    "en": "We can walk. It's only ten minutes from the cinema.",
    "vi": "Đi bộ được. Từ rạp tới đó chỉ mười phút."
   },
   {
    "who": "Zoe",
    "en": "What if it rains?",
    "vi": "Lỡ trời mưa thì sao?"
   },
   {
    "who": "Kiên",
    "en": "Then we can go to the food court instead.",
    "vi": "Vậy thì mình đổi sang khu ẩm thực trong nhà."
   },
   {
    "who": "Zoe",
    "en": "Good plan. So I really don't need to bring anything?",
    "vi": "Kế hoạch ổn đó. Vậy mình không cần mang gì thật à?"
   },
   {
    "who": "Kiên",
    "en": "Just bring your appetite!",
    "vi": "Chỉ cần mang cái bụng đói thôi!"
   },
   {
    "who": "Zoe",
    "en": "Ha ha, that's easy. See you on Saturday!",
    "vi": "Ha ha, dễ thôi. Hẹn thứ Bảy gặp!"
   }
  ],
  "tip": "Hỏi “Are you doing anything on Saturday?” trước rồi mới rủ. Cách này tự nhiên và giúp người kia dễ trả lời.",
  "words": [
   {
    "en": "check out",
    "ipa": "/ˌtʃek ˈaʊt/",
    "vi": "đi xem thử, tìm hiểu",
    "ex": "Let's check out that cafe.",
    "exVi": "Mình ghé thử quán đó đi."
   },
   {
    "en": "night market",
    "ipa": "/ˈnaɪt ˌmɑːrkɪt/",
    "vi": "chợ đêm",
    "ex": "The night market opens at six.",
    "exVi": "Chợ đêm mở lúc sáu giờ."
   },
   {
    "en": "in front of",
    "ipa": "/ɪn ˈfrʌnt əv/",
    "vi": "phía trước",
    "ex": "Wait in front of the school.",
    "exVi": "Đợi trước cổng trường nhé."
   },
   {
    "en": "bring",
    "ipa": "/brɪŋ/",
    "vi": "mang theo",
    "ex": "Bring your friends!",
    "exVi": "Rủ bạn bè đi cùng nhé!"
   },
   {
    "en": "work for",
    "ipa": "/ˈwɝːk fɚ/",
    "vi": "tiện, phù hợp với",
    "ex": "Does Sunday work for you?",
    "exVi": "Chủ nhật có tiện cho bạn không?"
   },
   {
    "en": "appetite",
    "ipa": "/ˈæpɪtaɪt/",
    "vi": "sự thèm ăn",
    "ex": "I have a big appetite today.",
    "exVi": "Hôm nay mình thèm ăn lắm."
   }
  ],
  "speak": [
   {
    "en": "Are you doing anything on Saturday?",
    "vi": "Thứ Bảy bạn có làm gì không?"
   },
   {
    "en": "I'd love to!",
    "vi": "Mình rất muốn đi!"
   },
   {
    "en": "What time should we meet?",
    "vi": "Mấy giờ mình gặp nhau?"
   }
  ],
  "quiz": [
   {
    "q": "Bạn được rủ và rất muốn đi.",
    "options": [
     "I love.",
     "I'd love to!",
     "I like to it."
    ],
    "answer": 1,
    "why": "“I'd love to” là cách nhận lời nhiệt tình."
   },
   {
    "q": "“Works for me” nghĩa là gì?",
    "options": [
     "Người đó làm việc cho mình",
     "Mình phải đi làm",
     "Mình thấy tiện, đồng ý"
    ],
    "answer": 2,
    "why": "Dùng để đồng ý với giờ giấc hay kế hoạch."
   },
   {
    "q": "Câu nào hỏi xem bạn mình cuối tuần có rảnh không?",
    "options": [
     "Are you doing anything this weekend?",
     "What did you do last weekend?",
     "Do you like weekends?"
    ],
    "answer": 0,
    "why": "Hiện tại tiếp diễn dùng để nói về kế hoạch sắp tới."
   },
   {
    "q": "“In front of the cinema” là ở đâu?",
    "options": [
     "Bên trong rạp",
     "Phía trước rạp",
     "Đối diện, bên kia đường"
    ],
    "answer": 1,
    "why": "“In front of” là phía trước. Bên kia đường là “across from”."
   }
  ]
 },
 "tu-choi-lich-su": {
  "goal": "Từ chối lời rủ mà vẫn giữ thiện cảm và hẹn dịp khác.",
  "scene": "Ryan rủ My đi xem ca nhạc nhưng My đã có hẹn.",
  "dialogue": [
   {
    "who": "Ryan",
    "en": "We're going to a concert tonight. Do you want to come?",
    "vi": "Tối nay bọn mình đi xem ca nhạc. Bạn đi cùng không?"
   },
   {
    "who": "My",
    "en": "I'd love to, but I can't. I already have plans.",
    "vi": "Mình muốn đi lắm nhưng không được. Mình có hẹn mất rồi."
   },
   {
    "who": "Ryan",
    "en": "Oh, that's too bad.",
    "vi": "Ôi, tiếc quá."
   },
   {
    "who": "My",
    "en": "I'm having dinner with my parents.",
    "vi": "Mình ăn tối với bố mẹ."
   },
   {
    "who": "Ryan",
    "en": "That sounds nice. Is it a special day?",
    "vi": "Hay quá. Có dịp gì đặc biệt à?"
   },
   {
    "who": "My",
    "en": "Yes, it's my dad's birthday.",
    "vi": "Ừ, sinh nhật bố mình."
   },
   {
    "who": "Ryan",
    "en": "Oh, happy birthday to him! Where are you eating?",
    "vi": "Ồ, chúc mừng sinh nhật bác nhé! Nhà bạn ăn ở đâu?"
   },
   {
    "who": "My",
    "en": "At his favorite restaurant. I booked a table last week.",
    "vi": "Ở nhà hàng bố mình thích nhất. Mình đặt bàn từ tuần trước rồi."
   },
   {
    "who": "Ryan",
    "en": "He's going to love that.",
    "vi": "Bác sẽ thích lắm đó."
   },
   {
    "who": "My",
    "en": "I hope so. I feel bad about missing the concert, though.",
    "vi": "Mong là vậy. Nhưng lỡ buổi ca nhạc mình cũng tiếc."
   },
   {
    "who": "Ryan",
    "en": "Don't feel bad. There will be other concerts.",
    "vi": "Đừng áy náy. Còn nhiều buổi khác mà."
   },
   {
    "who": "My",
    "en": "You're right. I just don't see them very often.",
    "vi": "Bạn nói đúng. Chỉ là mình không hay được gặp bố mẹ."
   },
   {
    "who": "Ryan",
    "en": "No problem. Family first!",
    "vi": "Không sao. Gia đình là trên hết!"
   },
   {
    "who": "My",
    "en": "Thanks for inviting me, though. Can I take a rain check?",
    "vi": "Dù sao cũng cảm ơn bạn đã rủ. Cho mình hẹn dịp khác nhé?"
   },
   {
    "who": "Ryan",
    "en": "Of course. Maybe next weekend.",
    "vi": "Tất nhiên rồi. Có thể cuối tuần sau."
   },
   {
    "who": "My",
    "en": "Perfect. Have fun tonight, and send me some videos!",
    "vi": "Tuyệt. Tối nay chơi vui nhé, nhớ gửi video cho mình!"
   }
  ],
  "tip": "Công thức dễ nhớ: “I'd love to, but” cộng lý do ngắn, rồi cảm ơn. Không cần giải thích dài.",
  "words": [
   {
    "en": "already",
    "ipa": "/ɔːlˈredi/",
    "vi": "đã, rồi",
    "ex": "I already ate.",
    "exVi": "Mình ăn rồi."
   },
   {
    "en": "plan",
    "ipa": "/plæn/",
    "vi": "kế hoạch, cuộc hẹn",
    "ex": "Do you have plans tonight?",
    "exVi": "Tối nay bạn có hẹn gì không?"
   },
   {
    "en": "invite",
    "ipa": "/ɪnˈvaɪt/",
    "vi": "mời",
    "ex": "Thanks for inviting me.",
    "exVi": "Cảm ơn bạn đã mời mình."
   },
   {
    "en": "rain check",
    "ipa": "/ˈreɪn tʃek/",
    "vi": "lời hẹn dịp khác (Mỹ)",
    "ex": "Can I take a rain check?",
    "exVi": "Cho mình hẹn dịp khác nhé?"
   },
   {
    "en": "maybe",
    "ipa": "/ˈmeɪbi/",
    "vi": "có lẽ",
    "ex": "Maybe next time.",
    "exVi": "Có lẽ để lần sau."
   },
   {
    "en": "too bad",
    "ipa": "/ˌtuː ˈbæd/",
    "vi": "tiếc quá",
    "ex": "You can't come? That's too bad.",
    "exVi": "Bạn không đến được à? Tiếc quá."
   }
  ],
  "speak": [
   {
    "en": "I'd love to, but I can't.",
    "vi": "Mình muốn lắm nhưng không được."
   },
   {
    "en": "I already have plans.",
    "vi": "Mình có hẹn mất rồi."
   },
   {
    "en": "Thanks for inviting me.",
    "vi": "Cảm ơn bạn đã rủ mình."
   }
  ],
  "quiz": [
   {
    "q": "Câu từ chối nào lịch sự nhất?",
    "options": [
     "No, I don't want.",
     "I'd love to, but I can't.",
     "I refuse you."
    ],
    "answer": 1,
    "why": "“I'd love to, but…” cho thấy bạn vẫn quý lời mời."
   },
   {
    "q": "“Can I take a rain check?” nghĩa là gì?",
    "options": [
     "Cho mình hẹn dịp khác nhé?",
     "Trời có mưa không?",
     "Mình trả bằng séc được không?"
    ],
    "answer": 0,
    "why": "Đây là cách nói kiểu Mỹ để xin dời lời mời sang dịp khác."
   },
   {
    "q": "Điền vào chỗ trống: “Thanks for ___ me.”",
    "options": [
     "invite",
     "to invite",
     "inviting"
    ],
    "answer": 2,
    "why": "Sau giới từ “for” là động từ thêm -ing."
   },
   {
    "q": "Bạn mình không đi được. Bạn tỏ ý tiếc thế nào?",
    "options": [
     "You're too bad.",
     "That's too bad.",
     "It's very bad you."
    ],
    "answer": 1,
    "why": "“That's too bad” là tiếc quá. “You're too bad” lại thành chê người đó."
   }
  ]
 },
 "ban-ve-phim": {
  "goal": "Nêu ý kiến về một bộ phim, đồng ý và không đồng ý lịch sự.",
  "scene": "Vừa ra khỏi rạp, Phương và Jake nói về bộ phim.",
  "dialogue": [
   {
    "who": "Jake",
    "en": "So, what did you think of the movie?",
    "vi": "Bạn thấy phim thế nào?"
   },
   {
    "who": "Phương",
    "en": "I really liked it. The ending surprised me.",
    "vi": "Mình rất thích. Cái kết làm mình bất ngờ."
   },
   {
    "who": "Jake",
    "en": "Really? I thought it was a bit slow.",
    "vi": "Thật à? Mình thấy phim hơi chậm."
   },
   {
    "who": "Phương",
    "en": "I see your point, but the acting was amazing.",
    "vi": "Mình hiểu ý bạn, nhưng diễn xuất tuyệt vời mà."
   },
   {
    "who": "Jake",
    "en": "I agree with that. The main actor was great.",
    "vi": "Cái đó thì mình đồng ý. Nam chính diễn hay thật."
   },
   {
    "who": "Phương",
    "en": "He really was. I cried when he said goodbye to his son.",
    "vi": "Hay thật. Mình đã khóc lúc anh ấy chia tay con trai."
   },
   {
    "who": "Jake",
    "en": "That was my favorite scene, too.",
    "vi": "Mình cũng thích cảnh đó nhất."
   },
   {
    "who": "Phương",
    "en": "What didn't you like about it?",
    "vi": "Vậy bạn không thích điểm nào?"
   },
   {
    "who": "Jake",
    "en": "The first half was too long. I almost fell asleep.",
    "vi": "Nửa đầu dài quá. Mình suýt ngủ gật."
   },
   {
    "who": "Phương",
    "en": "Fair enough. But it helped me understand the characters.",
    "vi": "Cũng có lý. Nhưng nhờ vậy mình hiểu các nhân vật hơn."
   },
   {
    "who": "Jake",
    "en": "Hmm, I didn't think of it that way.",
    "vi": "Ừm, mình chưa nghĩ theo hướng đó."
   },
   {
    "who": "Phương",
    "en": "And the music was beautiful, don't you think?",
    "vi": "Mà nhạc phim cũng hay, bạn thấy không?"
   },
   {
    "who": "Jake",
    "en": "Definitely. I want to find that last song.",
    "vi": "Chắc chắn rồi. Mình muốn tìm bài hát cuối phim."
   },
   {
    "who": "Phương",
    "en": "Would you watch it again?",
    "vi": "Bạn có xem lại không?"
   },
   {
    "who": "Jake",
    "en": "Probably not, but I'd recommend it to a friend.",
    "vi": "Chắc là không, nhưng mình sẽ giới thiệu cho bạn bè."
   },
   {
    "who": "Phương",
    "en": "Same here. Next time, you choose the movie.",
    "vi": "Mình cũng vậy. Lần sau bạn chọn phim nhé."
   }
  ],
  "tip": "Khi không đồng ý, hãy mở đầu bằng “I see your point, but…”. Câu này cho thấy bạn đã lắng nghe.",
  "words": [
   {
    "en": "ending",
    "ipa": "/ˈendɪŋ/",
    "vi": "cái kết",
    "ex": "I love the ending.",
    "exVi": "Mình thích cái kết."
   },
   {
    "en": "surprise",
    "ipa": "/sɚˈpraɪz/",
    "vi": "làm bất ngờ",
    "ex": "The news surprised me.",
    "exVi": "Tin đó làm mình bất ngờ."
   },
   {
    "en": "acting",
    "ipa": "/ˈæktɪŋ/",
    "vi": "diễn xuất",
    "ex": "The acting was good.",
    "exVi": "Diễn xuất tốt."
   },
   {
    "en": "agree",
    "ipa": "/əˈɡriː/",
    "vi": "đồng ý",
    "ex": "I agree with you.",
    "exVi": "Mình đồng ý với bạn."
   },
   {
    "en": "amazing",
    "ipa": "/əˈmeɪzɪŋ/",
    "vi": "tuyệt vời",
    "ex": "The view is amazing.",
    "exVi": "Cảnh đẹp tuyệt vời."
   },
   {
    "en": "probably",
    "ipa": "/ˈprɑːbəbli/",
    "vi": "có lẽ, chắc là",
    "ex": "I'll probably stay home.",
    "exVi": "Chắc là mình ở nhà."
   }
  ],
  "speak": [
   {
    "en": "What did you think of the movie?",
    "vi": "Bạn thấy phim thế nào?"
   },
   {
    "en": "I thought it was a bit slow.",
    "vi": "Mình thấy phim hơi chậm."
   },
   {
    "en": "I see your point, but I liked it.",
    "vi": "Mình hiểu ý bạn, nhưng mình thích phim đó."
   }
  ],
  "quiz": [
   {
    "q": "Bạn muốn hỏi ý kiến về bộ phim vừa xem.",
    "options": [
     "How do you think the movie?",
     "What did you think of the movie?",
     "What do you thinking movie?"
    ],
    "answer": 1,
    "why": "Hỏi ý kiến dùng “What … think of”, không dùng “How”."
   },
   {
    "q": "Câu nào đúng?",
    "options": [
     "I'm agree with you.",
     "I agreeing you.",
     "I agree with you."
    ],
    "answer": 2,
    "why": "“Agree” là động từ, không cần “am”."
   },
   {
    "q": "Bạn không đồng ý nhưng muốn nói lịch sự.",
    "options": [
     "I see your point, but I don't agree.",
     "You're wrong.",
     "That's a stupid idea."
    ],
    "answer": 0,
    "why": "Công nhận ý người kia trước rồi mới nêu ý mình."
   },
   {
    "q": "“Probably not” nghĩa là gì?",
    "options": [
     "Chắc chắn không",
     "Chắc là không",
     "Tất nhiên có"
    ],
    "answer": 1,
    "why": "“Probably” là có lẽ, chưa chắc hoàn toàn."
   }
  ]
 },
 "noi-minh-bi-om": {
  "goal": "Nói mình không khỏe, xin nghỉ và đáp lại lời hỏi thăm.",
  "scene": "Sáng nay Trung thấy mệt và gọi cho Grace, bạn cùng nhóm.",
  "dialogue": [
   {
    "who": "Trung",
    "en": "Hi Grace. I don't think I can come today.",
    "vi": "Chào Grace. Chắc hôm nay mình không tới được."
   },
   {
    "who": "Grace",
    "en": "Why? What's the matter?",
    "vi": "Sao vậy? Bạn bị sao?"
   },
   {
    "who": "Trung",
    "en": "I don't feel well. I think I have a cold.",
    "vi": "Mình thấy không khỏe. Chắc mình bị cảm."
   },
   {
    "who": "Grace",
    "en": "Oh no. Do you have a fever?",
    "vi": "Ôi. Bạn có sốt không?"
   },
   {
    "who": "Trung",
    "en": "I'm not sure. I just feel really weak.",
    "vi": "Mình không chắc. Mình chỉ thấy rất yếu."
   },
   {
    "who": "Grace",
    "en": "When did it start?",
    "vi": "Bạn bị từ khi nào?"
   },
   {
    "who": "Trung",
    "en": "Last night. I couldn't sleep at all.",
    "vi": "Từ tối qua. Mình không ngủ được chút nào."
   },
   {
    "who": "Grace",
    "en": "That's awful. Is anyone at home with you?",
    "vi": "Khổ thân. Có ai ở nhà với bạn không?"
   },
   {
    "who": "Trung",
    "en": "Yes, my brother is here. He's making me some soup.",
    "vi": "Có, anh mình ở nhà. Anh ấy đang nấu súp cho mình."
   },
   {
    "who": "Grace",
    "en": "Good. If you don't get better, please see a doctor.",
    "vi": "Vậy thì tốt. Nếu không đỡ thì bạn đi khám nhé."
   },
   {
    "who": "Trung",
    "en": "I will. I'm sorry about the group meeting.",
    "vi": "Mình sẽ đi. Xin lỗi vì buổi họp nhóm nhé."
   },
   {
    "who": "Grace",
    "en": "Don't be. Your health comes first.",
    "vi": "Đừng ngại. Sức khỏe là trên hết."
   },
   {
    "who": "Trung",
    "en": "Could you send me the notes later?",
    "vi": "Lát nữa bạn gửi mình ghi chú được không?"
   },
   {
    "who": "Grace",
    "en": "Of course. Get some rest, and I'll tell the others.",
    "vi": "Được chứ. Bạn nghỉ ngơi đi, mình sẽ báo mọi người."
   },
   {
    "who": "Trung",
    "en": "Thanks. I hope I'll feel better tomorrow.",
    "vi": "Cảm ơn bạn. Hy vọng mai mình đỡ hơn."
   },
   {
    "who": "Grace",
    "en": "I hope so, too. Get well soon!",
    "vi": "Mình cũng mong vậy. Mau khỏe nhé!"
   }
  ],
  "tip": "Chúc người ốm mau khỏe bằng “Get well soon!” hoặc “I hope you feel better soon”.",
  "words": [
   {
    "en": "feel",
    "ipa": "/fiːl/",
    "vi": "cảm thấy",
    "ex": "I feel tired.",
    "exVi": "Mình thấy mệt."
   },
   {
    "en": "cold",
    "ipa": "/koʊld/",
    "vi": "cảm lạnh",
    "ex": "I have a cold.",
    "exVi": "Mình bị cảm."
   },
   {
    "en": "fever",
    "ipa": "/ˈfiːvɚ/",
    "vi": "sốt",
    "ex": "She has a fever.",
    "exVi": "Bạn ấy bị sốt."
   },
   {
    "en": "weak",
    "ipa": "/wiːk/",
    "vi": "yếu",
    "ex": "I feel weak today.",
    "exVi": "Hôm nay mình thấy yếu người."
   },
   {
    "en": "better",
    "ipa": "/ˈbetɚ/",
    "vi": "tốt hơn, đỡ hơn",
    "ex": "I feel better now.",
    "exVi": "Giờ mình đỡ hơn rồi."
   },
   {
    "en": "hope",
    "ipa": "/hoʊp/",
    "vi": "hy vọng",
    "ex": "I hope you're OK.",
    "exVi": "Mong là bạn ổn."
   }
  ],
  "speak": [
   {
    "en": "I don't feel well.",
    "vi": "Mình thấy không khỏe."
   },
   {
    "en": "I think I have a cold.",
    "vi": "Chắc mình bị cảm."
   },
   {
    "en": "I hope you feel better soon.",
    "vi": "Mong bạn sớm đỡ hơn."
   }
  ],
  "quiz": [
   {
    "q": "“What's the matter?” hỏi điều gì?",
    "options": [
     "Việc này quan trọng không",
     "Có chuyện gì, bị sao vậy",
     "Bạn làm bằng gì"
    ],
    "answer": 1,
    "why": "Đây là câu hỏi thăm khi thấy ai đó không ổn."
   },
   {
    "q": "Nói “Mình bị cảm.”",
    "options": [
     "I am cold.",
     "I have cold weather.",
     "I have a cold."
    ],
    "answer": 2,
    "why": "“I am cold” nghĩa là mình thấy lạnh."
   },
   {
    "q": "Bạn mình đang ốm. Bạn nói gì?",
    "options": [
     "Get well soon!",
     "Good job!",
     "Congratulations!"
    ],
    "answer": 0,
    "why": "“Get well soon” là chúc mau khỏe."
   },
   {
    "q": "Điền vào chỗ trống: “I hope I'll feel ___ tomorrow.”",
    "options": [
     "good more",
     "better",
     "best than"
    ],
    "answer": 1,
    "why": "“Better” là dạng so sánh hơn, nghĩa là đỡ hơn."
   }
  ]
 },
 "dat-lich-kham": {
  "goal": "Gọi điện đặt lịch khám và đổi giờ khi cần.",
  "scene": "Thu gọi tới phòng khám để hẹn bác sĩ.",
  "dialogue": [
   {
    "who": "Receptionist",
    "en": "City Clinic. How can I help you?",
    "vi": "Phòng khám City xin nghe. Tôi giúp gì được ạ?"
   },
   {
    "who": "Thu",
    "en": "I'd like to make an appointment with a doctor.",
    "vi": "Tôi muốn đặt lịch khám với bác sĩ."
   },
   {
    "who": "Receptionist",
    "en": "Is it urgent?",
    "vi": "Có gấp không ạ?"
   },
   {
    "who": "Thu",
    "en": "No, but I'd like to come this week if possible.",
    "vi": "Không, nhưng nếu được tôi muốn khám trong tuần này."
   },
   {
    "who": "Receptionist",
    "en": "We have Thursday at nine or Friday at two.",
    "vi": "Còn chín giờ thứ Năm hoặc hai giờ chiều thứ Sáu ạ."
   },
   {
    "who": "Thu",
    "en": "Friday at two, please.",
    "vi": "Cho tôi hai giờ chiều thứ Sáu."
   },
   {
    "who": "Receptionist",
    "en": "All right. Can I have your full name?",
    "vi": "Vâng. Cho tôi xin họ tên đầy đủ ạ."
   },
   {
    "who": "Thu",
    "en": "Yes, it's Nguyen Minh Thu.",
    "vi": "Vâng, tôi là Nguyễn Minh Thu."
   },
   {
    "who": "Receptionist",
    "en": "Is this your first visit here?",
    "vi": "Đây là lần đầu chị tới khám ạ?"
   },
   {
    "who": "Thu",
    "en": "Yes, it is. Do I need to bring anything?",
    "vi": "Vâng. Tôi có cần mang gì không?"
   },
   {
    "who": "Receptionist",
    "en": "Please bring your ID card and your insurance card.",
    "vi": "Chị mang căn cước và thẻ bảo hiểm nhé."
   },
   {
    "who": "Thu",
    "en": "OK. How early should I arrive?",
    "vi": "Vâng. Tôi nên tới sớm bao lâu?"
   },
   {
    "who": "Receptionist",
    "en": "About fifteen minutes early. There's a form to fill out.",
    "vi": "Khoảng mười lăm phút ạ. Chị cần điền một tờ khai."
   },
   {
    "who": "Thu",
    "en": "What should I do if I can't come?",
    "vi": "Nếu tôi không tới được thì sao ạ?"
   },
   {
    "who": "Receptionist",
    "en": "Just call us one day before, and we'll change the time.",
    "vi": "Chị gọi trước một ngày, chúng tôi sẽ đổi giờ ạ."
   },
   {
    "who": "Thu",
    "en": "That's great. Thank you for your help.",
    "vi": "Vậy thì tốt quá. Cảm ơn bạn đã giúp."
   }
  ],
  "tip": "Lịch hẹn với bác sĩ là “appointment”. “Date” cũng là hẹn, nhưng thường là hẹn hò.",
  "words": [
   {
    "en": "appointment",
    "ipa": "/əˈpɔɪntmənt/",
    "vi": "lịch hẹn",
    "ex": "I have an appointment at ten.",
    "exVi": "Tôi có lịch hẹn lúc mười giờ."
   },
   {
    "en": "clinic",
    "ipa": "/ˈklɪnɪk/",
    "vi": "phòng khám",
    "ex": "The clinic opens at eight.",
    "exVi": "Phòng khám mở cửa lúc tám giờ."
   },
   {
    "en": "urgent",
    "ipa": "/ˈɝːdʒənt/",
    "vi": "gấp, khẩn",
    "ex": "It's not urgent.",
    "exVi": "Việc này không gấp."
   },
   {
    "en": "if possible",
    "ipa": "/ɪf ˈpɑːsəbl/",
    "vi": "nếu có thể",
    "ex": "Come early, if possible.",
    "exVi": "Nếu được thì đến sớm nhé."
   },
   {
    "en": "full name",
    "ipa": "/ˌfʊl ˈneɪm/",
    "vi": "họ tên đầy đủ",
    "ex": "Please write your full name.",
    "exVi": "Vui lòng viết họ tên đầy đủ."
   },
   {
    "en": "cancel",
    "ipa": "/ˈkænsl/",
    "vi": "hủy",
    "ex": "I need to cancel my appointment.",
    "exVi": "Tôi cần hủy lịch hẹn."
   }
  ],
  "speak": [
   {
    "en": "I'd like to make an appointment.",
    "vi": "Tôi muốn đặt lịch hẹn."
   },
   {
    "en": "It's not urgent.",
    "vi": "Việc này không gấp."
   },
   {
    "en": "Can I change my appointment?",
    "vi": "Tôi đổi lịch hẹn được không?"
   }
  ],
  "quiz": [
   {
    "q": "Bạn muốn đặt lịch khám.",
    "options": [
     "I'd like to make a date with a doctor.",
     "I'd like to make an appointment.",
     "I want a doctor's meeting room."
    ],
    "answer": 1,
    "why": "Lịch khám là “appointment”. “Date” dễ hiểu thành hẹn hò."
   },
   {
    "q": "“Is it urgent?” hỏi điều gì?",
    "options": [
     "Có đắt không",
     "Có xa không",
     "Có gấp không"
    ],
    "answer": 2,
    "why": "“Urgent” là khẩn cấp, cần làm ngay."
   },
   {
    "q": "Bạn không tới được nữa và muốn hủy.",
    "options": [
     "I need to cancel my appointment.",
     "I need to close my appointment.",
     "I need to finish my appointment."
    ],
    "answer": 0,
    "why": "Hủy lịch hẹn dùng “cancel”."
   },
   {
    "q": "Điền vào chỗ trống: “I'd like to come today, if ___.”",
    "options": [
     "possibly",
     "possible",
     "can"
    ],
    "answer": 1,
    "why": "Cụm cố định là “if possible”, nghĩa là nếu có thể."
   }
  ]
 },
 "ta-trieu-chung": {
  "goal": "Tả triệu chứng, thời gian bị và trả lời câu hỏi của bác sĩ.",
  "scene": "Toàn đi khám vì đau họng mấy ngày nay.",
  "dialogue": [
   {
    "who": "Doctor",
    "en": "What brings you in today?",
    "vi": "Hôm nay bạn tới khám vì vấn đề gì?"
   },
   {
    "who": "Toàn",
    "en": "I have a sore throat and a headache.",
    "vi": "Tôi bị đau họng và đau đầu."
   },
   {
    "who": "Doctor",
    "en": "How long have you had them?",
    "vi": "Bạn bị bao lâu rồi?"
   },
   {
    "who": "Toàn",
    "en": "For three days. It hurts when I swallow.",
    "vi": "Ba ngày rồi. Nuốt thì đau ạ."
   },
   {
    "who": "Doctor",
    "en": "Do you have a cough?",
    "vi": "Bạn có ho không?"
   },
   {
    "who": "Toàn",
    "en": "A little, mostly at night.",
    "vi": "Hơi ho, chủ yếu vào ban đêm."
   },
   {
    "who": "Doctor",
    "en": "Do you have a fever?",
    "vi": "Bạn có sốt không?"
   },
   {
    "who": "Toàn",
    "en": "I had one yesterday, but not today.",
    "vi": "Hôm qua tôi có sốt, nhưng hôm nay thì không."
   },
   {
    "who": "Doctor",
    "en": "Do you feel tired?",
    "vi": "Bạn có thấy mệt không?"
   },
   {
    "who": "Toàn",
    "en": "Yes, very tired. And I don't want to eat.",
    "vi": "Có, mệt lắm. Tôi cũng không muốn ăn."
   },
   {
    "who": "Doctor",
    "en": "Is anyone else at home sick?",
    "vi": "Ở nhà có ai khác bị ốm không?"
   },
   {
    "who": "Toàn",
    "en": "Yes, my sister had the same thing last week.",
    "vi": "Có, tuần trước chị tôi cũng bị giống vậy."
   },
   {
    "who": "Doctor",
    "en": "I see. Are you taking any medicine now?",
    "vi": "Tôi hiểu rồi. Bạn có đang uống thuốc gì không?"
   },
   {
    "who": "Toàn",
    "en": "No, I only drink warm water.",
    "vi": "Không ạ, tôi chỉ uống nước ấm."
   },
   {
    "who": "Doctor",
    "en": "OK. Let me take a look at your throat.",
    "vi": "Được rồi. Để tôi xem họng của bạn."
   },
   {
    "who": "Toàn",
    "en": "OK. Should I open my mouth?",
    "vi": "Vâng. Tôi há miệng ra ạ?"
   }
  ],
  "tip": "“For” đi với khoảng thời gian (for three days). “Since” đi với mốc bắt đầu (since Monday).",
  "words": [
   {
    "en": "sore throat",
    "ipa": "/ˌsɔːr ˈθroʊt/",
    "vi": "đau họng",
    "ex": "I have a sore throat.",
    "exVi": "Tôi bị đau họng."
   },
   {
    "en": "headache",
    "ipa": "/ˈhedeɪk/",
    "vi": "đau đầu",
    "ex": "I have a bad headache.",
    "exVi": "Tôi đau đầu nhiều."
   },
   {
    "en": "cough",
    "ipa": "/kɔːf/",
    "vi": "ho",
    "ex": "I have a cough.",
    "exVi": "Tôi bị ho."
   },
   {
    "en": "hurt",
    "ipa": "/hɝːt/",
    "vi": "đau",
    "ex": "My back hurts.",
    "exVi": "Lưng tôi đau."
   },
   {
    "en": "swallow",
    "ipa": "/ˈswɑːloʊ/",
    "vi": "nuốt",
    "ex": "It's hard to swallow.",
    "exVi": "Khó nuốt quá."
   },
   {
    "en": "stomachache",
    "ipa": "/ˈstʌməkeɪk/",
    "vi": "đau bụng",
    "ex": "She has a stomachache.",
    "exVi": "Cô ấy bị đau bụng."
   }
  ],
  "speak": [
   {
    "en": "I have a sore throat.",
    "vi": "Tôi bị đau họng."
   },
   {
    "en": "It hurts when I swallow.",
    "vi": "Nuốt thì đau."
   },
   {
    "en": "I have a cough, mostly at night.",
    "vi": "Tôi bị ho, chủ yếu vào ban đêm."
   }
  ],
  "quiz": [
   {
    "q": "Bác sĩ hỏi “What brings you in today?”. Bác sĩ muốn biết gì?",
    "options": [
     "Bạn tới bằng xe gì",
     "Bạn mang theo gì",
     "Bạn tới khám vì vấn đề gì"
    ],
    "answer": 2,
    "why": "Đây là cách bác sĩ hỏi lý do bạn đi khám."
   },
   {
    "q": "Điền vào chỗ trống: “I've had a cough ___ Monday.”",
    "options": [
     "since",
     "for",
     "in"
    ],
    "answer": 0,
    "why": "“Monday” là mốc bắt đầu nên dùng “since”."
   },
   {
    "q": "Nói “Lưng tôi đau.”",
    "options": [
     "My back pain.",
     "My back hurts.",
     "I hurt back."
    ],
    "answer": 1,
    "why": "“Hurt” là động từ, bộ phận bị đau làm chủ ngữ."
   },
   {
    "q": "“Cough” đọc vần giống từ nào?",
    "options": [
     "though",
     "through",
     "off"
    ],
    "answer": 2,
    "why": "“Cough” đọc là /kɔːf/, chữ gh đọc như f."
   }
  ]
 },
 "o-nha-thuoc": {
  "goal": "Hỏi mua thuốc, hỏi cách dùng và báo mình bị dị ứng.",
  "scene": "Hạnh vào nhà thuốc hỏi mua thuốc cảm.",
  "dialogue": [
   {
    "who": "Hạnh",
    "en": "Hi. Do you have anything for a cold?",
    "vi": "Chào chị. Có thuốc gì trị cảm không ạ?"
   },
   {
    "who": "Pharmacist",
    "en": "Yes. Are you allergic to any medicine?",
    "vi": "Có ạ. Bạn có dị ứng thuốc nào không?"
   },
   {
    "who": "Hạnh",
    "en": "No, I'm not. Will this make me sleepy?",
    "vi": "Không ạ. Thuốc này có gây buồn ngủ không?"
   },
   {
    "who": "Pharmacist",
    "en": "Yes, it might. Don't drive after you take it.",
    "vi": "Có thể có. Uống xong bạn đừng lái xe nhé."
   },
   {
    "who": "Hạnh",
    "en": "How often should I take it?",
    "vi": "Bao lâu tôi uống một lần?"
   },
   {
    "who": "Pharmacist",
    "en": "Follow the instructions on the box. Are you taking anything else?",
    "vi": "Bạn làm theo hướng dẫn trên hộp nhé. Bạn có đang uống thuốc nào khác không?"
   },
   {
    "who": "Hạnh",
    "en": "No, nothing else. Thank you.",
    "vi": "Không, không uống gì khác. Cảm ơn chị."
   },
   {
    "who": "Pharmacist",
    "en": "How long have you had the cold?",
    "vi": "Bạn bị cảm bao lâu rồi?"
   },
   {
    "who": "Hạnh",
    "en": "Just two days. I have a runny nose.",
    "vi": "Mới hai ngày. Tôi bị sổ mũi."
   },
   {
    "who": "Pharmacist",
    "en": "If you don't feel better soon, please see a doctor.",
    "vi": "Nếu không sớm đỡ, bạn nên đi khám nhé."
   },
   {
    "who": "Hạnh",
    "en": "I will. Do I need a prescription for this?",
    "vi": "Vâng. Thuốc này có cần đơn không ạ?"
   },
   {
    "who": "Pharmacist",
    "en": "No, you don't need one for this.",
    "vi": "Thuốc này thì không cần."
   },
   {
    "who": "Hạnh",
    "en": "Good. Do you sell face masks, too?",
    "vi": "Tốt quá. Ở đây có bán khẩu trang không ạ?"
   },
   {
    "who": "Pharmacist",
    "en": "Yes, they're next to the door.",
    "vi": "Có, ở cạnh cửa ra vào."
   },
   {
    "who": "Hạnh",
    "en": "I'll take one box. How much is it all together?",
    "vi": "Cho tôi một hộp. Tất cả bao nhiêu tiền ạ?"
   },
   {
    "who": "Pharmacist",
    "en": "That's nine dollars. Take care!",
    "vi": "Chín đô ạ. Bạn giữ gìn sức khỏe nhé!"
   }
  ],
  "tip": "Uống thuốc là “take medicine”, không phải “drink medicine”. Bài này chỉ dạy tiếng Anh; khi dùng thuốc, hãy hỏi bác sĩ hoặc dược sĩ.",
  "words": [
   {
    "en": "pharmacy",
    "ipa": "/ˈfɑːrməsi/",
    "vi": "nhà thuốc",
    "ex": "Is there a pharmacy near here?",
    "exVi": "Gần đây có nhà thuốc không?"
   },
   {
    "en": "medicine",
    "ipa": "/ˈmedɪsn/",
    "vi": "thuốc",
    "ex": "Take your medicine.",
    "exVi": "Uống thuốc đi nhé."
   },
   {
    "en": "sleepy",
    "ipa": "/ˈsliːpi/",
    "vi": "buồn ngủ",
    "ex": "I feel sleepy.",
    "exVi": "Mình thấy buồn ngủ."
   },
   {
    "en": "instructions",
    "ipa": "/ɪnˈstrʌkʃənz/",
    "vi": "hướng dẫn",
    "ex": "Read the instructions first.",
    "exVi": "Đọc hướng dẫn trước đã."
   },
   {
    "en": "how often",
    "ipa": "/haʊ ˈɔːfən/",
    "vi": "bao lâu một lần",
    "ex": "How often do you exercise?",
    "exVi": "Bao lâu bạn tập thể dục một lần?"
   },
   {
    "en": "prescription",
    "ipa": "/prɪˈskrɪpʃən/",
    "vi": "đơn thuốc",
    "ex": "Do I need a prescription?",
    "exVi": "Tôi có cần đơn thuốc không?"
   }
  ],
  "speak": [
   {
    "en": "Do you have anything for a cold?",
    "vi": "Có thuốc gì trị cảm không?"
   },
   {
    "en": "How often should I take it?",
    "vi": "Bao lâu tôi uống một lần?"
   },
   {
    "en": "Will this make me sleepy?",
    "vi": "Thuốc này có gây buồn ngủ không?"
   }
  ],
  "quiz": [
   {
    "q": "“Uống thuốc” nói thế nào?",
    "options": [
     "drink medicine",
     "take medicine",
     "eat medicine"
    ],
    "answer": 1,
    "why": "Tiếng Anh dùng “take” với thuốc."
   },
   {
    "q": "Bạn muốn biết uống bao lâu một lần.",
    "options": [
     "How often should I take it?",
     "How long is it?",
     "How many is it often?"
    ],
    "answer": 0,
    "why": "“How often” hỏi tần suất."
   },
   {
    "q": "“Do I need a prescription?” hỏi điều gì?",
    "options": [
     "Có cần đọc hướng dẫn không",
     "Có cần trả thêm tiền không",
     "Có cần đơn thuốc không"
    ],
    "answer": 2,
    "why": "“Prescription” là đơn do bác sĩ kê."
   },
   {
    "q": "“It might make you sleepy” nghĩa là gì?",
    "options": [
     "Thuốc chắc chắn giúp ngủ ngon",
     "Thuốc có thể gây buồn ngủ",
     "Bạn nên ngủ trước khi uống"
    ],
    "answer": 1,
    "why": "“Might” chỉ khả năng có thể xảy ra."
   }
  ]
 },
 "bat-may": {
  "goal": "Bắt máy, hỏi ai gọi và chuyển máy cho người khác.",
  "scene": "Lâm thực tập ở một công ty và nghe điện thoại.",
  "dialogue": [
   {
    "who": "Lâm",
    "en": "Good morning, Blue Wave Travel. Lâm speaking.",
    "vi": "Chào buổi sáng, công ty du lịch Blue Wave. Lâm xin nghe."
   },
   {
    "who": "Caller",
    "en": "Hello. May I speak to Ms. Taylor, please?",
    "vi": "Xin chào. Cho tôi gặp cô Taylor được không ạ?"
   },
   {
    "who": "Lâm",
    "en": "May I ask who's calling?",
    "vi": "Xin hỏi ai gọi đấy ạ?"
   },
   {
    "who": "Caller",
    "en": "This is Peter Hall from Sun Hotel.",
    "vi": "Tôi là Peter Hall ở khách sạn Sun."
   },
   {
    "who": "Lâm",
    "en": "Thank you, Mr. Hall. Please hold on a moment.",
    "vi": "Cảm ơn ông Hall. Ông vui lòng giữ máy một chút."
   },
   {
    "who": "Caller",
    "en": "Sure.",
    "vi": "Vâng."
   },
   {
    "who": "Lâm",
    "en": "I'll put you through now.",
    "vi": "Tôi nối máy cho ông ngay đây ạ."
   },
   {
    "who": "Caller",
    "en": "Thank you.",
    "vi": "Cảm ơn bạn."
   },
   {
    "who": "Lâm",
    "en": "I'm sorry, Mr. Hall. Her line is busy.",
    "vi": "Xin lỗi ông Hall. Máy cô ấy đang bận ạ."
   },
   {
    "who": "Caller",
    "en": "Oh, I see. When can I reach her?",
    "vi": "À, vậy à. Khi nào tôi gọi được cho cô ấy?"
   },
   {
    "who": "Lâm",
    "en": "She should be free in ten minutes.",
    "vi": "Khoảng mười phút nữa cô ấy sẽ rảnh ạ."
   },
   {
    "who": "Caller",
    "en": "All right. I'll call back later.",
    "vi": "Được. Lát nữa tôi gọi lại."
   },
   {
    "who": "Lâm",
    "en": "May I tell her what it's about?",
    "vi": "Tôi báo trước với cô ấy là về việc gì được không ạ?"
   },
   {
    "who": "Caller",
    "en": "Yes, it's about the group booking for June.",
    "vi": "Vâng, về đơn đặt phòng theo đoàn cho tháng Sáu."
   },
   {
    "who": "Lâm",
    "en": "Thank you. I'll let her know.",
    "vi": "Cảm ơn ông. Tôi sẽ báo cho cô ấy."
   },
   {
    "who": "Caller",
    "en": "Thanks for your help. Goodbye.",
    "vi": "Cảm ơn bạn đã giúp. Chào bạn."
   }
  ],
  "tip": "Trên điện thoại, tự giới thiệu bằng “This is…”, không nói “I am…”. Hỏi người kia bằng “Who's calling?”, không hỏi “Who are you?”.",
  "words": [
   {
    "en": "speak to",
    "ipa": "/ˈspiːk tə/",
    "vi": "nói chuyện với",
    "ex": "May I speak to Anna?",
    "exVi": "Cho tôi gặp Anna được không?"
   },
   {
    "en": "hold on",
    "ipa": "/ˌhoʊld ˈɑːn/",
    "vi": "giữ máy, chờ chút",
    "ex": "Hold on, please.",
    "exVi": "Vui lòng giữ máy."
   },
   {
    "en": "put through",
    "ipa": "/ˌpʊt ˈθruː/",
    "vi": "nối máy",
    "ex": "I'll put you through.",
    "exVi": "Tôi sẽ nối máy cho bạn."
   },
   {
    "en": "moment",
    "ipa": "/ˈmoʊmənt/",
    "vi": "một lát",
    "ex": "One moment, please.",
    "exVi": "Xin chờ một lát."
   },
   {
    "en": "call",
    "ipa": "/kɔːl/",
    "vi": "gọi điện",
    "ex": "Who's calling, please?",
    "exVi": "Xin hỏi ai gọi đấy ạ?"
   },
   {
    "en": "hang up",
    "ipa": "/ˌhæŋ ˈʌp/",
    "vi": "cúp máy",
    "ex": "Don't hang up.",
    "exVi": "Đừng cúp máy."
   }
  ],
  "speak": [
   {
    "en": "May I ask who's calling?",
    "vi": "Xin hỏi ai gọi đấy ạ?"
   },
   {
    "en": "Please hold on a moment.",
    "vi": "Vui lòng giữ máy một chút."
   },
   {
    "en": "I'll put you through now.",
    "vi": "Tôi nối máy cho bạn ngay đây."
   }
  ],
  "quiz": [
   {
    "q": "Bạn gọi điện và giới thiệu mình.",
    "options": [
     "I am here Lan.",
     "Hello, this is Lan.",
     "Me is Lan."
    ],
    "answer": 1,
    "why": "Trên điện thoại, dùng “This is” cộng tên."
   },
   {
    "q": "Muốn hỏi ai đang gọi một cách lịch sự.",
    "options": [
     "Who are you?",
     "What's you?",
     "May I ask who's calling?"
    ],
    "answer": 2,
    "why": "“Who are you?” qua điện thoại nghe khá cộc."
   },
   {
    "q": "“Hold on a moment” nghĩa là gì?",
    "options": [
     "Giữ máy một chút",
     "Cúp máy đi",
     "Gọi lại sau"
    ],
    "answer": 0,
    "why": "“Hold on” là chờ, giữ máy."
   },
   {
    "q": "“I'll put you through” nghĩa là gì?",
    "options": [
     "Tôi sẽ gọi lại",
     "Tôi sẽ nối máy cho bạn",
     "Tôi sẽ cúp máy"
    ],
    "answer": 1,
    "why": "“Put someone through” là chuyển cuộc gọi tới người cần gặp."
   }
  ]
 },
 "de-lai-loi-nhan": {
  "goal": "Để lại và nhận lời nhắn khi người cần gặp đi vắng.",
  "scene": "Giang gọi cho chị Morgan nhưng chị đang họp.",
  "dialogue": [
   {
    "who": "Giang",
    "en": "Hello, could I speak to Ms. Morgan, please?",
    "vi": "Xin chào, cho tôi gặp chị Morgan được không ạ?"
   },
   {
    "who": "Assistant",
    "en": "I'm sorry, she's in a meeting. Can I take a message?",
    "vi": "Rất tiếc, chị ấy đang họp. Bạn có muốn nhắn gì không?"
   },
   {
    "who": "Giang",
    "en": "Yes, please. Could you ask her to call me back?",
    "vi": "Có ạ. Nhờ bạn nói chị ấy gọi lại cho tôi nhé?"
   },
   {
    "who": "Assistant",
    "en": "Of course. What's your number?",
    "vi": "Được ạ. Số của bạn là gì?"
   },
   {
    "who": "Giang",
    "en": "It's five five five, zero one eight three. My name is Giang.",
    "vi": "Số tôi là 555 0183. Tôi tên Giang."
   },
   {
    "who": "Assistant",
    "en": "Could you spell that, please?",
    "vi": "Bạn đánh vần giúp tôi được không?"
   },
   {
    "who": "Giang",
    "en": "Sure. G, I, A, N, G.",
    "vi": "Vâng. G, I, A, N, G."
   },
   {
    "who": "Assistant",
    "en": "Got it. I'll give her the message.",
    "vi": "Tôi ghi rồi. Tôi sẽ chuyển lời cho chị ấy."
   },
   {
    "who": "Giang",
    "en": "Could you also tell her it's about the meeting on Friday?",
    "vi": "Bạn nhắn giúp là về buổi họp thứ Sáu nữa nhé?"
   },
   {
    "who": "Assistant",
    "en": "Sure. Is it urgent?",
    "vi": "Được ạ. Có gấp không bạn?"
   },
   {
    "who": "Giang",
    "en": "A little. I need an answer before five today.",
    "vi": "Hơi gấp. Tôi cần câu trả lời trước năm giờ chiều nay."
   },
   {
    "who": "Assistant",
    "en": "OK, before five o'clock. I'll write that down.",
    "vi": "Vâng, trước năm giờ. Tôi ghi lại rồi."
   },
   {
    "who": "Giang",
    "en": "When will she be back at her desk?",
    "vi": "Khi nào chị ấy quay lại bàn làm việc ạ?"
   },
   {
    "who": "Assistant",
    "en": "Her meeting ends at three.",
    "vi": "Ba giờ chị ấy họp xong."
   },
   {
    "who": "Giang",
    "en": "Perfect. I'll be near my phone all afternoon.",
    "vi": "Tốt quá. Cả chiều nay tôi luôn để điện thoại bên cạnh."
   },
   {
    "who": "Assistant",
    "en": "Great. Thank you for calling, Giang.",
    "vi": "Vâng. Cảm ơn Giang đã gọi."
   }
  ],
  "tip": "“Take a message” là ghi lại lời nhắn. “Leave a message” là để lại lời nhắn. Người nghe máy “take”, người gọi “leave”.",
  "words": [
   {
    "en": "message",
    "ipa": "/ˈmesɪdʒ/",
    "vi": "lời nhắn, tin nhắn",
    "ex": "Can I leave a message?",
    "exVi": "Tôi để lại lời nhắn được không?"
   },
   {
    "en": "leave",
    "ipa": "/liːv/",
    "vi": "để lại, rời đi",
    "ex": "Please leave your number.",
    "exVi": "Vui lòng để lại số của bạn."
   },
   {
    "en": "call back",
    "ipa": "/ˌkɔːl ˈbæk/",
    "vi": "gọi lại",
    "ex": "I'll call you back.",
    "exVi": "Mình sẽ gọi lại cho bạn."
   },
   {
    "en": "meeting",
    "ipa": "/ˈmiːtɪŋ/",
    "vi": "cuộc họp",
    "ex": "He's in a meeting.",
    "exVi": "Anh ấy đang họp."
   },
   {
    "en": "spell",
    "ipa": "/spel/",
    "vi": "đánh vần",
    "ex": "How do you spell your name?",
    "exVi": "Tên bạn đánh vần thế nào?"
   },
   {
    "en": "available",
    "ipa": "/əˈveɪləbl/",
    "vi": "có mặt, rảnh để gặp",
    "ex": "She isn't available now.",
    "exVi": "Giờ cô ấy chưa gặp được."
   }
  ],
  "speak": [
   {
    "en": "Can I leave a message?",
    "vi": "Tôi để lại lời nhắn được không?"
   },
   {
    "en": "Could you ask her to call me back?",
    "vi": "Nhờ bạn nói chị ấy gọi lại cho tôi nhé?"
   },
   {
    "en": "How do you spell your name?",
    "vi": "Tên bạn đánh vần thế nào?"
   }
  ],
  "quiz": [
   {
    "q": "Bạn là người gọi và muốn để lại lời nhắn.",
    "options": [
     "Can I take a message?",
     "Can I leave a message?",
     "Can I make a message you?"
    ],
    "answer": 1,
    "why": "Người gọi “leave”, người nghe máy “take”."
   },
   {
    "q": "Điền vào chỗ trống: “Could you ask him ___ me back?”",
    "options": [
     "call",
     "calling",
     "to call"
    ],
    "answer": 2,
    "why": "Mẫu câu là “ask someone to do something”."
   },
   {
    "q": "“Could you spell that?” Người kia muốn gì?",
    "options": [
     "Bạn đọc từng chữ cái",
     "Bạn nói to hơn",
     "Bạn dịch từ đó"
    ],
    "answer": 0,
    "why": "“Spell” là đánh vần từng chữ."
   },
   {
    "q": "“She's in a meeting” nghĩa là gì?",
    "options": [
     "Cô ấy đang trên đường tới",
     "Cô ấy đang họp",
     "Cô ấy nghỉ hôm nay"
    ],
    "answer": 1,
    "why": "“In a meeting” là đang trong cuộc họp."
   }
  ]
 },
 "khi-nghe-khong-ro": {
  "goal": "Xử lý khi đường truyền kém hoặc nghe không kịp.",
  "scene": "Việt gọi video cho Megan nhưng mạng yếu.",
  "dialogue": [
   {
    "who": "Megan",
    "en": "So the event starts at… and we need…",
    "vi": "Vậy sự kiện bắt đầu lúc… và mình cần…"
   },
   {
    "who": "Việt",
    "en": "Sorry, you're breaking up. I missed that.",
    "vi": "Xin lỗi, tiếng bạn bị ngắt quãng. Mình nghe không kịp."
   },
   {
    "who": "Megan",
    "en": "Can you hear me now?",
    "vi": "Giờ bạn nghe được chưa?"
   },
   {
    "who": "Việt",
    "en": "Yes, but could you speak up a little?",
    "vi": "Được rồi, nhưng bạn nói to hơn một chút được không?"
   },
   {
    "who": "Megan",
    "en": "Sure. The event starts at six fifteen.",
    "vi": "Được. Sự kiện bắt đầu lúc sáu giờ mười lăm."
   },
   {
    "who": "Việt",
    "en": "Thanks, that's much better. Where is it?",
    "vi": "Cảm ơn, nghe rõ hơn nhiều rồi. Ở đâu vậy bạn?"
   },
   {
    "who": "Megan",
    "en": "It's at the school hall, on the ground floor.",
    "vi": "Ở hội trường của trường, tầng trệt."
   },
   {
    "who": "Việt",
    "en": "Sorry, the school what?",
    "vi": "Xin lỗi, chỗ nào của trường cơ?"
   },
   {
    "who": "Megan",
    "en": "The school hall. H, A, L, L.",
    "vi": "Hội trường. H, A, L, L."
   },
   {
    "who": "Việt",
    "en": "Oh, the hall! There's a lot of noise here.",
    "vi": "À, hội trường! Chỗ mình ồn quá."
   },
   {
    "who": "Megan",
    "en": "No problem. Do you want to call back later?",
    "vi": "Không sao. Lát nữa bạn gọi lại nhé?"
   },
   {
    "who": "Việt",
    "en": "No, let me move to a quiet room. OK, go on.",
    "vi": "Không cần, để mình qua phòng yên tĩnh. Rồi, bạn nói tiếp đi."
   },
   {
    "who": "Megan",
    "en": "So, it starts at six fifteen, and we need two helpers.",
    "vi": "Vậy là bắt đầu lúc sáu giờ mười lăm, và mình cần hai người phụ."
   },
   {
    "who": "Việt",
    "en": "Did you say fifteen or fifty?",
    "vi": "Bạn nói mười lăm hay năm mươi?"
   },
   {
    "who": "Megan",
    "en": "Fifteen. One five.",
    "vi": "Mười lăm. Một, năm."
   },
   {
    "who": "Việt",
    "en": "Got it, thanks. I'll text you to confirm.",
    "vi": "Hiểu rồi, cảm ơn. Mình sẽ nhắn tin để xác nhận."
   }
  ],
  "tip": "“Fifteen” nhấn ở âm cuối, “fifty” nhấn ở âm đầu. Khi chưa chắc, hãy hỏi lại từng chữ số như Megan nói “One five”.",
  "words": [
   {
    "en": "break up",
    "ipa": "/ˌbreɪk ˈʌp/",
    "vi": "bị ngắt quãng (âm thanh)",
    "ex": "You're breaking up.",
    "exVi": "Tiếng bạn bị ngắt quãng."
   },
   {
    "en": "speak up",
    "ipa": "/ˌspiːk ˈʌp/",
    "vi": "nói to hơn",
    "ex": "Could you speak up?",
    "exVi": "Bạn nói to hơn được không?"
   },
   {
    "en": "hear",
    "ipa": "/hɪr/",
    "vi": "nghe thấy",
    "ex": "I can't hear you.",
    "exVi": "Mình không nghe thấy bạn."
   },
   {
    "en": "miss",
    "ipa": "/mɪs/",
    "vi": "bỏ lỡ, nghe sót",
    "ex": "I missed the last part.",
    "exVi": "Mình nghe sót đoạn cuối."
   },
   {
    "en": "confirm",
    "ipa": "/kənˈfɝːm/",
    "vi": "xác nhận",
    "ex": "Please confirm the time.",
    "exVi": "Vui lòng xác nhận giờ."
   },
   {
    "en": "connection",
    "ipa": "/kəˈnekʃən/",
    "vi": "kết nối, đường truyền",
    "ex": "The connection is bad.",
    "exVi": "Đường truyền kém quá."
   }
  ],
  "speak": [
   {
    "en": "Could you speak up a little?",
    "vi": "Bạn nói to hơn một chút được không?"
   },
   {
    "en": "Sorry, you're breaking up.",
    "vi": "Xin lỗi, tiếng bạn bị ngắt quãng."
   },
   {
    "en": "I missed the last part.",
    "vi": "Mình nghe sót đoạn cuối."
   }
  ],
  "quiz": [
   {
    "q": "“You're breaking up” trong cuộc gọi nghĩa là gì?",
    "options": [
     "Bạn làm hỏng máy rồi",
     "Tiếng bạn bị ngắt quãng",
     "Bạn nói to quá"
    ],
    "answer": 1,
    "why": "Trong chuyện tình cảm, “break up” là chia tay. Trong cuộc gọi, đó là tiếng chập chờn."
   },
   {
    "q": "Người kia nói quá nhỏ. Bạn nói gì?",
    "options": [
     "Could you shut up?",
     "Could you hang up?",
     "Could you speak up?"
    ],
    "answer": 2,
    "why": "“Speak up” là nói to hơn. “Shut up” rất thô lỗ."
   },
   {
    "q": "Từ nào nhấn âm ở phần đầu?",
    "options": [
     "thirty",
     "thirteen",
     "fifteen"
    ],
    "answer": 0,
    "why": "Các số -ty nhấn âm đầu, các số -teen thường nhấn âm cuối."
   },
   {
    "q": "Bạn muốn chắc chắn là 14 chứ không phải 40.",
    "options": [
     "Are you sure?",
     "Did you say fourteen or forty?",
     "What number is best?"
    ],
    "answer": 1,
    "why": "“Did you say A or B?” giúp kiểm tra đúng chỗ dễ nhầm."
   }
  ]
 },
 "nhan-tin": {
  "goal": "Nhắn tin thân mật, hiểu vài cách viết tắt quen thuộc.",
  "scene": "Bảo và Ella nhắn tin trước buổi hẹn ăn trưa.",
  "dialogue": [
   {
    "who": "Ella",
    "en": "Hey! Are we still on for lunch?",
    "vi": "Này! Trưa nay vẫn đi ăn chứ?"
   },
   {
    "who": "Bảo",
    "en": "Yep! I'm on my way.",
    "vi": "Có chứ! Mình đang tới đây."
   },
   {
    "who": "Ella",
    "en": "Great. I'm running a bit late, sorry!",
    "vi": "Tuyệt. Mình tới trễ một chút, xin lỗi nha!"
   },
   {
    "who": "Bảo",
    "en": "No rush. I'll grab a table.",
    "vi": "Cứ từ từ. Mình sẽ giữ bàn trước."
   },
   {
    "who": "Ella",
    "en": "Thanks! Be there in ten.",
    "vi": "Cảm ơn! Mười phút nữa mình tới."
   },
   {
    "who": "Bảo",
    "en": "Cool, see you soon.",
    "vi": "Ok, lát gặp nhé."
   },
   {
    "who": "Ella",
    "en": "Wait, which restaurant is it again?",
    "vi": "Khoan, quán nào nhỉ?"
   },
   {
    "who": "Bảo",
    "en": "The noodle place on Green Street. I'll send you the map.",
    "vi": "Quán mì trên đường Green. Để mình gửi bản đồ cho."
   },
   {
    "who": "Ella",
    "en": "Got it, thanks! Is it busy?",
    "vi": "Nhận được rồi, cảm ơn! Quán có đông không?"
   },
   {
    "who": "Bảo",
    "en": "Pretty busy, but I got a table by the window.",
    "vi": "Khá đông, nhưng mình có bàn cạnh cửa sổ rồi."
   },
   {
    "who": "Ella",
    "en": "You're the best! Can you order for me?",
    "vi": "Bạn là nhất! Gọi món giúp mình được không?"
   },
   {
    "who": "Bảo",
    "en": "Sure, what do you feel like?",
    "vi": "Được, bạn thèm món gì?"
   },
   {
    "who": "Ella",
    "en": "Beef noodles, please. Not too spicy!",
    "vi": "Mì bò nhé. Đừng cay quá!"
   },
   {
    "who": "Bảo",
    "en": "Done. Anything to drink?",
    "vi": "Xong. Uống gì không?"
   },
   {
    "who": "Ella",
    "en": "Just iced tea. I'm at the corner now!",
    "vi": "Trà đá thôi. Mình tới góc đường rồi!"
   },
   {
    "who": "Bảo",
    "en": "I can see you! Come on in.",
    "vi": "Mình thấy bạn rồi! Vào đi."
   }
  ],
  "tip": "Một số chữ viết tắt hay gặp: “omw” (on my way), “brb” (be right back), “np” (no problem). Đừng dùng chúng trong email công việc.",
  "words": [
   {
    "en": "on my way",
    "ipa": "/ɑːn maɪ ˈweɪ/",
    "vi": "đang trên đường tới",
    "ex": "I'm on my way.",
    "exVi": "Mình đang trên đường tới."
   },
   {
    "en": "run late",
    "ipa": "/ˌrʌn ˈleɪt/",
    "vi": "bị trễ",
    "ex": "I'm running late.",
    "exVi": "Mình bị trễ rồi."
   },
   {
    "en": "no rush",
    "ipa": "/ˌnoʊ ˈrʌʃ/",
    "vi": "không cần vội",
    "ex": "No rush, take your time.",
    "exVi": "Không vội, cứ từ từ."
   },
   {
    "en": "grab",
    "ipa": "/ɡræb/",
    "vi": "lấy nhanh, mua nhanh",
    "ex": "Let's grab some food.",
    "exVi": "Mình đi ăn gì đi."
   },
   {
    "en": "soon",
    "ipa": "/suːn/",
    "vi": "sớm, lát nữa",
    "ex": "See you soon.",
    "exVi": "Lát gặp nhé."
   },
   {
    "en": "still",
    "ipa": "/stɪl/",
    "vi": "vẫn",
    "ex": "Are you still there?",
    "exVi": "Bạn vẫn ở đó chứ?"
   }
  ],
  "speak": [
   {
    "en": "I'm on my way.",
    "vi": "Mình đang trên đường tới."
   },
   {
    "en": "Sorry, I'm running a bit late.",
    "vi": "Xin lỗi, mình tới trễ một chút."
   },
   {
    "en": "No rush. Take your time.",
    "vi": "Không vội. Cứ từ từ."
   }
  ],
  "quiz": [
   {
    "q": "Bạn mình nhắn “omw”. Bạn ấy đang làm gì?",
    "options": [
     "Đang đợi ở nhà",
     "Đang ăn trưa",
     "Đang trên đường tới"
    ],
    "answer": 2,
    "why": "“Omw” viết tắt của “on my way”."
   },
   {
    "q": "“Are we still on for lunch?” hỏi điều gì?",
    "options": [
     "Hẹn ăn trưa vẫn như cũ chứ",
     "Mình ăn trưa xong chưa",
     "Đồ ăn trưa còn không"
    ],
    "answer": 0,
    "why": "“Be on” ở đây nghĩa là kế hoạch vẫn diễn ra."
   },
   {
    "q": "Bạn sắp tới trễ, bạn nhắn gì?",
    "options": [
     "I'm running late work.",
     "I'm running a bit late, sorry!",
     "I run slowly."
    ],
    "answer": 1,
    "why": "“Running late” là bị trễ, không liên quan tới chạy."
   },
   {
    "q": "“No rush” nghĩa là gì?",
    "options": [
     "Nhanh lên",
     "Đừng tới nữa",
     "Không cần vội"
    ],
    "answer": 2,
    "why": "“Rush” là vội vàng."
   }
  ]
 },
 "gioi-thieu-ban-than": {
  "goal": "Trả lời câu “Tell me about yourself” ngắn gọn, đúng trọng tâm.",
  "scene": "Quỳnh phỏng vấn thực tập vị trí marketing với chị Adams.",
  "dialogue": [
   {
    "who": "Ms. Adams",
    "en": "Thanks for coming in. Tell me about yourself.",
    "vi": "Cảm ơn em đã tới. Em giới thiệu về mình nhé."
   },
   {
    "who": "Quỳnh",
    "en": "Sure. I'm a third-year student, and my major is marketing.",
    "vi": "Dạ. Em là sinh viên năm ba, ngành marketing."
   },
   {
    "who": "Quỳnh",
    "en": "Last year, I managed the social media page for my club.",
    "vi": "Năm ngoái em quản lý trang mạng xã hội của câu lạc bộ."
   },
   {
    "who": "Ms. Adams",
    "en": "What did you enjoy about that?",
    "vi": "Em thích điều gì ở công việc đó?"
   },
   {
    "who": "Quỳnh",
    "en": "I enjoyed writing posts and learning what people like.",
    "vi": "Em thích viết bài và tìm hiểu xem mọi người thích gì."
   },
   {
    "who": "Quỳnh",
    "en": "For example, one of our posts brought twenty new members.",
    "vi": "Ví dụ, một bài viết của bọn em đã thu hút hai mươi thành viên mới."
   },
   {
    "who": "Ms. Adams",
    "en": "That's impressive. How did you do that?",
    "vi": "Ấn tượng đấy. Em làm thế nào vậy?"
   },
   {
    "who": "Quỳnh",
    "en": "I asked members to share their own stories.",
    "vi": "Em mời các thành viên chia sẻ câu chuyện của chính họ."
   },
   {
    "who": "Ms. Adams",
    "en": "Smart. Did you work alone or with a team?",
    "vi": "Thông minh lắm. Em làm một mình hay cùng nhóm?"
   },
   {
    "who": "Quỳnh",
    "en": "With two friends. I wrote, and they made the pictures.",
    "vi": "Với hai người bạn. Em viết bài, các bạn làm hình ảnh."
   },
   {
    "who": "Ms. Adams",
    "en": "And how is your English at work?",
    "vi": "Còn tiếng Anh khi làm việc thì sao?"
   },
   {
    "who": "Quỳnh",
    "en": "I can write emails well, and I practice speaking every day.",
    "vi": "Em viết email tốt, và em luyện nói mỗi ngày."
   },
   {
    "who": "Ms. Adams",
    "en": "And why did you apply here?",
    "vi": "Vậy vì sao em ứng tuyển vào đây?"
   },
   {
    "who": "Quỳnh",
    "en": "I'd like to learn from a real team and improve my skills.",
    "vi": "Em muốn học hỏi từ một đội ngũ thực tế và nâng cao kỹ năng."
   },
   {
    "who": "Ms. Adams",
    "en": "Thank you, Quỳnh. That was very clear.",
    "vi": "Cảm ơn Quỳnh. Em trình bày rất rõ ràng."
   },
   {
    "who": "Quỳnh",
    "en": "Thank you. I'm happy to be here.",
    "vi": "Em cảm ơn chị. Em rất vui được tới đây."
   }
  ],
  "tip": "Gói câu trả lời trong ba ý: hiện tại bạn là ai, bạn đã làm gì liên quan, và vì sao bạn muốn vị trí này. Khoảng một phút là đủ.",
  "words": [
   {
    "en": "manage",
    "ipa": "/ˈmænɪdʒ/",
    "vi": "quản lý",
    "ex": "I managed a small team.",
    "exVi": "Em từng quản lý một nhóm nhỏ."
   },
   {
    "en": "apply",
    "ipa": "/əˈplaɪ/",
    "vi": "ứng tuyển",
    "ex": "I applied for this job.",
    "exVi": "Em đã ứng tuyển công việc này."
   },
   {
    "en": "improve",
    "ipa": "/ɪmˈpruːv/",
    "vi": "cải thiện",
    "ex": "I want to improve my English.",
    "exVi": "Mình muốn cải thiện tiếng Anh."
   },
   {
    "en": "skill",
    "ipa": "/skɪl/",
    "vi": "kỹ năng",
    "ex": "Listening is an important skill.",
    "exVi": "Lắng nghe là một kỹ năng quan trọng."
   },
   {
    "en": "internship",
    "ipa": "/ˈɪntɝːnʃɪp/",
    "vi": "kỳ thực tập",
    "ex": "I'm looking for an internship.",
    "exVi": "Em đang tìm chỗ thực tập."
   },
   {
    "en": "experience",
    "ipa": "/ɪkˈspɪriəns/",
    "vi": "kinh nghiệm",
    "ex": "I have some experience in sales.",
    "exVi": "Em có một chút kinh nghiệm bán hàng."
   }
  ],
  "speak": [
   {
    "en": "My major is marketing.",
    "vi": "Ngành của em là marketing."
   },
   {
    "en": "I'd like to improve my skills.",
    "vi": "Em muốn nâng cao kỹ năng."
   },
   {
    "en": "I'm looking for an internship.",
    "vi": "Em đang tìm chỗ thực tập."
   }
  ],
  "quiz": [
   {
    "q": "“Tell me about yourself” nên trả lời thế nào?",
    "options": [
     "Kể về cả gia đình và sở thích",
     "Nói việc học, trải nghiệm liên quan và lý do ứng tuyển",
     "Chỉ nói tên và tuổi"
    ],
    "answer": 1,
    "why": "Nhà tuyển dụng muốn nghe những điều liên quan tới vị trí."
   },
   {
    "q": "Điền vào chỗ trống: “I applied ___ this position.”",
    "options": [
     "to",
     "at",
     "for"
    ],
    "answer": 2,
    "why": "Ứng tuyển một vị trí là “apply for”. Nộp vào một công ty là “apply to”."
   },
   {
    "q": "Câu nào kể một việc đã làm năm ngoái?",
    "options": [
     "I managed our club's page.",
     "I manage our club's page.",
     "I will manage our club's page."
    ],
    "answer": 0,
    "why": "Việc đã xong trong quá khứ dùng thì quá khứ đơn."
   },
   {
    "q": "“Improve my skills” nghĩa là gì?",
    "options": [
     "Chứng minh kỹ năng",
     "Nâng cao kỹ năng",
     "Liệt kê kỹ năng"
    ],
    "answer": 1,
    "why": "“Improve” là làm cho tốt hơn. “Prove” mới là chứng minh."
   }
  ]
 },
 "diem-manh-diem-yeu": {
  "goal": "Nói về điểm mạnh kèm ví dụ, và điểm yếu kèm cách khắc phục.",
  "scene": "Buổi phỏng vấn của Hải với anh Scott tiếp tục.",
  "dialogue": [
   {
    "who": "Mr. Scott",
    "en": "What are your strengths?",
    "vi": "Điểm mạnh của em là gì?"
   },
   {
    "who": "Hải",
    "en": "I'm organized. I plan my week and I always meet deadlines.",
    "vi": "Em làm việc có tổ chức. Em lên kế hoạch cho tuần và luôn đúng hạn."
   },
   {
    "who": "Mr. Scott",
    "en": "Can you give me an example?",
    "vi": "Em cho anh một ví dụ được không?"
   },
   {
    "who": "Hải",
    "en": "Yes. I made a schedule for our group project, and we finished early.",
    "vi": "Vâng. Em lập lịch cho bài tập nhóm và nhóm em xong sớm."
   },
   {
    "who": "Mr. Scott",
    "en": "And what about a weakness?",
    "vi": "Còn điểm yếu thì sao?"
   },
   {
    "who": "Hải",
    "en": "I used to be nervous when I spoke in public.",
    "vi": "Trước đây em hay hồi hộp khi nói trước đám đông."
   },
   {
    "who": "Hải",
    "en": "So I joined a speaking club, and I'm getting better.",
    "vi": "Vì vậy em tham gia câu lạc bộ thuyết trình, và em đang tiến bộ."
   },
   {
    "who": "Mr. Scott",
    "en": "That's great. What do you do at the club?",
    "vi": "Tốt quá. Ở câu lạc bộ em làm gì?"
   },
   {
    "who": "Hải",
    "en": "Every week, I give a short talk in front of ten people.",
    "vi": "Mỗi tuần em nói một bài ngắn trước mười người."
   },
   {
    "who": "Mr. Scott",
    "en": "Do you still get nervous?",
    "vi": "Em còn hồi hộp không?"
   },
   {
    "who": "Hải",
    "en": "A little, but I prepare well, and that helps.",
    "vi": "Một chút, nhưng em chuẩn bị kỹ nên đỡ nhiều."
   },
   {
    "who": "Mr. Scott",
    "en": "How would your friends describe you?",
    "vi": "Bạn bè sẽ nhận xét em thế nào?"
   },
   {
    "who": "Hải",
    "en": "They would say I'm calm and reliable.",
    "vi": "Các bạn sẽ nói em điềm tĩnh và đáng tin cậy."
   },
   {
    "who": "Mr. Scott",
    "en": "Do you prefer working alone or in a team?",
    "vi": "Em thích làm một mình hay làm nhóm hơn?"
   },
   {
    "who": "Hải",
    "en": "I like both, but I learn more in a team.",
    "vi": "Em thích cả hai, nhưng làm nhóm em học được nhiều hơn."
   },
   {
    "who": "Mr. Scott",
    "en": "Thank you, Hải. Those are honest answers.",
    "vi": "Cảm ơn Hải. Em trả lời rất thành thật."
   }
  ],
  "tip": "Nêu điểm yếu có thật nhưng luôn kèm việc bạn đang làm để cải thiện. Tránh câu “I have no weaknesses”.",
  "words": [
   {
    "en": "strength",
    "ipa": "/streŋθ/",
    "vi": "điểm mạnh",
    "ex": "Patience is my strength.",
    "exVi": "Kiên nhẫn là điểm mạnh của em."
   },
   {
    "en": "weakness",
    "ipa": "/ˈwiːknəs/",
    "vi": "điểm yếu",
    "ex": "Everyone has a weakness.",
    "exVi": "Ai cũng có điểm yếu."
   },
   {
    "en": "organized",
    "ipa": "/ˈɔːrɡənaɪzd/",
    "vi": "có tổ chức, ngăn nắp",
    "ex": "She's very organized.",
    "exVi": "Cô ấy làm việc rất ngăn nắp."
   },
   {
    "en": "deadline",
    "ipa": "/ˈdedlaɪn/",
    "vi": "hạn chót",
    "ex": "The deadline is Friday.",
    "exVi": "Hạn chót là thứ Sáu."
   },
   {
    "en": "nervous",
    "ipa": "/ˈnɝːvəs/",
    "vi": "hồi hộp, lo lắng",
    "ex": "I'm nervous about the interview.",
    "exVi": "Mình hồi hộp về buổi phỏng vấn."
   },
   {
    "en": "used to",
    "ipa": "/ˈjuːstə/",
    "vi": "đã từng, trước đây",
    "ex": "I used to live in Hue.",
    "exVi": "Trước đây mình sống ở Huế."
   }
  ],
  "speak": [
   {
    "en": "I always meet deadlines.",
    "vi": "Em luôn đúng hạn."
   },
   {
    "en": "Can you give me an example?",
    "vi": "Bạn cho mình một ví dụ được không?"
   },
   {
    "en": "I used to be nervous, but I'm getting better.",
    "vi": "Trước đây em hay hồi hộp, nhưng giờ em đang tiến bộ."
   }
  ],
  "quiz": [
   {
    "q": "Câu nào trả lời về điểm yếu tốt nhất?",
    "options": [
     "I have no weaknesses.",
     "I'm lazy.",
     "I was shy, so I joined a speaking club."
    ],
    "answer": 2,
    "why": "Câu này nêu điểm yếu thật và cách bạn đang cải thiện."
   },
   {
    "q": "“Meet a deadline” nghĩa là gì?",
    "options": [
     "Trễ hạn",
     "Làm xong đúng hạn",
     "Gặp người giao việc"
    ],
    "answer": 1,
    "why": "“Meet” ở đây là đáp ứng được."
   },
   {
    "q": "“I used to be shy” nghĩa là gì?",
    "options": [
     "Trước đây mình nhút nhát",
     "Mình quen với việc nhút nhát",
     "Mình đang nhút nhát"
    ],
    "answer": 0,
    "why": "“Used to” cộng động từ nói về điều đúng trong quá khứ, nay đã khác."
   },
   {
    "q": "Sau khi nêu điểm mạnh, bạn nên làm gì?",
    "options": [
     "Nói lại lần nữa",
     "Chuyển sang hỏi lương",
     "Đưa một ví dụ"
    ],
    "answer": 2,
    "why": "Ví dụ cụ thể làm câu trả lời đáng tin hơn."
   }
  ]
 },
 "ke-kinh-nghiem": {
  "goal": "Kể một trải nghiệm theo trình tự: tình huống, việc bạn làm, kết quả.",
  "scene": "Chị Baker hỏi Tiến về một lần gặp khó khăn.",
  "dialogue": [
   {
    "who": "Ms. Baker",
    "en": "Tell me about a time you solved a problem.",
    "vi": "Em kể về một lần em giải quyết một vấn đề nhé."
   },
   {
    "who": "Tiến",
    "en": "Last summer, I worked part-time at a bookstore.",
    "vi": "Hè năm ngoái em làm thêm ở một hiệu sách."
   },
   {
    "who": "Tiến",
    "en": "One day, a customer got angry because her order was wrong.",
    "vi": "Một hôm, một khách hàng bực vì đơn hàng bị sai."
   },
   {
    "who": "Ms. Baker",
    "en": "What did you do?",
    "vi": "Em đã làm gì?"
   },
   {
    "who": "Tiến",
    "en": "First, I listened and apologized. Then I found the right book for her.",
    "vi": "Đầu tiên em lắng nghe và xin lỗi. Sau đó em tìm đúng cuốn sách cho cô ấy."
   },
   {
    "who": "Ms. Baker",
    "en": "Was the book in the store?",
    "vi": "Cuốn sách đó có sẵn trong hiệu không?"
   },
   {
    "who": "Tiến",
    "en": "No, it wasn't, so I called our other store.",
    "vi": "Dạ không, nên em gọi cho cửa hàng còn lại."
   },
   {
    "who": "Ms. Baker",
    "en": "And did they have it?",
    "vi": "Họ có cuốn đó không?"
   },
   {
    "who": "Tiến",
    "en": "Yes. They sent it to us the same afternoon.",
    "vi": "Dạ có. Họ gửi sang ngay chiều hôm đó."
   },
   {
    "who": "Ms. Baker",
    "en": "How did the customer feel while she was waiting?",
    "vi": "Trong lúc chờ, khách hàng cảm thấy thế nào?"
   },
   {
    "who": "Tiến",
    "en": "She was still upset, so I called her with updates.",
    "vi": "Cô ấy vẫn còn bực, nên em gọi điện báo tình hình cho cô ấy."
   },
   {
    "who": "Ms. Baker",
    "en": "That was thoughtful of you.",
    "vi": "Em chu đáo đấy."
   },
   {
    "who": "Tiến",
    "en": "Thank you. I didn't want her to worry.",
    "vi": "Em cảm ơn chị. Em không muốn cô ấy phải lo."
   },
   {
    "who": "Ms. Baker",
    "en": "How did it turn out?",
    "vi": "Kết quả ra sao?"
   },
   {
    "who": "Tiến",
    "en": "In the end, she thanked me and came back the next week.",
    "vi": "Cuối cùng cô ấy cảm ơn em và tuần sau quay lại."
   },
   {
    "who": "Ms. Baker",
    "en": "That's a great example. Thank you.",
    "vi": "Ví dụ rất hay. Cảm ơn em."
   }
  ],
  "tip": "Dùng các từ nối “First”, “Then”, “In the end” để người nghe theo dõi dễ dàng. Kể việc bạn làm bằng “I”, không chỉ “we”.",
  "words": [
   {
    "en": "solve",
    "ipa": "/sɑːlv/",
    "vi": "giải quyết",
    "ex": "We solved the problem.",
    "exVi": "Bọn mình đã giải quyết vấn đề."
   },
   {
    "en": "customer",
    "ipa": "/ˈkʌstəmɚ/",
    "vi": "khách hàng",
    "ex": "The customer was happy.",
    "exVi": "Khách hàng hài lòng."
   },
   {
    "en": "apologize",
    "ipa": "/əˈpɑːlədʒaɪz/",
    "vi": "xin lỗi",
    "ex": "I apologized to her.",
    "exVi": "Em đã xin lỗi cô ấy."
   },
   {
    "en": "part-time",
    "ipa": "/ˌpɑːrt ˈtaɪm/",
    "vi": "bán thời gian",
    "ex": "I work part-time.",
    "exVi": "Mình làm bán thời gian."
   },
   {
    "en": "turn out",
    "ipa": "/ˌtɝːn ˈaʊt/",
    "vi": "có kết quả, hóa ra",
    "ex": "Everything turned out fine.",
    "exVi": "Mọi chuyện cuối cùng đều ổn."
   },
   {
    "en": "in the end",
    "ipa": "/ˌɪn ði ˈend/",
    "vi": "cuối cùng",
    "ex": "In the end, we won.",
    "exVi": "Cuối cùng bọn mình đã thắng."
   }
  ],
  "speak": [
   {
    "en": "First, I listened and apologized.",
    "vi": "Đầu tiên em lắng nghe và xin lỗi."
   },
   {
    "en": "How did it turn out?",
    "vi": "Kết quả ra sao?"
   },
   {
    "en": "In the end, everything was fine.",
    "vi": "Cuối cùng mọi chuyện đều ổn."
   }
  ],
  "quiz": [
   {
    "q": "Trình tự nào giúp kể trải nghiệm rõ ràng nhất?",
    "options": [
     "Kết quả, sở thích, lời chào",
     "Tình huống, việc bạn làm, kết quả",
     "Việc bạn làm, lương, tình huống"
    ],
    "answer": 1,
    "why": "Người nghe cần biết chuyện gì xảy ra trước khi nghe bạn xử lý."
   },
   {
    "q": "Điền vào chỗ trống: “I apologized ___ the customer.”",
    "options": [
     "for to",
     "with",
     "to"
    ],
    "answer": 2,
    "why": "Xin lỗi ai là “apologize to someone”. Xin lỗi vì điều gì là “apologize for something”."
   },
   {
    "q": "“How did it turn out?” hỏi điều gì?",
    "options": [
     "Kết quả thế nào",
     "Rẽ ở đâu",
     "Ai đã ra ngoài"
    ],
    "answer": 0,
    "why": "“Turn out” là diễn ra và kết thúc như thế nào."
   },
   {
    "q": "Từ nào thích hợp để nói kết quả cuối câu chuyện?",
    "options": [
     "First",
     "In the end",
     "Then again"
    ],
    "answer": 1,
    "why": "“In the end” nghĩa là cuối cùng."
   }
  ]
 },
 "hoi-nha-tuyen-dung": {
  "goal": "Đặt câu hỏi hay cuối buổi phỏng vấn và chào kết thúc.",
  "scene": "Buổi phỏng vấn của Trinh với anh Reed sắp kết thúc.",
  "dialogue": [
   {
    "who": "Mr. Reed",
    "en": "Do you have any questions for us?",
    "vi": "Em có câu hỏi nào cho bên anh không?"
   },
   {
    "who": "Trinh",
    "en": "Yes, I do. What would a typical day look like?",
    "vi": "Dạ có. Một ngày làm việc bình thường sẽ như thế nào ạ?"
   },
   {
    "who": "Mr. Reed",
    "en": "You'd join a short team meeting, then work on small projects.",
    "vi": "Em sẽ họp ngắn với nhóm, rồi làm các dự án nhỏ."
   },
   {
    "who": "Trinh",
    "en": "That sounds great. Who would I be working with?",
    "vi": "Nghe hay quá. Em sẽ làm việc cùng ai ạ?"
   },
   {
    "who": "Mr. Reed",
    "en": "Mainly with our design team.",
    "vi": "Chủ yếu với nhóm thiết kế."
   },
   {
    "who": "Trinh",
    "en": "How big is the design team?",
    "vi": "Nhóm thiết kế có bao nhiêu người ạ?"
   },
   {
    "who": "Mr. Reed",
    "en": "There are six people, and they're very friendly.",
    "vi": "Có sáu người, và họ rất thân thiện."
   },
   {
    "who": "Trinh",
    "en": "What do new interns usually find difficult?",
    "vi": "Thực tập sinh mới thường thấy khó ở điểm nào ạ?"
   },
   {
    "who": "Mr. Reed",
    "en": "Good question. At first, there's a lot to learn quickly.",
    "vi": "Câu hỏi hay đấy. Lúc đầu có nhiều thứ phải học nhanh."
   },
   {
    "who": "Trinh",
    "en": "Is there any training in the first week?",
    "vi": "Tuần đầu có được đào tạo không ạ?"
   },
   {
    "who": "Mr. Reed",
    "en": "Yes, and you'd have a mentor to help you.",
    "vi": "Có, và em sẽ có một người hướng dẫn giúp đỡ."
   },
   {
    "who": "Trinh",
    "en": "That's good to know. I like learning from others.",
    "vi": "Biết vậy em yên tâm quá. Em thích học hỏi từ người khác."
   },
   {
    "who": "Mr. Reed",
    "en": "I'm glad to hear that. Anything else?",
    "vi": "Anh rất vui khi nghe vậy. Em còn hỏi gì nữa không?"
   },
   {
    "who": "Trinh",
    "en": "Just one more question. What are the next steps?",
    "vi": "Em hỏi thêm một câu thôi ạ. Các bước tiếp theo là gì ạ?"
   },
   {
    "who": "Mr. Reed",
    "en": "We'll email you by next Wednesday.",
    "vi": "Bên anh sẽ gửi email cho em chậm nhất thứ Tư tuần sau."
   },
   {
    "who": "Trinh",
    "en": "Thank you for your time. I look forward to hearing from you.",
    "vi": "Cảm ơn anh đã dành thời gian. Em mong sớm nhận được tin."
   }
  ],
  "tip": "Chuẩn bị sẵn hai hoặc ba câu hỏi. Nói “No, I don't have any questions” dễ khiến bạn có vẻ chưa quan tâm lắm.",
  "words": [
   {
    "en": "typical",
    "ipa": "/ˈtɪpɪkl/",
    "vi": "điển hình, thường ngày",
    "ex": "It was a typical Monday.",
    "exVi": "Đó là một ngày thứ Hai bình thường."
   },
   {
    "en": "project",
    "ipa": "/ˈprɑːdʒekt/",
    "vi": "dự án",
    "ex": "I'm working on a project.",
    "exVi": "Mình đang làm một dự án."
   },
   {
    "en": "mainly",
    "ipa": "/ˈmeɪnli/",
    "vi": "chủ yếu",
    "ex": "I mainly work from home.",
    "exVi": "Mình chủ yếu làm ở nhà."
   },
   {
    "en": "next step",
    "ipa": "/ˌnekst ˈstep/",
    "vi": "bước tiếp theo",
    "ex": "What's the next step?",
    "exVi": "Bước tiếp theo là gì?"
   },
   {
    "en": "look forward to",
    "ipa": "/lʊk ˈfɔːrwɚd tə/",
    "vi": "mong chờ",
    "ex": "I look forward to meeting you.",
    "exVi": "Tôi mong được gặp bạn."
   },
   {
    "en": "hear from",
    "ipa": "/ˈhɪr frəm/",
    "vi": "nhận được tin từ",
    "ex": "I haven't heard from him.",
    "exVi": "Mình chưa nhận được tin của anh ấy."
   }
  ],
  "speak": [
   {
    "en": "What would a typical day look like?",
    "vi": "Một ngày làm việc bình thường sẽ như thế nào?"
   },
   {
    "en": "What are the next steps?",
    "vi": "Các bước tiếp theo là gì?"
   },
   {
    "en": "I look forward to hearing from you.",
    "vi": "Tôi mong sớm nhận được tin của bạn."
   }
  ],
  "quiz": [
   {
    "q": "“Do you have any questions for us?” Câu đáp nào tốt nhất?",
    "options": [
     "No, nothing.",
     "Yes. What would a typical day look like?",
     "Yes. Can I go home now?"
    ],
    "answer": 1,
    "why": "Một câu hỏi về công việc cho thấy bạn quan tâm thật sự."
   },
   {
    "q": "Điền vào chỗ trống: “I look forward to ___ you.”",
    "options": [
     "meet",
     "met",
     "meeting"
    ],
    "answer": 2,
    "why": "“To” ở đây là giới từ nên đi với động từ thêm -ing."
   },
   {
    "q": "Bạn muốn biết khi nào có kết quả và cần làm gì tiếp.",
    "options": [
     "What are the next steps?",
     "Did I pass?",
     "How much time is it?"
    ],
    "answer": 0,
    "why": "“Next steps” hỏi lịch sự về các bước sau phỏng vấn."
   },
   {
    "q": "“We'll email you by Wednesday” nghĩa là gì?",
    "options": [
     "Sẽ gửi email sau thứ Tư",
     "Sẽ gửi email chậm nhất thứ Tư",
     "Sẽ gửi email mỗi thứ Tư"
    ],
    "answer": 1,
    "why": "“By” đặt ra hạn cuối, giống trong bài Làm việc nhóm."
   }
  ]
 }
};
