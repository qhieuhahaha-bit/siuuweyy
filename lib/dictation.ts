import type { Band } from "./shadowing";

/** src: đoạn cắt từ bản tin thật. Không có src thì nghe bản thu của trang. */
export type Segment = { en: string; vi: string; src?: string; at?: [number, number]; mark?: { p: string; t?: number[] } };
export type Dictation = {
  id: string; band: Band; title: string; about: string; voice: "f" | "m";
  segments: Segment[];
  source?: { title: string; link: string };
  /** Nghĩa do máy dịch. */
  auto?: boolean;
};
const own = (id: string, band: Band, voice: "f" | "m", title: string, about: string, text: string): Dictation => ({
  id, band, voice, title, about,
  segments: text.trim().split("\n").map((l) => { const [en, vi] = l.split("|"); return { en, vi }; }),
});
/** Giọng thật từ VOA Learning English. Chữ và âm thanh của VOA thuộc phạm vi công cộng, dùng lại thì ghi nguồn:
 *  https://learningenglish.voanews.com/p/6861.html. Không dùng bài lấy lại của AP, Reuters, AFP. */
const real = (id: string, band: Band, title: string, about: string, source: Dictation["source"], text: string): Dictation => {
  const d = own(id, band, "f", title, about, text);
  return { ...d, source, segments: d.segments.map((s, i) => ({ ...s, src: `/giong-that/${id}-${i + 1}.mp3` })) };
};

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
  real("voa-mon-tu", "B1", "Món ăn và chữ “dish”", "Một từ quen thuộc với nhiều nghĩa.", { title: "How to 'Dish Up' Something Good", link: "https://learningenglish.voanews.com/a/how-to-dish-up-something-good/7980848.html" }, `
A dish can be the object on which you serve food.|Từ “dish” có thể là vật bạn dùng để đựng đồ ăn.
But, a dish can also mean a specially prepared food.|Nhưng “dish” cũng có thể là một món được chế biến riêng.
Do you have a signature dish?|Bạn có món tủ nào không?
Our signature is how we sign our names.|Chữ ký là cách ta viết tên mình.
So, a signature dish is a dish we are known for making well.|Vì vậy món tủ là món mà ai cũng biết ta nấu ngon.
In a way, it identifies us.|Theo một cách nào đó, nó nói lên ta là ai.
My signature dish is sweet potato rosemary dinner rolls.|Món tủ của tôi là bánh mì cuộn khoai lang và hương thảo.
I am often asked to make them, especially for holiday parties.|Tôi thường được nhờ làm món này, nhất là cho các bữa tiệc dịp lễ.`),
  real("voa-om-viec", "B1", "Ôm quá nhiều việc", "Khi cuộc sống bận tới mức quá sức.", { title: "Sometimes We 'Spread Ourself Too Thin'", link: "https://learningenglish.voanews.com/a/sometimes-we-spread-ourself-too-thin-/7940837.html" }, `
Taking care of our health is also important.|Chăm sóc sức khỏe của mình cũng quan trọng.
And let’s not forget about our personal projects, our interests, and our friendships.|Và đừng quên những dự án riêng, sở thích và tình bạn của chúng ta.
With everything on our plate, it is easy to feel overwhelmed, overextended, and overcommitted.|Khi có quá nhiều việc phải lo, ta dễ thấy ngợp, quá tải và ôm đồm.
However, if we try to do too much, we may spread ourselves too thin.|Tuy nhiên, nếu cố làm quá nhiều, ta có thể bị dàn trải quá mức.
This expression means we have taken on too much.|Cụm này nghĩa là ta đã nhận quá nhiều việc.
We are pushed to the limit.|Ta bị đẩy tới giới hạn.
People who are spread too thin, take on too many jobs, projects, or goals.|Người bị dàn trải quá mức nhận quá nhiều công việc, dự án hoặc mục tiêu.
The heavy load requires more energy or attention than they possess.|Gánh nặng đó cần nhiều sức lực và sự chú ý hơn mức họ có.`),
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
  real("voa-yellowstone", "B2", "Dưới lòng Yellowstone", "Công viên quốc gia nằm trên một siêu núi lửa.", { title: "Yellowstone: The World’s First National Park", link: "https://learningenglish.voanews.com/a/yellowstone-the-world-s-first-national-park/7974034.html" }, `
Most of the park lies within the western state of Wyoming.|Phần lớn công viên nằm trong bang Wyoming ở miền Tây.
The park is unusual because of what lies underneath it.|Công viên này khác thường vì những gì nằm bên dưới nó.
It sits on top of an ancient super volcano, known as the Yellowstone Caldera.|Nó nằm trên một siêu núi lửa cổ, có tên là hõm chảo Yellowstone.
The caldera remains an active volcano.|Hõm chảo này vẫn là một núi lửa đang hoạt động.
A lake of hot liquid rock is about six kilometers under the park.|Một hồ đá lỏng nóng nằm sâu khoảng sáu ki-lô-mét dưới công viên.
Experts say this lake is under huge amounts of pressure.|Các chuyên gia nói hồ này chịu áp suất cực lớn.
The pressure and heat cause geysers to shoot hot water out of the ground and mud to boil at Yellowstone.|Áp suất và sức nóng làm mạch nước phun nước nóng lên khỏi mặt đất và làm bùn sôi ở Yellowstone.`),
  real("voa-shadowing", "B2", "Vì sao nên shadowing", "Một giáo viên phát âm giải thích.", { title: "Improve Your Pronunciation By 'Shadowing' Others", link: "https://learningenglish.voanews.com/a/improve-your-english-pronunciation-shadowing-others/3339007.html" }, `
Yoshida wants English learners to look for details that are important to native speakers.|Yoshida muốn người học tiếng Anh tìm những chi tiết quan trọng với người bản xứ.
These details are not only sounds, she notes.|Bà lưu ý rằng những chi tiết này không chỉ là âm.
Native speakers also communicate by using pauses, and by saying some words more forcefully than others.|Người bản xứ còn truyền đạt bằng cách ngắt nghỉ và nhấn một số từ mạnh hơn những từ khác.
As a result, native speakers might not understand an English learner even if the learner pronounces sounds correctly.|Vì vậy, người bản xứ có thể không hiểu người học, kể cả khi người học phát âm đúng từng âm.`),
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
