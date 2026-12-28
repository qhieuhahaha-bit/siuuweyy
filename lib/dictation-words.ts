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
  "voa-mon-tu": [
    {"en": "object", "ipa": "/ˈɑːbdʒekt/", "vi": "đồ vật", "ex": "What is that strange object?", "exVi": "Cái vật lạ kia là gì vậy?", "level": "B2"},
    {"en": "identify", "ipa": "/aɪˈdentəˌfaɪ/", "vi": "nhận ra, xác định", "ex": "Can you identify this plant?", "exVi": "Bạn nhận ra cây này không?", "level": "B2"},
    {"en": "signature", "ipa": "/ˈsɪɡnətʃɚ/", "vi": "chữ ký", "ex": "Your signature goes here.", "exVi": "Bạn ký tên ở đây.", "level": "B1"},
    {"en": "signature dish", "ipa": "", "vi": "món tủ", "ex": "Fish soup is my mom's signature dish.", "exVi": "Canh cá là món tủ của mẹ mình.", "level": ""},
    {"en": "be known for", "ipa": "", "vi": "nổi tiếng vì", "ex": "This town is known for its coffee.", "exVi": "Thị trấn này nổi tiếng vì cà phê.", "level": ""},
  ],
  "voa-om-viec": [
    {"en": "overwhelmed", "ipa": "/ˌoʊvɚˈwelmd/", "vi": "ngợp, quá tải", "ex": "I feel overwhelmed at work.", "exVi": "Mình thấy ngợp với công việc.", "level": "B1"},
    {"en": "possess", "ipa": "/pəˈzes/", "vi": "có, sở hữu", "ex": "She possesses a great sense of humor.", "exVi": "Cô ấy có khiếu hài hước.", "level": "B1"},
    {"en": "energy", "ipa": "/ˈenɚdʒi/", "vi": "sức lực, năng lượng", "ex": "I have no energy today.", "exVi": "Hôm nay mình chẳng còn sức.", "level": "B2"},
    {"en": "religious", "ipa": "/rɪˈlɪdʒəs/", "vi": "thuộc tôn giáo", "ex": "It is a religious holiday.", "exVi": "Đó là một ngày lễ tôn giáo.", "level": "B1"},
    {"en": "spread yourself too thin", "ipa": "", "vi": "ôm quá nhiều việc cùng lúc", "ex": "Don't spread yourself too thin this term.", "exVi": "Kỳ này đừng ôm quá nhiều việc.", "level": ""},
    {"en": "push to the limit", "ipa": "", "vi": "đẩy tới giới hạn", "ex": "The race pushed him to the limit.", "exVi": "Cuộc đua đẩy anh ấy tới giới hạn.", "level": ""},
  ],
  "voa-yellowstone": [
    {"en": "volcano", "ipa": "/vɑːlˈkeɪnoʊ/", "vi": "núi lửa", "ex": "The volcano is still active.", "exVi": "Ngọn núi lửa vẫn còn hoạt động.", "level": "B1"},
    {"en": "underneath", "ipa": "/ˌʌndɚˈniːθ/", "vi": "bên dưới", "ex": "The key is underneath the mat.", "exVi": "Chìa khóa ở dưới tấm thảm.", "level": "B2"},
    {"en": "liquid", "ipa": "/ˈlɪkwəd/", "vi": "chất lỏng", "ex": "This liquid turns blue when heated.", "exVi": "Chất lỏng này chuyển xanh khi đun nóng.", "level": "B1"},
    {"en": "under pressure", "ipa": "", "vi": "chịu áp suất, chịu áp lực", "ex": "She stays calm under pressure.", "exVi": "Cô ấy vẫn bình tĩnh khi chịu áp lực.", "level": ""},
  ],
  "voa-shadowing": [
    {"en": "forcefully", "ipa": "/ˈfɔːrsfəli/", "vi": "một cách mạnh mẽ", "ex": "She spoke forcefully about the problem.", "exVi": "Cô ấy nói rất mạnh mẽ về vấn đề đó.", "level": "B2"},
    {"en": "pause", "ipa": "/pɔːz/", "vi": "quãng ngừng", "ex": "There was a long pause.", "exVi": "Có một quãng ngừng dài.", "level": "B1"},
    {"en": "as a result", "ipa": "", "vi": "kết quả là", "ex": "It rained. As a result, we stayed home.", "exVi": "Trời mưa, thế là bọn mình ở nhà.", "level": ""},
  ],
};
