create function log_card() returns trigger language plpgsql security definer set search_path=public as $$
begin
  if tg_op='INSERT' or old.status is distinct from new.status or old.business_id is distinct from new.business_id then
    insert into audit_logs(admin_id,action,entity_type,entity_id,metadata)
    values((select id from admins where auth_user_id=auth.uid()), new.status, 'nfc_card', new.id, jsonb_build_object('business_id',new.business_id));
  end if;
  return new;
end $$;
create trigger nfc_card_history after insert or update on nfc_cards for each row execute function log_card();
