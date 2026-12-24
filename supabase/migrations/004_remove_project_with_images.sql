create or replace function public.admin_delete_project_with_images(target_id uuid)
returns boolean
language plpgsql
security invoker
set search_path = public
as $$
declare removed_count integer;
begin
  delete from public.project_images where project_id = target_id;
  delete from public.managed_projects where id = target_id;
  get diagnostics removed_count = row_count;
  return removed_count = 1;
end;
$$;
revoke all on function public.admin_delete_project_with_images(uuid) from public, anon, authenticated;
grant execute on function public.admin_delete_project_with_images(uuid) to service_role;
