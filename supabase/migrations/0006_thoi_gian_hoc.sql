-- Thời gian học: mỗi người một dòng, { "ngày": { "trình duyệt": số giây } }.
create table public.study_activity (
  user_id uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  days jsonb not null default '{}' check (jsonb_typeof(days) = 'object' and length(days::text) < 200000)
);
alter table public.study_activity enable row level security;
create policy "Xem thời gian học của mình" on public.study_activity
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "Thêm thời gian học của mình" on public.study_activity
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Sửa thời gian học của mình" on public.study_activity
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
revoke all on public.study_activity from anon, authenticated;
grant select on public.study_activity to authenticated;
grant insert (days), update (days) on public.study_activity to authenticated;
