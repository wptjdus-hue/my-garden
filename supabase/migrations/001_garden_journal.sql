-- 답변은 작성자만 불러올 수 있다. 정원에서는 기록 종류에 따라 꽃, 나무, 씨앗으로 그린다.
create table public.garden_journal (
  id uuid primary key,
  owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  kind text not null check (kind in ('emotion', 'memory', 'dream')),
  answer text not null check (char_length(answer) between 1 and 800 and char_length(btrim(answer)) > 0),
  emotion text,
  planted_at timestamptz not null default now(),
  check (
    (kind = 'emotion' and emotion is not null and emotion in ('joy', 'calm', 'flutter', 'gratitude', 'longing', 'sadness', 'anxiety', 'anger'))
    or (kind in ('memory', 'dream') and emotion is null)
  )
);

create index garden_journal_owner_date on public.garden_journal (owner_id, planted_at, id);
alter table public.garden_journal enable row level security;
revoke all on table public.garden_journal from anon, authenticated;
grant select, insert on table public.garden_journal to authenticated;

create policy "내 기록 읽기" on public.garden_journal
  for select to authenticated using ((select auth.uid()) = owner_id);
create policy "내 기록 심기" on public.garden_journal
  for insert to authenticated with check ((select auth.uid()) = owner_id);
