-- 초대장에는 정원사가 직접 공개한 사물의 위치만 포함한다.
create function public.is_garden_visit_decor(decor jsonb)
returns boolean language sql immutable strict set search_path = '' as $$
  select case when jsonb_typeof(decor) <> 'object' then false else not exists (
    select 1 from jsonb_each(decor) as item(kind, point)
    where kind not in ('house', 'bench', 'lantern')
      or not case
        when jsonb_typeof(point) = 'object'
          and jsonb_typeof(point -> 'x') = 'number'
          and jsonb_typeof(point -> 'y') = 'number'
          and point - 'x' - 'y' = '{}'::jsonb
        then (
          (point ->> 'x')::numeric between 115 and 265 and (point ->> 'y')::numeric between 333 and 492
        ) or (
          (point ->> 'x')::numeric between 799 and 1060 and (point ->> 'y')::numeric between 401 and 510
        )
        else false
      end
  ) end;
$$;

alter table public.garden_visits
  add column decor jsonb not null default '{}'::jsonb
    check (public.is_garden_visit_decor(decor));

create or replace view public.public_garden_visits as
  select id, style, decor from public.garden_visits;
