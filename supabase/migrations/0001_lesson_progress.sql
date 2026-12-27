-- Tiến độ học: mỗi dòng là một bài mà một người đã hoàn thành.
create table public.lesson_progress (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  lesson_slug text not null check (lesson_slug ~ '^[a-z0-9-]{1,80}$'),
  completed_at timestamptz not null default now(),
  primary key (user_id, lesson_slug)
);

-- Mỗi người chỉ thấy và chỉ ghi được tiến độ của chính mình.
alter table public.lesson_progress enable row level security;

create policy "Xem tiến độ của mình" on public.lesson_progress
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "Ghi tiến độ của mình" on public.lesson_progress
  for insert to authenticated with check ((select auth.uid()) = user_id);

-- Supabase không còn tự mở bảng mới ra API, nên cần cấp quyền rõ ràng.
revoke all on public.lesson_progress from anon, authenticated;
grant select on public.lesson_progress to authenticated;
grant insert (user_id, lesson_slug) on public.lesson_progress to authenticated;
