-- DROPI: migrate buyer RPC authorization to active role memberships.
do $migration$
declare r record; v_definition text; v_updated text;
begin
  for r in
    select p.oid from pg_proc p join pg_namespace n on n.oid=p.pronamespace
    where n.nspname='public' and p.prokind='f'
      and p.proname in ('dropi_buyer_cancel_order','dropi_buyer_delivery_negotiation',
        'dropi_buyer_order_history','dropi_create_capture_session','dropi_create_order',
        'dropi_open_return_case','start_delivery_negotiation')
  loop
    v_definition := pg_get_functiondef(r.oid);
    v_updated := v_definition;
    v_updated := replace(v_updated, 'p.role = ''buyer''', 'public.dropi_has_active_role(p.id, ''buyer'')');
    v_updated := replace(v_updated, 'p.role=''buyer''', 'public.dropi_has_active_role(p.id, ''buyer'')');
    v_updated := replace(v_updated, 'role = ''buyer''', 'public.dropi_has_active_role(id, ''buyer'')');
    v_updated := replace(v_updated, 'role=''buyer''', 'public.dropi_has_active_role(id, ''buyer'')');
    if v_updated is distinct from v_definition then execute v_updated; end if;
  end loop;
end
$migration$;
