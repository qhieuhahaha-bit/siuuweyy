-- Lộ trình phủ hết 5.001 từ dài tới 500 buổi, nên cần nhiều chỗ hơn mức 60.000 ký tự cũ.
alter table public.study_plan drop constraint if exists study_plan_plan_check;
alter table public.study_plan add constraint study_plan_plan_check check (jsonb_typeof(plan) = 'object' and length(plan::text) < 300000);
