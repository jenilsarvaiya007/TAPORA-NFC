alter table business_profiles add column languages text[] not null default '{English,Gujarati,Hindi}';
alter table nfc_cards add column programmed bool not null default false, add column tested bool not null default false;
create function reset_card_checks() returns trigger language plpgsql as $$
begin
  if old.business_id is distinct from new.business_id then new.programmed := old.programmed; new.tested := false; end if;
  return new;
end $$;
create trigger card_checks before update on nfc_cards for each row execute function reset_card_checks();
create or replace function ai_review_context(p_slug text) returns jsonb language sql stable security definer set search_path=public as $$
 select jsonb_build_object('id',b.id,'name',b.business_name,'review',b.google_review_url,'languages',coalesce(p.languages,'{English,Gujarati,Hindi}'))
 from businesses b left join business_profiles p on p.business_id=b.id
 where b.slug=p_slug and b.status='active' and coalesce(p.is_active,true) and coalesce(p.show_ai_review,true)
 and (select ai_enabled from app_settings) $$;
