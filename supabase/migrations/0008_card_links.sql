-- Returns a slug only while the card is active and its business is active.
create function card_target(p_card text) returns text language sql stable security definer set search_path=public as $$
 select b.slug from nfc_cards c join businesses b on b.id=c.business_id
 where c.id::text=p_card and c.status='active' and b.status='active' $$;
grant execute on function card_target(text) to anon, authenticated;
