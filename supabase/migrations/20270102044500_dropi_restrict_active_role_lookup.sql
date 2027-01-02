-- Restrict role-membership checks to the caller or an existing administrator.
create or replace function public.dropi_has_active_role(p_user_id uuid, p_role_code text)
returns boolean language sql stable security definer set search_path = ''
as $function$
  select
    (p_user_id = (select auth.uid())
      or exists (
        select 1 from public.profiles admin_profile
        where admin_profile.id = (select auth.uid())
          and admin_profile.role = 'admin'
      ))
    and exists (
      select 1 from public.user_roles ur
      where ur.user_id = p_user_id
        and ur.role_code = p_role_code
        and ur.status = 'active'
    );
$function$;
revoke all on function public.dropi_has_active_role(uuid, text) from public;
grant execute on function public.dropi_has_active_role(uuid, text) to authenticated;
