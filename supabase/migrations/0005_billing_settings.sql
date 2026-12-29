alter table subscriptions add column payment_notes text;
alter table subscriptions add constraint sub_dates check (expiry_date >= start_date);
alter table plans add constraint plan_values check (price >= 0 and ai_generation_limit >= 0);
create table app_settings(id int primary key default 1 check (id=1), ai_enabled bool not null default true, ai_monthly_limit int not null default 200 check (ai_monthly_limit >= 0));
insert into app_settings default values;
alter table app_settings enable row level security;
create policy admin_all on app_settings for all to authenticated using (is_admin()) with check (is_admin());

create or replace function ai_review_context(p_slug text) returns jsonb language sql stable security definer set search_path=public as $$
 select jsonb_build_object('id',b.id,'name',b.business_name,'review',b.google_review_url)
 from businesses b left join business_profiles p on p.business_id=b.id
 where b.slug=p_slug and b.status='active' and coalesce(p.is_active,true) and coalesce(p.show_ai_review,true)
 and (select ai_enabled from app_settings) $$;

-- Monthly limit: the current plan's limit, otherwise the default from settings.
create or replace function reserve_ai_draft(p_business uuid, p_client text, p_lang text, p_style text, p_monthly int) returns uuid
language plpgsql security definer set search_path=public as $$
declare new_id uuid; v_limit int; today date := (now() at time zone 'Asia/Kolkata')::date;
begin
 perform pg_advisory_xact_lock(hashtext(p_business::text));
 select pl.ai_generation_limit into v_limit from subscriptions s join plans pl on pl.id=s.plan_id
  where s.business_id=p_business and s.status='active' and today between s.start_date and s.expiry_date order by s.created_at desc limit 1;
 v_limit := coalesce(v_limit, (select ai_monthly_limit from app_settings), p_monthly);
 if (select count(*) from ai_review_drafts where business_id=p_business and created_at>=date_trunc('month',now())) >= v_limit
  or (select count(*) from ai_review_drafts where business_id=p_business and client_hash=p_client and created_at>now()-interval '1 hour') >= 5
 then return null; end if;
 insert into ai_review_drafts(business_id,client_hash,language,writing_style,status) values(p_business,p_client,p_lang,p_style,'pending') returning id into new_id;
 return new_id;
end $$;
