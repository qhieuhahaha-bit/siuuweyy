-- Hồ sơ: mỗi người một dòng. Ảnh đã được trình duyệt thu nhỏ trước khi gửi, nên lưu thẳng trong bảng và chỉ chủ hồ sơ đọc được.
create table public.profiles (
  user_id uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  nickname text not null default '' check (char_length(nickname) <= 40),
  phone text not null default '' check (phone ~ '^(\+?[0-9][0-9 .-]{7,18})?$'),
  bio text not null default '' check (char_length(bio) <= 300),
  tiktok text not null default '' check (tiktok = '' or (length(tiktok) <= 300 and tiktok ~ '^https://([a-z0-9-]+\.)*tiktok\.com/')),
  facebook text not null default '' check (facebook = '' or (length(facebook) <= 300 and facebook ~ '^https://([a-z0-9-]+\.)*(facebook\.com|fb\.com)/')),
  youtube text not null default '' check (youtube = '' or (length(youtube) <= 300 and youtube ~ '^https://(([a-z0-9-]+\.)*youtube\.com|youtu\.be)/')),
  avatar text not null default '' check (avatar = '' or (length(avatar) <= 120000 and avatar ~ '^data:image/(webp|jpeg);base64,[A-Za-z0-9+/=]+$')),
  cover text not null default '' check (cover = '' or (length(cover) <= 500000 and cover ~ '^data:image/(webp|jpeg);base64,[A-Za-z0-9+/=]+$'))
);
alter table public.profiles enable row level security;
create policy "Xem hồ sơ của mình" on public.profiles
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "Tạo hồ sơ của mình" on public.profiles
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Sửa hồ sơ của mình" on public.profiles
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
revoke all on public.profiles from anon, authenticated;
grant select on public.profiles to authenticated;
grant insert (nickname, phone, bio, tiktok, facebook, youtube, avatar, cover),
      update (nickname, phone, bio, tiktok, facebook, youtube, avatar, cover) on public.profiles to authenticated;
