-- Trí nhớ từ vựng: mỗi người một dòng, { "từ": [mức nhớ, ngày ôn, lúc học] }.
create table public.word_progress (
  user_id uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  words jsonb not null default '{}' check (jsonb_typeof(words) = 'object' and length(words::text) < 600000)
);
alter table public.word_progress enable row level security;
create policy "Xem từ của mình" on public.word_progress
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "Thêm từ của mình" on public.word_progress
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Sửa từ của mình" on public.word_progress
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
revoke all on public.word_progress from anon, authenticated;
grant select on public.word_progress to authenticated;
grant insert (words), update (words) on public.word_progress to authenticated;

-- Số lượt trò chuyện với AI mỗi ngày. Học viên không đọc hay ghi trực tiếp được bảng này.
create table public.ai_usage (
  user_id uuid not null references auth.users (id) on delete cascade,
  day date not null,
  turns int not null default 0,
  primary key (user_id, day)
);
alter table public.ai_usage enable row level security;
revoke all on public.ai_usage from anon, authenticated;

-- Trừ một lượt và trả về số lượt còn lại, hoặc -1 khi đã hết 30 lượt trong ngày (giờ Việt Nam).
create function public.use_ai_turn() returns int
language plpgsql security definer set search_path = '' as $$
declare
  daily constant int := 30;
  used int;
begin
  if auth.uid() is null then raise exception 'Cần đăng nhập'; end if;
  insert into public.ai_usage as u (user_id, day, turns)
  values (auth.uid(), (now() at time zone 'Asia/Ho_Chi_Minh')::date, 1)
  on conflict (user_id, day) do update set turns = u.turns + 1 where u.turns < daily
  returning turns into used;
  return coalesce(daily - used, -1);
end $$;
revoke all on function public.use_ai_turn() from public, anon;
grant execute on function public.use_ai_turn() to authenticated;
