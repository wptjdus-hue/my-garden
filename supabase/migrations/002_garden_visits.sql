-- 공개 산책에는 정원 풍경의 테마만 담는다. 기록 테이블이나 작성자 정보는 공개 목록에 들어가지 않는다.
create table public.garden_visits (
  owner_id uuid primary key references auth.users(id) on delete cascade,
  id uuid unique not null default gen_random_uuid(),
  style text not null check (style in ('watercolor', 'dusk', 'moon'))
);
alter table public.garden_visits enable row level security;
revoke all on public.garden_visits from anon, authenticated;
grant select, insert, update, delete on public.garden_visits to authenticated;

create policy "내 산책 정원 관리" on public.garden_visits
  for all to authenticated using ((select auth.uid()) = owner_id)
  with check ((select auth.uid()) = owner_id);

create view public.public_garden_visits as
  select id, style from public.garden_visits;
revoke all on public.public_garden_visits from public, anon, authenticated;
grant select on public.public_garden_visits to anon, authenticated;
