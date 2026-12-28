-- Lộ trình cá nhân: mỗi người một dòng, gồm câu trả lời, các buổi học và những việc đã xong.
create table public.study_plan (
  user_id uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  plan jsonb not null check (jsonb_typeof(plan) = 'object' and length(plan::text) < 60000)
);
alter table public.study_plan enable row level security;
create policy "Xem lộ trình của mình" on public.study_plan
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "Thêm lộ trình của mình" on public.study_plan
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Sửa lộ trình của mình" on public.study_plan
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
revoke all on public.study_plan from anon, authenticated;
grant select on public.study_plan to authenticated;
grant insert (plan), update (plan) on public.study_plan to authenticated;
