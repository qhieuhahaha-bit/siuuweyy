import type { Vocab } from "./words";

/** Từ mới trong bài shadowing. Cấp độ lấy từ dữ liệu cefrpy, phiên âm từ CMU Pronouncing Dictionary. level rỗng: cụm từ. */
export const shadowWords: Record<string, (Vocab & { level: string })[]> = {
  "sh-chuyen-di": [
    {"en": "ignore", "ipa": "/ˌɪɡˈnɔːr/", "vi": "bỏ qua, phớt lờ", "ex": "Don't ignore the red light.", "exVi": "Đừng phớt lờ đèn đỏ.", "level": "B1"},
    {"en": "forecast", "ipa": "/ˈfɔːrkæst/", "vi": "dự báo", "ex": "The forecast says it will be sunny.", "exVi": "Dự báo nói trời sẽ nắng.", "level": "B1"},
    {"en": "upset", "ipa": "/əpˈset/", "vi": "buồn bực", "ex": "She was upset about her exam.", "exVi": "Cô ấy buồn bực vì bài thi.", "level": "B1"},
    {"en": "generous", "ipa": "/ˈdʒenɚəs/", "vi": "hào phóng, rộng lượng", "ex": "My neighbor is very generous.", "exVi": "Hàng xóm của mình rất hào phóng.", "level": "B1"},
    {"en": "eventually", "ipa": "/ɪˈventʃəwəli/", "vi": "cuối cùng, rốt cuộc", "ex": "We eventually found the hotel.", "exVi": "Rốt cuộc tụi mình cũng tìm ra khách sạn.", "level": "B1"},
  ],
  "sh-hoc-tieng-anh": [
    {"en": "rarely", "ipa": "/ˈrerli/", "vi": "hiếm khi", "ex": "He rarely eats out.", "exVi": "Anh ấy hiếm khi ăn ngoài.", "level": "B1"},
    {"en": "confidence", "ipa": "/ˈkɑːnfədəns/", "vi": "sự tự tin", "ex": "Speaking every day builds confidence.", "exVi": "Nói mỗi ngày giúp bạn tự tin hơn.", "level": "B1"},
    {"en": "hesitate", "ipa": "/ˈhezəˌteɪt/", "vi": "do dự, ngập ngừng", "ex": "Don't hesitate to ask questions.", "exVi": "Đừng ngại đặt câu hỏi.", "level": "B1"},
    {"en": "give up", "ipa": "", "vi": "bỏ cuộc", "ex": "Never give up on your dream.", "exVi": "Đừng bao giờ từ bỏ ước mơ.", "level": ""},
  ],
  "sh-ban-be": [
    {"en": "sincerely", "ipa": "/sɪnˈsɪrli/", "vi": "một cách chân thành", "ex": "She sincerely thanked her teacher.", "exVi": "Cô ấy chân thành cảm ơn giáo viên.", "level": "B2"},
    {"en": "mix up", "ipa": "", "vi": "nhầm lẫn", "ex": "I always mix up their names.", "exVi": "Mình lúc nào cũng nhầm tên họ.", "level": ""},
    {"en": "make it up to", "ipa": "", "vi": "bù đắp cho ai", "ex": "I'll make it up to you tomorrow.", "exVi": "Mai mình sẽ bù cho bạn.", "level": ""},
  ],
  "sh-lam-tu-xa": [
    {"en": "personally", "ipa": "/ˈpɝːsənəli/", "vi": "theo ý riêng của tôi", "ex": "Personally, I prefer tea.", "exVi": "Riêng mình thì thích trà hơn.", "level": "B1"},
    {"en": "productive", "ipa": "/prəˈdʌktɪv/", "vi": "năng suất, hiệu quả", "ex": "I'm most productive in the morning.", "exVi": "Mình làm việc hiệu quả nhất vào buổi sáng.", "level": "B1"},
    {"en": "employee", "ipa": "/emˈplɔɪi/", "vi": "nhân viên", "ex": "The company has fifty employees.", "exVi": "Công ty có năm mươi nhân viên.", "level": "B2"},
    {"en": "compromise", "ipa": "/ˈkɑːmprəˌmaɪz/", "vi": "sự nhượng bộ đôi bên", "ex": "They finally reached a compromise.", "exVi": "Cuối cùng họ cũng tìm được điểm chung.", "level": "B2"},
    {"en": "fair enough", "ipa": "", "vi": "cũng đúng, hợp lý", "ex": "Fair enough. Let's try your way.", "exVi": "Cũng đúng. Thử cách của bạn đi.", "level": ""},
  ],
  "sh-mang-xa-hoi": [
    {"en": "delete", "ipa": "/dɪˈliːt/", "vi": "xóa", "ex": "Please delete that photo.", "exVi": "Làm ơn xóa tấm ảnh đó đi.", "level": "B1"},
    {"en": "entire", "ipa": "/ɪnˈtaɪɚ/", "vi": "toàn bộ", "ex": "We spent the entire day at home.", "exVi": "Tụi mình ở nhà cả ngày.", "level": "B1"},
    {"en": "otherwise", "ipa": "/ˈʌðɚˌwaɪz/", "vi": "nếu không thì", "ex": "Hurry up; otherwise, we'll be late.", "exVi": "Nhanh lên, nếu không mình sẽ trễ.", "level": "B1"},
    {"en": "on purpose", "ipa": "", "vi": "có chủ đích, cố ý", "ex": "He didn't do it on purpose.", "exVi": "Anh ấy không cố ý làm vậy.", "level": ""},
    {"en": "end up", "ipa": "", "vi": "rốt cuộc lại", "ex": "We ended up staying home.", "exVi": "Rốt cuộc tụi mình lại ở nhà.", "level": ""},
  ],
  "sh-doi-nganh": [
    {"en": "major", "ipa": "/ˈmeɪdʒɚ/", "vi": "ngành học chính", "ex": "My major is economics.", "exVi": "Ngành chính của mình là kinh tế.", "level": "B1"},
    {"en": "doubt", "ipa": "/daʊt/", "vi": "sự nghi ngờ, nghi ngờ", "ex": "I doubt he will come.", "exVi": "Mình nghi là anh ấy sẽ không tới.", "level": "B1"},
    {"en": "current", "ipa": "/ˈkɝːənt/", "vi": "hiện tại", "ex": "What is your current job?", "exVi": "Công việc hiện tại của bạn là gì?", "level": "B1"},
    {"en": "lose track of time", "ipa": "", "vi": "quên cả thời gian", "ex": "I lose track of time when I read.", "exVi": "Khi đọc sách mình quên cả thời gian.", "level": ""},
  ],
  "sh-tri-tue-nhan-tao": [
    {"en": "integral", "ipa": "/ˈɪntəɡrəl/", "vi": "không thể thiếu", "ex": "Music is an integral part of her life.", "exVi": "Âm nhạc là phần không thể thiếu trong đời cô ấy.", "level": "C1"},
    {"en": "undermine", "ipa": "/ˌʌndɚˈmaɪn/", "vi": "làm suy yếu", "ex": "Lies undermine trust.", "exVi": "Nói dối làm suy yếu lòng tin.", "level": "C1"},
    {"en": "legitimate", "ipa": "/ləˈdʒɪtəmət/", "vi": "chính đáng, hợp pháp", "ex": "That's a legitimate question.", "exVi": "Đó là một câu hỏi chính đáng.", "level": "B2"},
    {"en": "exaggerate", "ipa": "/ɪɡˈzædʒɚˌeɪt/", "vi": "phóng đại", "ex": "He tends to exaggerate his problems.", "exVi": "Anh ấy hay phóng đại vấn đề của mình.", "level": "B2"},
    {"en": "evaluate", "ipa": "/ɪˈvæljuːˌeɪt/", "vi": "đánh giá", "ex": "Teachers evaluate students every term.", "exVi": "Giáo viên đánh giá học sinh mỗi học kỳ.", "level": "B2"},
    {"en": "sophisticated", "ipa": "/səˈfɪstəˌkeɪtɪd/", "vi": "tinh vi, phức tạp", "ex": "This is a sophisticated machine.", "exVi": "Đây là một cỗ máy tinh vi.", "level": "B2"},
  ],
  "sh-dam-phan": [
    {"en": "genuinely", "ipa": "/ˈdʒenjəwənli/", "vi": "thật sự, thật lòng", "ex": "I'm genuinely happy for you.", "exVi": "Mình thật lòng mừng cho bạn.", "level": "B2"},
    {"en": "rigid", "ipa": "/ˈrɪdʒəd/", "vi": "cứng nhắc", "ex": "The rules here are too rigid.", "exVi": "Quy định ở đây quá cứng nhắc.", "level": "B2"},
    {"en": "flexibility", "ipa": "/ˌfleksəˈbɪləti/", "vi": "sự linh hoạt", "ex": "This job offers a lot of flexibility.", "exVi": "Công việc này rất linh hoạt.", "level": "B2"},
    {"en": "feasible", "ipa": "/ˈfiːzəbəl/", "vi": "khả thi", "ex": "Your plan sounds feasible.", "exVi": "Kế hoạch của bạn nghe khả thi đấy.", "level": "C1"},
    {"en": "clarify", "ipa": "/ˈklerəˌfaɪ/", "vi": "làm rõ", "ex": "Could you clarify that point?", "exVi": "Bạn làm rõ điểm đó được không?", "level": "B2"},
  ],
  "sh-that-bai": [
    {"en": "collapse", "ipa": "/kəˈlæps/", "vi": "sụp đổ", "ex": "The old bridge collapsed.", "exVi": "Cây cầu cũ đã sụp.", "level": "B2"},
    {"en": "devastating", "ipa": "/ˈdevəˌsteɪtɪŋ/", "vi": "tàn khốc, gây đau đớn", "ex": "The storm was devastating.", "exVi": "Cơn bão thật tàn khốc.", "level": "B1"},
    {"en": "outcome", "ipa": "/ˈaʊtkʌm/", "vi": "kết quả", "ex": "Nobody knows the outcome yet.", "exVi": "Chưa ai biết kết quả.", "level": "B2"},
    {"en": "preoccupied", "ipa": "/priˈɑːkjəˌpaɪd/", "vi": "bận tâm, mải nghĩ", "ex": "She seems preoccupied today.", "exVi": "Hôm nay cô ấy có vẻ bận tâm chuyện gì đó.", "level": "B2"},
    {"en": "neglect", "ipa": "/nəˈɡlekt/", "vi": "bỏ bê", "ex": "Don't neglect your health.", "exVi": "Đừng bỏ bê sức khỏe.", "level": "B2"},
    {"en": "from the outset", "ipa": "", "vi": "ngay từ đầu", "ex": "It was clear from the outset.", "exVi": "Mọi thứ đã rõ ngay từ đầu.", "level": ""},
  ],
};
