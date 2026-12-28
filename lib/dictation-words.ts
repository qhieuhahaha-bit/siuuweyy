import type { Vocab } from "./words";

/** Từ mới trong bài nghe chép. Cấp độ lấy từ dữ liệu cefrpy, phiên âm từ CMU Pronouncing Dictionary. level rỗng: cụm từ. */
export const dictationWords: Record<string, (Vocab & { level: string })[]> = {
  "nc-thoi-quen": [
    {"en": "ridiculous", "ipa": "/rɪˈdɪkjələs/", "vi": "buồn cười, vô lý", "ex": "That hat looks ridiculous.", "exVi": "Cái mũ đó trông thật buồn cười.", "level": "B1"},
    {"en": "attach", "ipa": "/əˈtætʃ/", "vi": "gắn, đính kèm", "ex": "Please attach your photo to the form.", "exVi": "Vui lòng đính ảnh của bạn vào đơn.", "level": "B1"},
    {"en": "panic", "ipa": "/ˈpænɪk/", "vi": "hoảng sợ", "ex": "Stay calm and don't panic.", "exVi": "Bình tĩnh, đừng hoảng.", "level": "B1"},
  ],
  "nc-nong-trai": [
    {"en": "quit", "ipa": "/kwɪt/", "vi": "bỏ, nghỉ việc", "ex": "He quit his job in June.", "exVi": "Anh ấy nghỉ việc hồi tháng Sáu.", "level": "B1"},
    {"en": "decision", "ipa": "/dɪˈsɪʒən/", "vi": "quyết định", "ex": "It was a hard decision.", "exVi": "Đó là một quyết định khó khăn.", "level": "B1"},
    {"en": "disaster", "ipa": "/dɪˈzæstɚ/", "vi": "thảm họa", "ex": "The party was a disaster.", "exVi": "Bữa tiệc là một thảm họa.", "level": "B1"},
    {"en": "supply", "ipa": "/səˈplaɪ/", "vi": "cung cấp", "ex": "They supply milk to schools.", "exVi": "Họ cung cấp sữa cho trường học.", "level": "B2"},
    {"en": "regret", "ipa": "/rəˈɡret/", "vi": "hối hận", "ex": "I regret saying that.", "exVi": "Mình hối hận vì đã nói vậy.", "level": "B1"},
  ],
  "nc-giac-ngu": [
    {"en": "luxury", "ipa": "/ˈlʌɡʒɚi/", "vi": "sự xa xỉ", "ex": "A car is a luxury for me.", "exVi": "Xe hơi là thứ xa xỉ với mình.", "level": "B2"},
    {"en": "necessity", "ipa": "/nəˈsesəti/", "vi": "điều cần thiết", "ex": "Clean water is a necessity.", "exVi": "Nước sạch là điều cần thiết.", "level": "B2"},
    {"en": "remarkably", "ipa": "/rɪˈmɑːrkəbli/", "vi": "đáng kinh ngạc", "ex": "She stayed remarkably calm.", "exVi": "Cô ấy giữ bình tĩnh đáng kinh ngạc.", "level": "B2"},
    {"en": "strengthen", "ipa": "/ˈstreŋθən/", "vi": "củng cố, làm mạnh lên", "ex": "Exercise strengthens your heart.", "exVi": "Tập thể dục giúp tim khỏe hơn.", "level": "B1"},
    {"en": "consistent", "ipa": "/kənˈsɪstənt/", "vi": "nhất quán, đều đặn", "ex": "His work is always consistent.", "exVi": "Công việc của anh ấy luôn đều tay.", "level": "B2"},
  ],
  "nc-rac-nhua": [
    {"en": "approach", "ipa": "/əˈproʊtʃ/", "vi": "cách tiếp cận", "ex": "Let's try a new approach.", "exVi": "Thử cách tiếp cận mới đi.", "level": "B2"},
    {"en": "consume", "ipa": "/kənˈsuːm/", "vi": "tiêu thụ", "ex": "This machine consumes a lot of power.", "exVi": "Máy này tốn nhiều điện.", "level": "B1"},
    {"en": "trivial", "ipa": "/ˈtrɪviəl/", "vi": "vặt vãnh", "ex": "Don't worry about trivial things.", "exVi": "Đừng lo chuyện vặt vãnh.", "level": "B2"},
  ],
  "nc-quyet-dinh": [
    {"en": "inevitably", "ipa": "/ˌɪˈnevətəbli/", "vi": "tất yếu", "ex": "Prices will inevitably rise.", "exVi": "Giá cả tất yếu sẽ tăng.", "level": "B2"},
    {"en": "abundance", "ipa": "/əˈbʌndəns/", "vi": "sự dồi dào", "ex": "There is an abundance of fruit in summer.", "exVi": "Mùa hè trái cây rất dồi dào.", "level": "B1"},
    {"en": "paralyzed", "ipa": "/ˈperəˌlaɪzd/", "vi": "tê liệt", "ex": "He was paralyzed with fear.", "exVi": "Anh ấy cứng đờ vì sợ.", "level": "B1"},
    {"en": "alternative", "ipa": "/ɔːlˈtɝːnətɪv/", "vi": "phương án thay thế", "ex": "Is there an alternative to this plan?", "exVi": "Có phương án nào thay cho kế hoạch này không?", "level": "B1"},
    {"en": "settle for", "ipa": "", "vi": "chấp nhận, bằng lòng với", "ex": "Don't settle for less.", "exVi": "Đừng bằng lòng với ít hơn.", "level": ""},
  ],
  "nc-ngon-ngu-mat-dan": [
    {"en": "perceive", "ipa": "/pɚˈsiːv/", "vi": "nhận thức, cảm nhận", "ex": "Dogs perceive sounds we can't hear.", "exVi": "Chó nhận ra âm thanh ta không nghe được.", "level": "B2"},
    {"en": "preserve", "ipa": "/prəˈzɝːv/", "vi": "bảo tồn", "ex": "We must preserve this forest.", "exVi": "Chúng ta phải bảo tồn khu rừng này.", "level": "B1"},
    {"en": "heritage", "ipa": "/ˈherətədʒ/", "vi": "di sản", "ex": "This song is part of our heritage.", "exVi": "Bài hát này là một phần di sản của chúng ta.", "level": "B2"},
    {"en": "compelling", "ipa": "/kəmˈpelɪŋ/", "vi": "thuyết phục", "ex": "She told a compelling story.", "exVi": "Cô ấy kể một câu chuyện cuốn hút.", "level": "C1"},
    {"en": "comprehensive", "ipa": "/ˌkɑːmpriˈhensɪv/", "vi": "toàn diện, đầy đủ", "ex": "This is a comprehensive guide.", "exVi": "Đây là một cẩm nang đầy đủ.", "level": "B2"},
  ],
};
