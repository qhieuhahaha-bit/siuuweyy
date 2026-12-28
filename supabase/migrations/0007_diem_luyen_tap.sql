-- Điểm luyện tập: mỗi người một dòng, { "bài": { n: số câu, s: { "câu": điểm cao nhất } } }.
create table public.study_score (
  user_id uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  scores jsonb not null default '{}' check (jsonb_typeof(scores) = 'object' and length(scores::text) < 1000000)
);
alter table public.study_score enable row level security;
create policy "Xem điểm luyện tập của mình" on public.study_score
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "Thêm điểm luyện tập của mình" on public.study_score
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Sửa điểm luyện tập của mình" on public.study_score
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
revoke all on public.study_score from anon, authenticated;
grant select on public.study_score to authenticated;
grant insert (scores), update (scores) on public.study_score to authenticated;
