import type { Vocab } from "./words";
import type { Band } from "./shadowing";

/** Bài nghe chép. Có video thì mỗi đoạn là một khoảng thời gian trong video, không thì là bản thu của trang. */
export type Segment = { en: string; vi: string; from?: number; to?: number };
export type Dictation = {
  id: string; band: Band; title: string; about: string; voice: "f" | "m";
  segments: Segment[]; words: (Vocab & { level: string })[];
  video?: { id: string; title: string; by: string; link: string };
};
const own = (id: string, band: Band, voice: "f" | "m", title: string, about: string, text: string): Dictation => ({
  id, band, voice, title, about, words: [],
  segments: text.trim().split("\n").map((l) => { const [en, vi] = l.split("|"); return { en, vi }; }),
});

export const dictations: Dictation[] = [
  own("nc-phong-cua-toi", "A1", "f", "Phòng của tôi", "Một căn phòng nhỏ ở nhà trọ.", `
My room is small, but I love it.|Phòng mình nhỏ nhưng mình rất thích.
There is a bed next to the window.|Có một chiếc giường cạnh cửa sổ.
My desk is under a big map.|Bàn học của mình ở dưới một tấm bản đồ lớn.
I have a lot of books.|Mình có nhiều sách.
In the evening, I sit here and study.|Buổi tối mình ngồi đây học bài.
Sometimes I just listen to music.|Thỉnh thoảng mình chỉ nghe nhạc thôi.`),
  own("nc-cuoi-tuan", "A1", "m", "Cuối tuần của Tom", "Tom kể về ngày Chủ nhật.", `
On Sunday morning, I get up late.|Sáng Chủ nhật mình dậy muộn.
I make eggs and coffee for my family.|Mình làm trứng và pha cà phê cho cả nhà.
Then we go to the park.|Sau đó cả nhà ra công viên.
My son plays football with his friends.|Con trai mình đá bóng với bạn.
My wife and I walk and talk.|Vợ chồng mình đi dạo và nói chuyện.
It is my favorite day of the week.|Đó là ngày mình thích nhất trong tuần.`),
  own("nc-chuyen-nha", "A2", "f", "Chuyển nhà", "Một buổi sáng chuyển nhà nhiều việc.", `
Last Saturday, I moved to a new apartment.|Thứ Bảy vừa rồi mình chuyển sang căn hộ mới.
My brother brought his truck and helped me.|Anh trai mang xe tải tới giúp mình.
We carried heavy boxes all morning.|Hai anh em khiêng thùng nặng suốt buổi sáng.
I broke two plates, but nobody was angry.|Mình làm vỡ hai cái đĩa nhưng không ai giận.
The new place is closer to my office.|Chỗ mới gần công ty mình hơn.
Next week, I'm going to invite my friends for dinner.|Tuần sau mình định mời bạn bè tới ăn tối.`),
  own("nc-o-san-bay", "A2", "m", "Thông báo ở sân bay", "Chuyến bay bị đổi cổng.", `
Good afternoon, ladies and gentlemen.|Kính chào quý khách.
The flight to Singapore is delayed.|Chuyến bay đi Singapore bị hoãn.
The new departure time is half past four.|Giờ khởi hành mới là bốn giờ rưỡi.
Please wait near gate twelve.|Mời quý khách đợi gần cổng mười hai.
You can get free water at the information desk.|Quý khách có thể nhận nước miễn phí ở quầy thông tin.
We are sorry for the trouble.|Chúng tôi xin lỗi vì sự bất tiện.`),
  own("nc-thoi-quen", "B1", "f", "Xây một thói quen", "Vì sao bắt đầu nhỏ lại hiệu quả.", `
Most people fail to build a new habit because they start too big.|Phần lớn mọi người không xây được thói quen mới vì bắt đầu quá lớn.
Instead of running for an hour, just put on your shoes.|Thay vì chạy một tiếng, chỉ cần xỏ giày vào.
It sounds ridiculous, but it removes the pressure.|Nghe thật buồn cười, nhưng nó xóa đi áp lực.
Once you are outside, you usually continue.|Khi đã ra ngoài, bạn thường sẽ đi tiếp.
Choose a regular time, and attach the habit to something familiar.|Hãy chọn một giờ cố định và gắn thói quen với điều gì đó quen thuộc.
If you miss a day, don't panic; simply return to it tomorrow.|Nếu lỡ một ngày, đừng hoảng, mai chỉ cần quay lại.`),
  own("nc-nong-trai", "B1", "m", "Rời thành phố", "Một người bỏ việc văn phòng để làm nông.", `
Five years ago, I quit my job in the city and bought a small farm.|Năm năm trước, mình bỏ việc ở thành phố và mua một nông trại nhỏ.
At first, my parents strongly disagreed with my decision.|Ban đầu bố mẹ phản đối quyết định của mình kịch liệt.
I had no experience, and the first harvest was a disaster.|Mình chẳng có kinh nghiệm, và vụ đầu tiên là một thảm họa.
Fortunately, my neighbors shared their knowledge with me.|May mắn là hàng xóm đã chia sẻ hiểu biết của họ với mình.
Now I supply vegetables to several local restaurants.|Giờ mình cung cấp rau cho vài nhà hàng trong vùng.
I earn less than before, but I've never regretted it.|Mình kiếm được ít hơn trước, nhưng chưa bao giờ hối hận.`),
  own("nc-giac-ngu", "B2", "f", "Vì sao cần ngủ đủ?", "Giấc ngủ và trí nhớ.", `
We often treat sleep as a luxury rather than a necessity.|Chúng ta thường coi giấc ngủ là thứ xa xỉ hơn là điều cần thiết.
In reality, your brain remains remarkably active at night.|Thực ra, ban đêm não bạn vẫn hoạt động rất mạnh.
It processes what you have learned and strengthens your memory.|Nó xử lý những gì bạn đã học và củng cố trí nhớ.
When you stay up late to study, you may actually undermine your own efforts.|Khi thức khuya để học, có thể bạn đang làm hại chính nỗ lực của mình.
A consistent bedtime is far more effective than sleeping in on weekends.|Giờ ngủ đều đặn hiệu quả hơn nhiều so với ngủ nướng cuối tuần.
So before your next exam, consider closing your books a little earlier.|Vậy nên trước kỳ thi tới, hãy cân nhắc gấp sách sớm hơn một chút.`),
  own("nc-rac-nhua", "B2", "m", "Chuyện chai nhựa", "Vì sao tái chế thôi là chưa đủ.", `
Every plastic bottle has a longer story than we imagine.|Mỗi chai nhựa đều có câu chuyện dài hơn ta tưởng.
It takes seconds to use, yet it can survive for centuries.|Dùng nó chỉ mất vài giây, nhưng nó có thể tồn tại hàng thế kỷ.
Recycling helps, but it is hardly a complete solution.|Tái chế có ích, nhưng khó có thể là giải pháp trọn vẹn.
Much of our waste is never collected in the first place.|Phần nhiều rác của chúng ta vốn chẳng bao giờ được thu gom.
The most practical approach is to reduce what we consume.|Cách thực tế nhất là giảm những gì ta tiêu dùng.
Carrying your own bottle may seem trivial, but habits spread quickly.|Mang theo chai riêng có vẻ nhỏ nhặt, nhưng thói quen lan rất nhanh.`),
  own("nc-quyet-dinh", "C1", "f", "Quá nhiều lựa chọn", "Khi càng nhiều lựa chọn càng khó hài lòng.", `
We tend to assume that more choice inevitably leads to greater happiness.|Ta thường cho rằng nhiều lựa chọn hơn tất yếu dẫn tới hạnh phúc hơn.
Yet an abundance of options can leave us paralyzed.|Thế nhưng quá nhiều phương án có thể khiến ta tê liệt.
We hesitate, compare, and scrutinize every minor detail.|Ta chần chừ, so sánh và soi xét từng chi tiết nhỏ.
Even after deciding, we are haunted by the alternatives we rejected.|Ngay cả khi đã quyết, ta vẫn bị ám ảnh bởi những phương án mình đã bỏ.
Perhaps the wisest strategy is to settle for what is good enough.|Có lẽ chiến lược khôn ngoan nhất là chấp nhận điều đủ tốt.
Contentment, after all, has little to do with perfection.|Suy cho cùng, sự mãn nguyện chẳng liên quan mấy tới sự hoàn hảo.`),
  own("nc-ngon-ngu-mat-dan", "C1", "m", "Khi một ngôn ngữ biến mất", "Điều mất đi cùng một ngôn ngữ.", `
When a language disappears, we lose far more than vocabulary.|Khi một ngôn ngữ biến mất, ta mất nhiều hơn vốn từ rất nhiều.
Each one embodies a unique way of perceiving the world.|Mỗi ngôn ngữ là hiện thân của một cách riêng để nhìn thế giới.
Some communities have distinct terms for dozens of plants that science has barely documented.|Có cộng đồng có tên gọi riêng cho hàng chục loài cây mà khoa học hầu như chưa ghi chép.
Preserving that heritage requires more than recording elderly speakers.|Gìn giữ di sản ấy đòi hỏi nhiều hơn việc ghi âm những người già.
Children must have a compelling reason to use the language daily.|Trẻ em phải có lý do thuyết phục để dùng ngôn ngữ đó mỗi ngày.
Otherwise, even the most comprehensive archive remains silent.|Nếu không, ngay cả kho lưu trữ đầy đủ nhất cũng chỉ im lặng.`),
];
