-- Base de datos para la app de scouting.
-- Pega todo esto en Supabase → SQL Editor → New query, y pulsa Run.

-- Una sola tabla para todo: cada fila es un partido o una ficha de pit.
--   coll: 'ftc_matches' o 'ftc_pit' (y en el futuro 'frc_matches', etc.)
--   id:   identificador del registro (ej. 'MXCMP-12-12345')
--   data: el registro completo en JSON
--   ts:   momento en que se guardó (milisegundos), para resolver conflictos
create table if not exists public.records (
  coll       text   not null,
  id         text   not null,
  data       jsonb  not null,
  ts         bigint not null default 0,
  updated_at timestamptz not null default now(),
  primary key (coll, id)
);

create index if not exists records_coll_idx on public.records (coll);

-- Guarda la hora de cada cambio.
create or replace function public.touch_updated_at() returns trigger
language plpgsql as $$
begin new.updated_at := now(); return new; end $$;

drop trigger if exists records_touch on public.records;
create trigger records_touch before update on public.records
for each row execute function public.touch_updated_at();

-- Seguridad a nivel de fila (RLS).
-- La app usa la "anon key", que es pública. Estas reglas dejan que cualquiera que
-- tenga la app pueda leer y escribir registros de scouting. Es lo normal para una
-- app de scouting de equipo, pero NO guardes aquí nada privado.
alter table public.records enable row level security;

drop policy if exists "leer registros"   on public.records;
drop policy if exists "crear registros"  on public.records;
drop policy if exists "editar registros" on public.records;
drop policy if exists "borrar registros" on public.records;

create policy "leer registros"   on public.records for select using (true);
create policy "crear registros"  on public.records for insert with check (coll in ('ftc_matches','ftc_pit','frc_matches','frc_pit'));
create policy "editar registros" on public.records for update using (true) with check (coll in ('ftc_matches','ftc_pit','frc_matches','frc_pit'));
create policy "borrar registros" on public.records for delete using (true);

-- Tiempo real: que los cambios de un scout aparezcan al instante en los demás.
do $$ begin
  alter publication supabase_realtime add table public.records;
exception when duplicate_object then null; end $$;

-- Para que los borrados también lleguen en tiempo real con todos sus datos.
alter table public.records replica identity full;
