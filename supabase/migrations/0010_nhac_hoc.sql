-- Nhắc học qua email: mỗi người một dòng, chỉ có khi người học tự bật.
create table public.study_reminder (
  user_id uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  enabled boolean not null default false,
  lang text not null default 'vi' check (lang in ('vi', 'en')),
  sent_day int not null default 0 -- ngày đã gửi gần nhất, để mỗi ngày chỉ gửi một thư
);
alter table public.study_reminder enable row level security;
create policy "Xem lời nhắc của mình" on public.study_reminder
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "Tạo lời nhắc của mình" on public.study_reminder
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Sửa lời nhắc của mình" on public.study_reminder
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
revoke all on public.study_reminder from anon, authenticated;
grant select on public.study_reminder to authenticated;
grant insert (enabled, lang), update (enabled, lang) on public.study_reminder to authenticated;
grant select, update on public.study_reminder to service_role;

-- Chỉ máy chủ của website (secret key) gọi được: người bật nhắc và dữ liệu để tính chuỗi ngày học.
create function public.reminder_list(p_day int, p_after uuid, p_limit int)
returns table (user_id uuid, email text, name text, lang text, days jsonb, words jsonb, plan jsonb)
language sql stable security definer set search_path = '' as $$
  select r.user_id, u.email::text,
    coalesce(nullif(p.nickname, ''), u.raw_user_meta_data ->> 'full_name', u.raw_user_meta_data ->> 'name', ''),
    r.lang, a.days, w.words,
    jsonb_build_object('finish', s.plan -> 'finish', 'weekdays', s.plan -> 'answers' -> 'weekdays')
  from public.study_reminder r
  join auth.users u on u.id = r.user_id and u.email is not null and u.email_confirmed_at is not null
  left join public.profiles p on p.user_id = r.user_id
  left join public.study_activity a on a.user_id = r.user_id
  left join public.word_progress w on w.user_id = r.user_id
  left join public.study_plan s on s.user_id = r.user_id
  where r.enabled and r.sent_day < p_day and r.user_id > p_after
  order by r.user_id limit least(p_limit, 50)
$$;
revoke all on function public.reminder_list(int, uuid, int) from public, anon, authenticated;
grant execute on function public.reminder_list(int, uuid, int) to service_role;
