-- Failed provider requests should not consume monthly or hourly draft quotas.
create or replace function reserve_ai_draft(p_business uuid, p_client text, p_lang text, p_style text, p_monthly int) returns uuid
language plpgsql security definer set search_path=public as $$
declare new_id uuid; v_limit int; today date := (now() at time zone 'Asia/Kolkata')::date;
begin
 perform pg_advisory_xact_lock(hashtext(p_business::text));
 select pl.ai_generation_limit into v_limit from subscriptions s join plans pl on pl.id=s.plan_id
  where s.business_id=p_business and s.status='active' and today between s.start_date and s.expiry_date order by s.created_at desc limit 1;
 v_limit := coalesce(v_limit, (select ai_monthly_limit from app_settings), p_monthly);
 if (select count(*) from ai_review_drafts where business_id=p_business and status in ('pending','generated') and created_at>=date_trunc('month',now())) >= v_limit
  or (select count(*) from ai_review_drafts where business_id=p_business and client_hash=p_client and status in ('pending','generated') and created_at>now()-interval '1 hour') >= 5
 then return null; end if;
 insert into ai_review_drafts(business_id,client_hash,language,writing_style,status) values(p_business,p_client,p_lang,p_style,'pending') returning id into new_id;
 return new_id;
end $$;