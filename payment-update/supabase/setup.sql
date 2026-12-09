-- =====================================================================
-- HTML+CSS course: payments setup (run ONCE in Supabase > SQL Editor)
-- =====================================================================

-- 1) Tables ------------------------------------------------------------
create table if not exists public.subscriptions (
  user_id    uuid primary key references auth.users(id) on delete cascade,
  expires_at timestamptz not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.payments (
  id                      uuid primary key default gen_random_uuid(),
  user_id                 uuid not null references auth.users(id) on delete cascade,
  reference               text not null unique,
  amount_pesewas          integer not null,
  currency                text not null default 'GHS',
  status                  text not null default 'pending'
                          check (status in ('pending', 'success', 'failed')),
  paystack_transaction_id text,
  created_at              timestamptz not null default now(),
  paid_at                 timestamptz
);

create index if not exists payments_user_created_idx
  on public.payments (user_id, created_at desc);

-- 2) Row Level Security: users can only READ their own rows -------------
alter table public.subscriptions enable row level security;
alter table public.payments      enable row level security;

drop policy if exists "Users read own subscription" on public.subscriptions;
create policy "Users read own subscription"
  on public.subscriptions for select to authenticated
  using (user_id = (select auth.uid()));

drop policy if exists "Users read own payments" on public.payments;
create policy "Users read own payments"
  on public.payments for select to authenticated
  using (user_id = (select auth.uid()));

-- No insert/update/delete policies exist for normal users, so nobody can
-- give themselves a subscription from the browser. Only the server
-- functions (service role) can write.

-- 3) Table permissions (auto-grant is OFF, so we grant explicitly) ------
revoke all on public.subscriptions from anon, authenticated;
revoke all on public.payments      from anon, authenticated;
grant select on public.subscriptions to authenticated;
grant select on public.payments      to authenticated;
grant all    on public.subscriptions to service_role;
grant all    on public.payments      to service_role;

-- 4) The ONLY way access is granted: one atomic, repeat-safe function ---
-- Marks a pending payment as paid (once) and adds 30 days of access.
-- If the user still has time left, the 30 days are added on top of it.
create or replace function public.apply_payment(
  p_reference   text,
  p_paystack_id text,
  p_days        integer default 30
) returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  v_user uuid;
begin
  update public.payments
     set status = 'success',
         paystack_transaction_id = p_paystack_id,
         paid_at = now()
   where reference = p_reference
     and status = 'pending'
  returning user_id into v_user;

  if v_user is null then
    return false; -- unknown reference, or already applied (webhook retry)
  end if;

  insert into public.subscriptions (user_id, expires_at, updated_at)
  values (v_user, now() + make_interval(days => p_days), now())
  on conflict (user_id) do update
    set expires_at = greatest(public.subscriptions.expires_at, now())
                     + make_interval(days => p_days),
        updated_at = now();

  return true;
end;
$$;

revoke all on function public.apply_payment(text, text, integer) from public, anon, authenticated;
grant execute on function public.apply_payment(text, text, integer) to service_role;
