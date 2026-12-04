-- 감정은 정해진 열네 가지 외에 사용자가 이름을 붙인 새 감정(custom:숫자:이름)도 심을 수 있다.
alter table public.garden_journal drop constraint garden_journal_check;
alter table public.garden_journal add constraint garden_journal_check check (
  (kind = 'emotion' and emotion is not null and (
    emotion in ('joy', 'calm', 'flutter', 'gratitude', 'longing', 'sadness', 'anxiety', 'anger',
                'lonely', 'tired', 'proud', 'relief', 'lost', 'curious')
    or emotion ~ '^custom:[0-9]{1,9}:[^:\s][^:]{0,11}$'
  ))
  or (kind in ('memory', 'dream') and emotion is null)
);
