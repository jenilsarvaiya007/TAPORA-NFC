create function log_event(p_slug text, p_type text, p_source text, p_session text) returns void language plpgsql security definer set search_path=public as $$
declare biz uuid;
begin
  select b.id into biz from businesses b left join business_profiles p on p.business_id=b.id where b.slug=p_slug and b.status='active' and coalesce(p.is_active,true);
  if biz is null or (select count(*) from analytics_events where business_id=biz and session_id=p_session and created_at>now()-interval '1 minute')>=30 then return; end if;
  insert into analytics_events(business_id,event_type,source,session_id) values(biz,p_type,p_source,p_session);
end $$;
revoke execute on function log_event(text,text,text,text) from public, anon, authenticated;
grant execute on function log_event(text,text,text,text) to service_role;

-- security invoker: row-level security keeps this admin-only
create function analytics_summary(p_from date, p_to date, p_business uuid default null) returns jsonb language sql stable as $$
 with e as (select * from analytics_events where created_at >= p_from::timestamp at time zone 'Asia/Kolkata'
   and created_at < (p_to+1)::timestamp at time zone 'Asia/Kolkata' and (p_business is null or business_id=p_business))
 select jsonb_build_object(
  'types', (select coalesce(jsonb_object_agg(event_type,n),'{}') from (select event_type,count(*) n from e group by 1) t),
  'sources', (select coalesce(jsonb_object_agg(s,n),'{}') from (select coalesce(source,'direct') s,count(*) n from e where event_type='profile_view' group by 1) t),
  'daily', (select coalesce(jsonb_agg(jsonb_build_object('day',d,'n',n) order by d),'[]') from (select (created_at at time zone 'Asia/Kolkata')::date d,count(*) n from e where event_type='profile_view' group by 1) t),
  'top', (select coalesce(jsonb_agg(jsonb_build_object('name',name,'n',n) order by n desc),'[]') from (select b.business_name name,count(*) n from e join businesses b on b.id=e.business_id where e.event_type='profile_view' group by b.id,b.business_name order by n desc limit 10) t)) $$;
