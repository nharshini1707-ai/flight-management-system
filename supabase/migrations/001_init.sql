create table if not exists flights (
  id bigint generated always as identity primary key,
  flight_no text not null,
  origin text not null,
  destination text not null,
  departs_at timestamptz not null,
  arrives_at timestamptz not null,
  aircraft_type text,
  status text,
  base_price numeric
);

create table if not exists seats (
  id bigint generated always as identity primary key,
  flight_id bigint references flights(id) on delete cascade,
  seat_number text not null,
  class text not null,
  is_available boolean default true,
  extra_fee numeric default 0
);

create table if not exists bookings (
  id bigint generated always as identity primary key,
  user_id uuid,
  flight_id bigint references flights(id),
  seat_id bigint references seats(id),
  status text default 'confirmed',
  booked_at timestamptz default now(),
  total_price numeric,
  pnr_code text unique
);

create table if not exists passengers (
  id bigint generated always as identity primary key,
  booking_id bigint references bookings(id) on delete cascade,
  full_name text,
  passport_no text,
  nationality text,
  dob date
);

create table if not exists reschedules (
  id bigint generated always as identity primary key,
  booking_id bigint references bookings(id),
  old_flight_id bigint,
  new_flight_id bigint,
  requested_at timestamptz default now(),
  fee_charged numeric default 0
);

alter table flights enable row level security;
alter table seats enable row level security;
alter table bookings enable row level security;
alter table passengers enable row level security;
alter table reschedules enable row level security;

create policy "public flights"
on flights
for select
using (true);

create policy "public seats"
on seats
for select
using (true);

create policy "own bookings"
on bookings
for all
using (
  auth.uid() = user_id
);

create policy "own passengers"
on passengers
for all
using (
  booking_id in (
    select id from bookings
    where user_id = auth.uid()
  )
);

create policy "own reschedules"
on reschedules
for all
using (
  booking_id in (
    select id from bookings
    where user_id = auth.uid()
  )
);