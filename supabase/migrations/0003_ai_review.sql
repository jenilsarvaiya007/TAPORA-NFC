alter table ai_review_drafts add column client_hash text;
create function ai_review_context(p_slug text) returns jsonb language sql stable security definer set search_path=public as $$
 select jsonb_build_object('id',b.id,'name',b.business_name,'review',b.google_review_url)
 from businesses b left join business_profiles p on p.business_id=b.id
 where b.slug=p_slug and b.status='active' and coalesce(p.is_active,true) and coalesce(p.show_ai_review,true) $$;
-- Checks both limits and reserves a slot in one locked step.
create function reserve_ai_draft(p_business uuid, p_client text, p_lang text, p_style text, p_monthly int) returns uuid
language plpgsql security definer set search_path=public as $$
declare new_id uuid;
begin
 perform pg_advisory_xact_lock(hashtext(p_business::text));
 if (select count(*) from ai_review_drafts where business_id=p_business and created_at>=date_trunc('month',now())) >= p_monthly
  or (select count(*) from ai_review_drafts where business_id=p_business and client_hash=p_client and created_at>now()-interval '1 hour') >= 5
 then return null; end if;
 insert into ai_review_drafts(business_id,client_hash,language,writing_style,status) values(p_business,p_client,p_lang,p_style,'pending') returning id into new_id;
 return new_id;
end $$;
revoke execute on function reserve_ai_draft(uuid,text,text,text,int) from public, anon, authenticated;
grant execute on function reserve_ai_draft(uuid,text,text,text,int) to service_role;
