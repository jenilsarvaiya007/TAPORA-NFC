insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values('media','media',true,2097152,'{image/png,image/jpeg,image/webp}');
create policy media_admin on storage.objects for insert to authenticated with check (bucket_id='media' and is_admin());

alter function public_profile(text) rename to public_profile_base;
revoke execute on function public_profile_base(text) from public, anon, authenticated;
create function public_profile(p_slug text) returns jsonb language sql stable security definer set search_path=public as $$
 select case when (x.j->>'available')::bool then x.j || (select jsonb_build_object('cover',b.cover_image_url,'theme',p.theme)
   from businesses b left join business_profiles p on p.business_id=b.id where b.slug=p_slug) else x.j end
 from (select public_profile_base(p_slug) j) x $$;
grant execute on function public_profile(text) to anon, authenticated;

create function log_change() returns trigger language plpgsql security definer set search_path=public as $$
begin
  insert into audit_logs(admin_id,action,entity_type,entity_id)
  values((select id from admins where auth_user_id=auth.uid()), lower(tg_op), tg_table_name, new.id);
  return new;
end $$;
create trigger log_business after insert or update on businesses for each row execute function log_change();
create trigger log_plan after insert or update on plans for each row execute function log_change();
create trigger log_subscription after insert or update on subscriptions for each row execute function log_change();
