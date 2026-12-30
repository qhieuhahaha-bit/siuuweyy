-- Người quản trị trò chuyện với AI không giới hạn. Học viên vẫn 30 lượt mỗi ngày. 1000 nghĩa là không giới hạn.
create or replace function public.use_ai_turn() returns int
language plpgsql security definer set search_path = '' as $$
declare
  daily constant int := 30;
  used int;
begin
  if auth.uid() is null then raise exception 'Cần đăng nhập'; end if;
  if public.is_admin() then return 1000; end if;
  insert into public.ai_usage as u (user_id, day, turns)
  values (auth.uid(), (now() at time zone 'Asia/Ho_Chi_Minh')::date, 1)
  on conflict (user_id, day) do update set turns = u.turns + 1 where u.turns < daily
  returning turns into used;
  return coalesce(daily - used, -1);
end $$;
