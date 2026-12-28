// Khung chương trình. Bài có nội dung trong lib/lessons.ts thì học được, còn lại hiện "Đang soạn".

export type LessonRef = { slug: string; title: string };
export type Unit = { slug: string; title: string; phrase: string; lessons: LessonRef[] };
export type Stage = { id: "sand" | "shallow" | "deep"; name: string; summary: string; units: Unit[] };

const unit = (slug: string, title: string, phrase: string, lessons: [string, string][]): Unit => ({
  slug,
  title,
  phrase,
  lessons: lessons.map(([s, t]) => ({ slug: s, title: t })),
});

export const stages: Stage[] = [
  {
    id: "sand",
    name: "Bờ cát",
    summary: "Dành cho người mất gốc. Câu ngắn, từ quen, nói được ngay.",
    units: [
      unit("chao-hoi", "Chào hỏi và làm quen", "Nice to meet you!", [
        ["chao-nguoi-moi-gap", "Chào người mới gặp"],
        ["hoi-tham-ban-be", "Hỏi thăm bạn bè"],
        ["noi-ve-que-quan", "Nói về quê quán"],
        ["tam-biet-va-hen-gap-lai", "Tạm biệt và hẹn gặp lại"],
      ]),
      unit("so-va-thoi-gian", "Số, giờ và ngày tháng", "What time is it?", [
        ["so-dem-va-so-dien-thoai", "Số đếm và số điện thoại"],
        ["hoi-gio", "Hỏi và nói giờ"],
        ["ngay-trong-tuan", "Ngày trong tuần"],
        ["hen-lich", "Hẹn một buổi gặp"],
      ]),
      unit("gia-dinh-ban-be", "Gia đình và bạn bè", "This is my sister.", [
        ["gioi-thieu-gia-dinh", "Giới thiệu gia đình"],
        ["ta-ngoai-hinh", "Tả ngoại hình"],
        ["noi-ve-tinh-cach", "Nói về tính cách"],
        ["ke-ve-ban-than", "Kể về bạn thân"],
      ]),
      unit("truong-hoc", "Lớp học và đại học", "Can you repeat that?", [
        ["trong-lop-hoc", "Hỏi lại khi chưa hiểu"],
        ["nganh-hoc", "Nói về ngành học"],
        ["lam-viec-nhom", "Làm việc nhóm"],
        ["gap-giang-vien", "Nói chuyện với giảng viên"],
      ]),
    ],
  },
  {
    id: "shallow",
    name: "Nước nông",
    summary: "Các tình huống hằng ngày, có hỏi đáp qua lại nhiều hơn.",
    units: [
      unit("an-uong", "Gọi món và cà phê", "Can I get an iced coffee?", [
        ["goi-ca-phe", "Gọi cà phê"],
        ["goi-mon-o-quan", "Gọi món ở quán ăn"],
        ["di-ung-va-khau-vi", "Dị ứng và khẩu vị"],
        ["thanh-toan", "Xin tính tiền"],
      ]),
      unit("mua-sam", "Mua sắm", "Do you have this in medium?", [
        ["hoi-gia", "Hỏi giá"],
        ["thu-do", "Thử đồ và đổi cỡ"],
        ["doi-tra", "Đổi và trả hàng"],
        ["o-sieu-thi", "Ở siêu thị"],
      ]),
      unit("di-lai", "Hỏi đường và đi lại", "How do I get there?", [
        ["hoi-duong", "Hỏi đường"],
        ["bat-xe", "Đi xe công nghệ và taxi"],
        ["xe-buyt-tau", "Xe buýt và tàu"],
        ["o-san-bay", "Ở sân bay"],
      ]),
      unit("nha-tro", "Thuê trọ và nhà cửa", "Is the room still available?", [
        ["hoi-thue-phong", "Hỏi thuê phòng"],
        ["ta-can-phong", "Tả căn phòng"],
        ["bao-hong-hoc", "Báo đồ hỏng"],
        ["o-cung-ban", "Nói chuyện với bạn cùng phòng"],
      ]),
    ],
  },
  {
    id: "deep",
    name: "Nước sâu",
    summary: "Nói dài hơn, nêu ý kiến và xử lý tình huống bất ngờ.",
    units: [
      unit("so-thich", "Sở thích và rủ đi chơi", "Are you free this weekend?", [
        ["noi-ve-so-thich", "Nói về sở thích"],
        ["ru-di-choi", "Rủ và nhận lời"],
        ["tu-choi-lich-su", "Từ chối lịch sự"],
        ["ban-ve-phim", "Bàn về một bộ phim"],
      ]),
      unit("suc-khoe", "Sức khỏe và gặp bác sĩ", "I don't feel well.", [
        ["noi-minh-bi-om", "Nói mình bị ốm"],
        ["dat-lich-kham", "Đặt lịch khám"],
        ["ta-trieu-chung", "Tả triệu chứng"],
        ["o-nha-thuoc", "Ở nhà thuốc"],
      ]),
      unit("dien-thoai", "Điện thoại và tin nhắn", "Could you speak up a little?", [
        ["bat-may", "Bắt máy và chuyển máy"],
        ["de-lai-loi-nhan", "Để lại lời nhắn"],
        ["khi-nghe-khong-ro", "Khi nghe không rõ"],
        ["nhan-tin", "Nhắn tin tự nhiên"],
      ]),
      unit("phong-van", "Phỏng vấn thực tập", "Tell me about yourself.", [
        ["gioi-thieu-ban-than", "Giới thiệu bản thân"],
        ["diem-manh-diem-yeu", "Điểm mạnh và điểm yếu"],
        ["ke-kinh-nghiem", "Kể một trải nghiệm"],
        ["hoi-nha-tuyen-dung", "Đặt câu hỏi cho nhà tuyển dụng"],
      ]),
    ],
  },
];

export const units = stages.flatMap((s) => s.units);

export function findLesson(stages: Stage[], slug: string) {
  for (const stage of stages)
    for (const u of stage.units) {
      const index = u.lessons.findIndex((l) => l.slug === slug);
      if (index >= 0) return { stage, unit: u, lesson: u.lessons[index], next: u.lessons[index + 1] };
    }
}

/** Chỉ giữ những bài đã có nội dung. */
export const onlyReady = (list: Stage[], ready: string[]): Stage[] => list.map((s) => ({ ...s, units: s.units.map((u) => ({ ...u, lessons: u.lessons.filter((l) => ready.includes(l.slug)) })).filter((u) => u.lessons.length) }));
