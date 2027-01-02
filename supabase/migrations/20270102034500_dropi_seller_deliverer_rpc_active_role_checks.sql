-- DROPI: migrate seller and deliverer RPC authorization to active role memberships.
-- Only the audited seller/deliverer RPCs are rewritten.
do $migration$
declare
  r record;
  v_definition text;
  v_updated text;
begin
  for r in
    select p.oid
    from pg_proc p join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'public' and p.prokind = 'f'
      and p.proname in (
        'accept_delivery_offer','dropi_admin_confirm_reassignment','dropi_admin_list_deliverers',
        'dropi_admin_request_reassignment','dropi_bind_paid_delivery_assignment',
        'dropi_deliverer_confirm_delivery','dropi_deliverer_open_negotiations',
        'dropi_deliverer_pickup_order','dropi_list_open_delivery_negotiations',
        'dropi_update_deliverer_presence','submit_delivery_offer','dropi_create_capture_session',
        'dropi_get_my_shop','dropi_seller_accepted_delivery_offer','dropi_seller_confirm_order',
        'dropi_seller_create_product','dropi_seller_create_shop','dropi_seller_list_products',
        'dropi_seller_list_shops','dropi_seller_order_dashboard','dropi_seller_process_order',
        'dropi_seller_reject_order','dropi_seller_set_product_publication',
        'dropi_seller_update_product','dropi_seller_update_shop','dropi_seller_update_stock'
      )
  loop
    v_definition := pg_get_functiondef(r.oid);
    v_updated := v_definition;
    v_updated := replace(v_updated, 'p.role = ''seller''', 'public.dropi_has_active_role(p.id, ''seller'')');
    v_updated := replace(v_updated, 'p.role=''seller''', 'public.dropi_has_active_role(p.id, ''seller'')');
    v_updated := replace(v_updated, 'role = ''seller''', 'public.dropi_has_active_role(id, ''seller'')');
    v_updated := replace(v_updated, 'role=''seller''', 'public.dropi_has_active_role(id, ''seller'')');
    v_updated := replace(v_updated, 'p.role = ''delivery''', 'public.dropi_has_active_role(p.id, ''delivery'')');
    v_updated := replace(v_updated, 'p.role=''delivery''', 'public.dropi_has_active_role(p.id, ''delivery'')');
    v_updated := replace(v_updated, 'role = ''delivery''', 'public.dropi_has_active_role(id, ''delivery'')');
    v_updated := replace(v_updated, 'role=''delivery''', 'public.dropi_has_active_role(id, ''delivery'')');
    if v_updated is distinct from v_definition then execute v_updated; end if;
  end loop;
end
$migration$;
