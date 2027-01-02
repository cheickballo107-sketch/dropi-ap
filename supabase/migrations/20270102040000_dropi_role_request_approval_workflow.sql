-- DROPI: controlled role-request and administrator approval workflow.
create unique index if not exists role_requests_one_open_per_role_idx
on public.role_requests (user_id, role_code)
where status in ('submitted', 'reviewing');

create or replace function public.dropi_request_role(p_role_code text, p_request_note text default null)
returns uuid language plpgsql security definer set search_path = ''
as $function$
declare v_user uuid := auth.uid(); v_id uuid;
begin
  if v_user is null then raise exception 'Authentification obligatoire'; end if;
  if p_role_code not in ('seller', 'delivery') then raise exception 'Rôle demandé non autorisé'; end if;
  if p_request_note is not null and length(trim(p_request_note)) > 1000 then raise exception 'Note trop longue'; end if;
  if public.dropi_has_active_role(v_user, p_role_code) then raise exception 'Ce rôle est déjà actif'; end if;
  insert into public.role_requests(user_id, role_code, status, request_note)
  values (v_user, p_role_code, 'submitted', nullif(trim(p_request_note), ''))
  returning id into v_id;
  return v_id;
exception when unique_violation then raise exception 'Une demande pour ce rôle est déjà en cours';
end;
$function$;

create or replace function public.dropi_admin_review_role_request(p_request_id uuid, p_decision text, p_review_note text default null)
returns boolean language plpgsql security definer set search_path = ''
as $function$
declare v_admin uuid := auth.uid(); v_request public.role_requests%rowtype;
begin
  if v_admin is null or not exists (select 1 from public.profiles p where p.id=v_admin and p.role='admin') then
    raise exception 'Accès administrateur requis';
  end if;
  if p_decision not in ('approved', 'rejected') then raise exception 'Décision invalide'; end if;
  if p_review_note is not null and length(trim(p_review_note)) > 2000 then raise exception 'Note de décision trop longue'; end if;
  select * into v_request from public.role_requests where id=p_request_id for update;
  if not found or v_request.status not in ('submitted', 'reviewing') then raise exception 'Demande introuvable ou déjà traitée'; end if;
  if p_decision='approved' then
    insert into public.user_roles(user_id, role_code, status, activated_at)
    values (v_request.user_id, v_request.role_code, 'active', now())
    on conflict (user_id, role_code)
    do update set status='active', activated_at=now(), updated_at=now();
  end if;
  update public.role_requests
  set status=p_decision, review_note=nullif(trim(p_review_note), ''),
      reviewed_by=v_admin, reviewed_at=now()
  where id=p_request_id;
  insert into public.dropi_admin_audit_log(admin_id, action, target_table, target_id, details)
  values (v_admin, 'role_request_' || p_decision, 'role_requests', p_request_id,
    jsonb_build_object('user_id',v_request.user_id,'role_code',v_request.role_code));
  return true;
end;
$function$;

revoke all on function public.dropi_request_role(text, text) from public;
revoke all on function public.dropi_admin_review_role_request(uuid, text, text) from public;
grant execute on function public.dropi_request_role(text, text) to authenticated;
grant execute on function public.dropi_admin_review_role_request(uuid, text, text) to authenticated;
