-- Ensure sellers with an active membership can read their own unpublished products.
drop policy if exists products_select_owner on public.products;
create policy products_select_owner on public.products
for select to authenticated
using (
  is_published = true
  or exists (
    select 1 from public.shops s
    where s.id = products.shop_id
      and s.owner_id = (select auth.uid())
      and public.dropi_has_active_role((select auth.uid()), 'seller')
  )
);
