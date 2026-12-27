-- Trang quản trị: người quản trị, bài học, và danh sách học viên.

-- 1. Người quản trị. Chỉ thêm được bằng SQL Editor, không có cách nào tự thêm từ website.
create table public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade
);
alter table public.admins enable row level security;
revoke all on public.admins from anon, authenticated;

create function public.is_admin() returns boolean
  language sql stable security definer set search_path = ''
  as $$ select exists (select 1 from public.admins where user_id = (select auth.uid())) $$;
revoke all on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

-- 2. Bài học
create table public.lessons (
  slug text primary key check (slug ~ '^[a-z0-9-]{1,80}$'),
  unit_slug text not null check (unit_slug ~ '^[a-z0-9-]{1,80}$'),
  title text not null check (char_length(title) between 1 and 120),
  status text not null default 'draft' check (status in ('draft', 'published')),
  content jsonb not null check (jsonb_typeof(content) = 'object' and pg_column_size(content) < 100000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create function public.touch_updated_at() returns trigger
  language plpgsql set search_path = ''
  as $$ begin new.updated_at = now(); return new; end $$;
create trigger lessons_touch before update on public.lessons
  for each row execute function public.touch_updated_at();

alter table public.lessons enable row level security;
create policy "Ai cũng đọc được bài đã đăng" on public.lessons
  for select to anon, authenticated using (status = 'published');
create policy "Quản trị toàn quyền với bài học" on public.lessons
  for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
revoke all on public.lessons from anon, authenticated;
grant select on public.lessons to anon, authenticated;
grant insert, update, delete on public.lessons to authenticated;

-- 3. Danh sách học viên, chỉ trả về dữ liệu cho người quản trị
create function public.admin_learners()
  returns table (email text, joined_at timestamptz, lessons_done bigint, last_done_at timestamptz)
  language plpgsql stable security definer set search_path = ''
  as $$
begin
  if not public.is_admin() then
    raise exception 'Không có quyền' using errcode = '42501';
  end if;
  return query
    select u.email::text, u.created_at, count(p.lesson_slug), max(p.completed_at)
    from auth.users u left join public.lesson_progress p on p.user_id = u.id
    group by u.id, u.email, u.created_at
    order by u.created_at desc
    limit 500;
end $$;
revoke all on function public.admin_learners() from public, anon;
grant execute on function public.admin_learners() to authenticated;

-- 4. Các bài đã có sẵn trên website
insert into public.lessons (slug, unit_slug, title, status, content) values
  ('chao-nguoi-moi-gap', 'chao-hoi', 'Chào người mới gặp', 'published', $bai${"goal":"Chào, nói tên và đáp lại khi gặp một người lần đầu.","scene":"Buổi học đầu tiên. Linh ngồi cạnh Tom, một sinh viên trao đổi.","dialogue":[{"who":"Tom","en":"Hi! Is this seat free?","vi":"Chào bạn! Chỗ này còn trống không?"},{"who":"Linh","en":"Yes, it is. Please sit down.","vi":"Còn, bạn ngồi đi."},{"who":"Tom","en":"Thanks. I'm Tom. What's your name?","vi":"Cảm ơn. Mình là Tom. Bạn tên gì?"},{"who":"Linh","en":"My name is Linh. Nice to meet you!","vi":"Mình tên là Linh. Rất vui được gặp bạn!"},{"who":"Tom","en":"Nice to meet you too. Are you a new student?","vi":"Mình cũng rất vui được gặp bạn. Bạn là sinh viên mới à?"},{"who":"Linh","en":"Yes, I am. It's my first day.","vi":"Đúng rồi. Hôm nay là ngày đầu tiên của mình."}],"tip":"“Nice to meet you” chỉ dùng cho lần gặp đầu tiên. Từ lần sau, hãy nói “Nice to see you”.","words":[{"en":"seat","ipa":"/siːt/","vi":"chỗ ngồi","ex":"Is this seat free?","exVi":"Chỗ này còn trống không?"},{"en":"free","ipa":"/friː/","vi":"trống, rảnh","ex":"I'm free today.","exVi":"Hôm nay mình rảnh."},{"en":"name","ipa":"/neɪm/","vi":"tên","ex":"What's your name?","exVi":"Bạn tên gì?"},{"en":"meet","ipa":"/miːt/","vi":"gặp","ex":"Nice to meet you.","exVi":"Rất vui được gặp bạn."},{"en":"student","ipa":"/ˈstuːdnt/","vi":"sinh viên, học sinh","ex":"I'm a student.","exVi":"Mình là sinh viên."},{"en":"first","ipa":"/fɝːst/","vi":"đầu tiên","ex":"It's my first day.","exVi":"Đây là ngày đầu tiên của mình."}],"speak":[{"en":"Is this seat free?","vi":"Chỗ này còn trống không?"},{"en":"What's your name?","vi":"Bạn tên gì?"},{"en":"Nice to meet you too.","vi":"Mình cũng rất vui được gặp bạn."}],"quiz":[{"q":"Bạn muốn hỏi tên một người. Bạn nói gì?","options":["What's your name?","How is your name?","Who your name?"],"answer":0,"why":"Hỏi tên dùng “What's your name?”, trong đó “what's” là “what is”."},{"q":"Tom nói “Nice to meet you!”. Bạn đáp thế nào?","options":["Yes, I am.","Nice to meet you too.","It's free."],"answer":1,"why":"Thêm “too” ở cuối nghĩa là “mình cũng vậy”."},{"q":"“Is this seat free?” nghĩa là gì?","options":["Chỗ này có miễn phí không?","Bạn có rảnh không?","Chỗ này còn trống không?"],"answer":2,"why":"Khi nói về chỗ ngồi, “free” nghĩa là còn trống."},{"q":"Điền vào chỗ trống: “___ a student.”","options":["I","I'm","My"],"answer":1,"why":"Cần động từ “am”: I am a student, nói gọn là “I'm a student”."}]}$bai$),
  ('hoi-tham-ban-be', 'chao-hoi', 'Hỏi thăm bạn bè', 'published', $bai${"goal":"Hỏi bạn mình khỏe không và trả lời tự nhiên hơn “I'm fine”.","scene":"Minh gặp Anna ở căng tin sau cuối tuần.","dialogue":[{"who":"Minh","en":"Hey Anna! How's it going?","vi":"Chào Anna! Dạo này sao rồi?"},{"who":"Anna","en":"Pretty good, thanks. How about you?","vi":"Khá ổn, cảm ơn bạn. Còn bạn thì sao?"},{"who":"Minh","en":"Not bad, but I'm a little tired.","vi":"Cũng ổn, nhưng mình hơi mệt."},{"who":"Anna","en":"Oh no. Why are you tired?","vi":"Ôi. Sao bạn mệt vậy?"},{"who":"Minh","en":"I studied late last night.","vi":"Tối qua mình học khuya."},{"who":"Anna","en":"Let's get some coffee, then!","vi":"Vậy mình đi uống cà phê đi!"}],"tip":"“How's it going?” là câu chào thân mật. Người hỏi thường chờ một câu đáp ngắn, ví dụ “Pretty good” hoặc “Not bad”.","words":[{"en":"pretty good","ipa":"/ˈprɪti ɡʊd/","vi":"khá ổn","ex":"I'm pretty good, thanks.","exVi":"Mình khá ổn, cảm ơn."},{"en":"not bad","ipa":"/nɑːt bæd/","vi":"không tệ, cũng ổn","ex":"The food is not bad.","exVi":"Đồ ăn cũng ổn."},{"en":"tired","ipa":"/ˈtaɪɚd/","vi":"mệt","ex":"I'm a little tired.","exVi":"Mình hơi mệt."},{"en":"a little","ipa":"/ə ˈlɪtl/","vi":"một chút, hơi","ex":"I'm a little hungry.","exVi":"Mình hơi đói."},{"en":"late","ipa":"/leɪt/","vi":"muộn, khuya","ex":"I studied late.","exVi":"Mình đã học khuya."},{"en":"last night","ipa":"/læst naɪt/","vi":"tối qua","ex":"I called you last night.","exVi":"Tối qua mình đã gọi cho bạn."}],"speak":[{"en":"How's it going?","vi":"Dạo này sao rồi?"},{"en":"Pretty good, thanks. How about you?","vi":"Khá ổn, cảm ơn bạn. Còn bạn?"},{"en":"I'm a little tired.","vi":"Mình hơi mệt."}],"quiz":[{"q":"Câu nào đáp lại “How's it going?” tự nhiên nhất?","options":["I'm going home.","Pretty good, thanks.","Yes, it is."],"answer":1,"why":"Đây là câu hỏi thăm, không phải hỏi bạn đang đi đâu."},{"q":"Bạn muốn hỏi ngược lại “Còn bạn thì sao?”","options":["How about you?","What are you?","Where about you?"],"answer":0,"why":"“How about you?” dùng để hỏi lại cùng một câu."},{"q":"“I'm a little tired” nghĩa là gì?","options":["Mình rất mệt","Mình hơi mệt","Mình không mệt"],"answer":1,"why":"“A little” làm nhẹ ý đi: hơi, một chút."},{"q":"Điền vào chỗ trống: “I ___ late last night.”","options":["study","studying","studied"],"answer":2,"why":"“Last night” là quá khứ nên “study” đổi thành “studied”."}]}$bai$),
  ('noi-ve-que-quan', 'chao-hoi', 'Nói về quê quán', 'published', $bai${"goal":"Hỏi và nói mình đến từ đâu, hiện sống ở đâu.","scene":"Giờ nghỉ, Emma hỏi chuyện Nam.","dialogue":[{"who":"Emma","en":"Where are you from, Nam?","vi":"Bạn đến từ đâu vậy Nam?"},{"who":"Nam","en":"I'm from Da Nang. It's a city by the sea.","vi":"Mình đến từ Đà Nẵng. Đó là một thành phố bên biển."},{"who":"Emma","en":"That sounds beautiful! Do you live there now?","vi":"Nghe đẹp quá! Giờ bạn còn sống ở đó không?"},{"who":"Nam","en":"No, I live in Hanoi now. I study here.","vi":"Không, giờ mình sống ở Hà Nội. Mình học ở đây."},{"who":"Emma","en":"Do you miss home?","vi":"Bạn có nhớ nhà không?"},{"who":"Nam","en":"Sometimes. I miss the beach and my mom's food.","vi":"Thỉnh thoảng. Mình nhớ biển và đồ ăn mẹ nấu."}],"tip":"“I'm from…” nói về quê quán. “I live in…” nói về nơi bạn đang ở.","words":[{"en":"from","ipa":"/frʌm/","vi":"từ, đến từ","ex":"I'm from Vietnam.","exVi":"Mình đến từ Việt Nam."},{"en":"live","ipa":"/lɪv/","vi":"sống, ở","ex":"I live in Hanoi.","exVi":"Mình sống ở Hà Nội."},{"en":"city","ipa":"/ˈsɪti/","vi":"thành phố","ex":"It's a big city.","exVi":"Đó là một thành phố lớn."},{"en":"by the sea","ipa":"/baɪ ðə siː/","vi":"bên bờ biển","ex":"My house is by the sea.","exVi":"Nhà mình ở bên bờ biển."},{"en":"miss","ipa":"/mɪs/","vi":"nhớ","ex":"I miss my family.","exVi":"Mình nhớ gia đình."},{"en":"sometimes","ipa":"/ˈsʌmtaɪmz/","vi":"thỉnh thoảng","ex":"Sometimes I cook.","exVi":"Thỉnh thoảng mình nấu ăn."}],"speak":[{"en":"Where are you from?","vi":"Bạn đến từ đâu?"},{"en":"I live in Hanoi now.","vi":"Giờ mình sống ở Hà Nội."},{"en":"Do you miss home?","vi":"Bạn có nhớ nhà không?"}],"quiz":[{"q":"Bạn muốn hỏi quê của một người.","options":["Where are you?","Where are you from?","Where do you go?"],"answer":1,"why":"“Where are you?” là hỏi đang ở đâu. Hỏi quê cần có “from”."},{"q":"Điền vào chỗ trống: “I live ___ Hanoi.”","options":["in","on","from"],"answer":0,"why":"Dùng “in” trước tên thành phố và đất nước."},{"q":"Trong bài, Nam đang sống ở đâu?","options":["Đà Nẵng","Hà Nội","Không nói"],"answer":1,"why":"Nam nói: “I live in Hanoi now.”"},{"q":"“I miss my mom's food” nghĩa là gì?","options":["Mình nhớ đồ ăn mẹ nấu","Mình lỡ bữa ăn của mẹ","Mẹ mình nấu ăn"],"answer":0,"why":"Ở đây “miss” nghĩa là nhớ."}]}$bai$),
  ('tam-biet-va-hen-gap-lai', 'chao-hoi', 'Tạm biệt và hẹn gặp lại', 'published', $bai${"goal":"Kết thúc cuộc trò chuyện lịch sự và hẹn gặp lại.","scene":"Mai phải về, nhưng muốn giữ liên lạc với Jack.","dialogue":[{"who":"Mai","en":"Sorry, I have to go now.","vi":"Xin lỗi, giờ mình phải đi rồi."},{"who":"Jack","en":"No problem. It was great talking to you.","vi":"Không sao. Nói chuyện với bạn vui lắm."},{"who":"Mai","en":"You too! Can we keep in touch?","vi":"Mình cũng vậy! Mình giữ liên lạc nhé?"},{"who":"Jack","en":"Sure. What's your number?","vi":"Được chứ. Số của bạn là gì?"},{"who":"Mai","en":"I'll text you. See you tomorrow!","vi":"Mình sẽ nhắn cho bạn. Hẹn gặp bạn ngày mai!"},{"who":"Jack","en":"See you! Take care.","vi":"Hẹn gặp lại! Giữ gìn sức khỏe nhé."}],"tip":"“See you” đi được với nhiều mốc thời gian: “See you tomorrow”, “See you later”, “See you on Monday”.","words":[{"en":"have to","ipa":"/ˈhæv tə/","vi":"phải","ex":"I have to study.","exVi":"Mình phải học bài."},{"en":"keep in touch","ipa":"/kiːp ɪn tʌtʃ/","vi":"giữ liên lạc","ex":"Let's keep in touch.","exVi":"Mình giữ liên lạc nhé."},{"en":"number","ipa":"/ˈnʌmbɚ/","vi":"số, số điện thoại","ex":"What's your number?","exVi":"Số của bạn là gì?"},{"en":"text","ipa":"/tekst/","vi":"nhắn tin","ex":"I'll text you.","exVi":"Mình sẽ nhắn tin cho bạn."},{"en":"tomorrow","ipa":"/təˈmɑːroʊ/","vi":"ngày mai","ex":"See you tomorrow!","exVi":"Hẹn gặp bạn ngày mai!"},{"en":"take care","ipa":"/teɪk ker/","vi":"giữ gìn sức khỏe","ex":"Take care, Mom.","exVi":"Mẹ giữ gìn sức khỏe nhé."}],"speak":[{"en":"Sorry, I have to go now.","vi":"Xin lỗi, giờ mình phải đi rồi."},{"en":"It was great talking to you.","vi":"Nói chuyện với bạn vui lắm."},{"en":"See you tomorrow!","vi":"Hẹn gặp bạn ngày mai!"}],"quiz":[{"q":"Bạn cần về và muốn nói lịch sự.","options":["Go away now.","Sorry, I have to go now.","You have to go."],"answer":1,"why":"“Go away” là đuổi người khác đi, rất bất lịch sự."},{"q":"“Keep in touch” nghĩa là gì?","options":["Chạm tay","Giữ im lặng","Giữ liên lạc"],"answer":2,"why":"Đây là cụm cố định, không dịch từng từ."},{"q":"Bạn sẽ gặp lại Jack vào thứ Hai.","options":["See you on Monday!","See you at Monday!","See you in Monday!"],"answer":0,"why":"Dùng “on” trước các ngày trong tuần."},{"q":"Điền vào chỗ trống: “I'll ___ you.” (Mình sẽ nhắn tin cho bạn)","options":["texting","text","texted"],"answer":1,"why":"Sau “will” (viết gọn là 'll) dùng động từ nguyên mẫu."}]}$bai$);
