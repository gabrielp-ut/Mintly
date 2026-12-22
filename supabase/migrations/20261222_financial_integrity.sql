-- Incremental migration. Apply once after reviewing in a test project.
-- Never removes or rewrites financial records. Duplicate occurrences abort the migration.
begin;
do $$ begin
  if exists (select 1 from public.transactions where recurring_id is not null group by user_id,recurring_id,date having count(*)>1) then
    raise exception 'Duplicate recurring occurrences exist. Review them manually before applying this migration; no records were deleted.';
  end if;
end $$;
create unique index if not exists transactions_occurrence_unique
  on public.transactions(user_id,recurring_id,date) where recurring_id is not null;

-- Serialize changes to a user's financial ledger, including writes from other devices.
create or replace function public.mintly_lock_ledger() returns trigger
language plpgsql security invoker set search_path = '' as $$
declare owner_id uuid;
begin
  if TG_OP='DELETE' then owner_id := OLD.user_id; else owner_id := NEW.user_id; end if;
  perform pg_advisory_xact_lock(hashtextextended(owner_id::text,0));
  if TG_OP='DELETE' then return OLD; else return NEW; end if;
end $$;
do $$ declare tab text; begin
  foreach tab in array array['transactions','recurring_transactions','recurring_exceptions','savings_goals'] loop
    execute format('drop trigger if exists mintly_ledger_lock on public.%I',tab);
    execute format('create trigger mintly_ledger_lock before insert or update or delete on public.%I for each row execute function public.mintly_lock_ledger()',tab);
  end loop;
end $$;

create or replace function public.mintly_delete_transaction(p_id uuid,p_expected jsonb)
returns void language plpgsql security invoker set search_path = '' as $$
declare uid uuid := auth.uid(); current_row public.transactions;
begin
  if uid is null then raise exception 'Authentication required'; end if;
  perform pg_advisory_xact_lock(hashtextextended(uid::text,0));
  select * into current_row from public.transactions where id=p_id and user_id=uid for update;
  if not found then return; end if; -- A retry of a completed deletion is safe.
  if (to_jsonb(current_row)-'user_id'-'created_at'-'updated_at') is distinct from p_expected then
    raise exception 'El movimiento cambió en otro dispositivo. / Transaction changed on another device.';
  end if;
  if current_row.recurring_id is not null then
    insert into public.recurring_exceptions(user_id,recurring_id,date,action)
    values(uid,current_row.recurring_id,current_row.date,'skip')
    on conflict(recurring_id,date) do update set action='skip',override_amount=null;
  end if;
  delete from public.transactions where id=p_id and user_id=uid;
end $$;

create or replace function public.mintly_allocate_goals(p_expected jsonb,p_amounts jsonb,p_budget numeric)
returns void language plpgsql security invoker set search_path = '' as $$
declare uid uuid := auth.uid(); actual jsonb; total numeric; goal_count integer; item jsonb;
begin
  if uid is null then raise exception 'Authentication required'; end if;
  perform pg_advisory_xact_lock(hashtextextended(uid::text,0));
  select jsonb_build_object(
    'transactions',coalesce((select jsonb_agg(to_jsonb(t)-'user_id'-'created_at'-'updated_at' order by t.id) from public.transactions t where user_id=uid),'[]'::jsonb),
    'recurring',coalesce((select jsonb_agg(to_jsonb(t)-'user_id'-'created_at'-'updated_at' order by t.id) from public.recurring_transactions t where user_id=uid),'[]'::jsonb),
    'exceptions',coalesce((select jsonb_agg(to_jsonb(t)-'user_id'-'created_at'-'updated_at' order by t.id) from public.recurring_exceptions t where user_id=uid),'[]'::jsonb),
    'goals',coalesce((select jsonb_agg(to_jsonb(t)-'user_id'-'created_at'-'updated_at' order by t.id) from public.savings_goals t where user_id=uid),'[]'::jsonb)
  ) into actual;
  if actual is distinct from p_expected then
    raise exception 'Tus datos cambiaron. Actualiza y revisa el reparto. / Data changed. Refresh and review allocation.';
  end if;
  if jsonb_typeof(p_amounts) <> 'array' or p_budget is null or p_budget < 0 or p_budget<>round(p_budget,2) then raise exception 'Invalid allocation'; end if;
  select count(*) into goal_count from public.savings_goals where user_id=uid;
  if jsonb_array_length(p_amounts)<>goal_count or
    (select count(distinct value->>'id') from jsonb_array_elements(p_amounts))<>goal_count then raise exception 'Goals changed'; end if;
  total := 0;
  for item in select value from jsonb_array_elements(p_amounts) loop
    if not exists(select 1 from public.savings_goals where id=(item->>'id')::uuid and user_id=uid) or
      jsonb_typeof(item->'amount')<>'number' or (item->>'amount')::numeric<0 or
      (item->>'amount')::numeric <> round((item->>'amount')::numeric,2) then raise exception 'Invalid allocation'; end if;
    total := total + (item->>'amount')::numeric;
  end loop;
  if total>p_budget then raise exception 'Allocation exceeds accumulated savings'; end if;
  for item in select value from jsonb_array_elements(p_amounts) loop
    update public.savings_goals set saved_amount=(item->>'amount')::numeric where id=(item->>'id')::uuid and user_id=uid;
  end loop;
end $$;
revoke all on function public.mintly_delete_transaction(uuid,jsonb) from public,anon;
revoke all on function public.mintly_allocate_goals(jsonb,jsonb,numeric) from public,anon;
grant execute on function public.mintly_delete_transaction(uuid,jsonb) to authenticated;
grant execute on function public.mintly_allocate_goals(jsonb,jsonb,numeric) to authenticated;
commit;
