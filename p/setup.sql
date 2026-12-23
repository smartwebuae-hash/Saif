-- صفحات الأشخاص: جدول + صلاحيات + مخزن صور
-- يعتمد على الدالة الموجودة public.is_menu_admin()
create table public.person_pages (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug = '_home' or slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name text not null check (length(btrim(name)) > 0),
  published boolean not null default true,   -- الرابط يعمل
  listed boolean not null default true,      -- تظهر في الصفحة الرئيسية
  sort integer not null default 0,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.person_pages enable row level security;

revoke all on public.person_pages from anon, authenticated;
grant select on public.person_pages to anon, authenticated;
grant insert, update, delete on public.person_pages to authenticated;

-- الزوار يرون القائمة المعروضة فقط، أما الصفحات المخفية فلا تُفتح إلا بمعرفة رابطها
create policy "pages public list" on public.person_pages for select to anon, authenticated
  using (published and listed);
create policy "pages admin all" on public.person_pages for all to authenticated
  using (public.is_menu_admin()) with check (public.is_menu_admin());

create function public.get_person_page(p_slug text)
returns table (slug text, name text, data jsonb)
language sql stable security definer set search_path = '' as $$
  select t.slug, t.name, t.data from public.person_pages t
  where t.slug = lower(p_slug) and t.published;
$$;
revoke all on function public.get_person_page(text) from public;
grant execute on function public.get_person_page(text) to anon, authenticated;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('person-images', 'person-images', true, 5242880, array['image/jpeg']);
create policy "person images admin" on storage.objects for all to authenticated
  using (bucket_id = 'person-images' and public.is_menu_admin())
  with check (bucket_id = 'person-images' and public.is_menu_admin());
