-- DROPI: active-role authorization helper and core RLS compatibility
create or replace function public.dropi_has_active_role(p_user_id uuid, p_role_code text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $function$
  select exists (
    select 1 from public.user_roles ur
    where ur.user_id = p_user_id
      and ur.role_code = p_role_code
      and ur.status = 'active'
  );
$function$;

revoke all on function public.dropi_has_active_role(uuid, text) from public;
grant execute on function public.dropi_has_active_role(uuid, text) to authenticated;

drop policy if exists shops_insert_owner on public.shops;
create policy shops_insert_owner on public.shops for insert to authenticated
with check (owner_id = (select auth.uid()) and public.dropi_has_active_role((select auth.uid()), 'seller'));

drop policy if exists shops_select_owner on public.shops;
create policy shops_select_owner on public.shops for select to authenticated
using (owner_id = (select auth.uid()) and public.dropi_has_active_role((select auth.uid()), 'seller'));

drop policy if exists shops_update_owner on public.shops;
create policy shops_update_owner on public.shops for update to authenticated
using (owner_id = (select auth.uid()) and public.dropi_has_active_role((select auth.uid()), 'seller'))
with check (owner_id = (select auth.uid()) and public.dropi_has_active_role((select auth.uid()), 'seller'));

drop policy if exists products_insert_owner on public.products;
create policy products_insert_owner on public.products for insert to authenticated
with check (exists (
  select 1 from public.shops s
  where s.id = products.shop_id and s.owner_id = (select auth.uid())
    and public.dropi_has_active_role((select auth.uid()), 'seller')
));

drop policy if exists products_update_owner on public.products;
create policy products_update_owner on public.products for update to authenticated
using (exists (
  select 1 from public.shops s
  where s.id = products.shop_id and s.owner_id = (select auth.uid())
    and public.dropi_has_active_role((select auth.uid()), 'seller')
))
with check (exists (
  select 1 from public.shops s
  where s.id = products.shop_id and s.owner_id = (select auth.uid())
    and public.dropi_has_active_role((select auth.uid()), 'seller')
));

drop policy if exists products_delete_owner on public.products;
create policy products_delete_owner on public.products for delete to authenticated
using (exists (
  select 1 from public.shops s
  where s.id = products.shop_id and s.owner_id = (select auth.uid())
    and public.dropi_has_active_role((select auth.uid()), 'seller')
));

drop policy if exists deliverer_presence_update_own on public.deliverer_presence;
create policy deliverer_presence_update_own on public.deliverer_presence for update to authenticated
using (deliverer_id = (select auth.uid()) and public.dropi_has_active_role((select auth.uid()), 'delivery'))
with check (deliverer_id = (select auth.uid()) and public.dropi_has_active_role((select auth.uid()), 'delivery'));
