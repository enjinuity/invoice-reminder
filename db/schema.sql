-- Invoice Reminder schema (Supabase / Postgres)

create extension if not exists pgcrypto;

create type invoice_status as enum ('draft', 'sent', 'paid', 'overdue');

create table if not exists public.customers (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  email text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.invoices (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  customer_id uuid not null references public.customers(id) on delete cascade,
  token text not null unique default encode(gen_random_bytes(16), 'hex'),
  title text not null,
  notes text,
  amount numeric(12,2) not null check (amount >= 0),
  currency text not null default 'USD' check (char_length(currency) = 3),
  due_date date not null,
  status invoice_status not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_customers_user_id on public.customers(user_id);
create index if not exists idx_invoices_user_id on public.invoices(user_id);
create index if not exists idx_invoices_customer_id on public.invoices(customer_id);
create index if not exists idx_invoices_status on public.invoices(status);
create index if not exists idx_invoices_due_date on public.invoices(due_date);
create index if not exists idx_invoices_token on public.invoices(token);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger set_customers_updated_at
before update on public.customers
for each row execute function public.set_updated_at();

create trigger set_invoices_updated_at
before update on public.invoices
for each row execute function public.set_updated_at();

alter table public.customers enable row level security;
alter table public.invoices enable row level security;

create policy "customers_select_own"
on public.customers
for select
using (auth.uid() = user_id);

create policy "customers_insert_own"
on public.customers
for insert
with check (auth.uid() = user_id);

create policy "customers_update_own"
on public.customers
for update
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "customers_delete_own"
on public.customers
for delete
using (auth.uid() = user_id);

create policy "invoices_select_own"
on public.invoices
for select
using (auth.uid() = user_id);

create policy "invoices_insert_own"
on public.invoices
for insert
with check (auth.uid() = user_id);

create policy "invoices_update_own"
on public.invoices
for update
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "invoices_delete_own"
on public.invoices
for delete
using (auth.uid() = user_id);

-- Public token-based access for /pay/[token] without exposing all rows.
create or replace function public.get_public_invoice_by_token(p_token text)
returns table (
  title text,
  notes text,
  amount numeric,
  currency text,
  due_date date,
  status invoice_status,
  customer_name text
)
language sql
security definer
set search_path = public
as $$
  select
    i.title,
    i.notes,
    i.amount,
    i.currency,
    i.due_date,
    i.status,
    c.name as customer_name
  from public.invoices i
  join public.customers c on c.id = i.customer_id
  where i.token = p_token
  limit 1;
$$;

create or replace function public.mark_public_invoice_paid(p_token text)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  update public.invoices
  set status = 'paid', updated_at = now()
  where token = p_token;
end;
$$;

grant execute on function public.get_public_invoice_by_token(text) to anon, authenticated;
grant execute on function public.mark_public_invoice_paid(text) to anon, authenticated;
