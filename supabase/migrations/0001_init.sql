create table admins(id uuid primary key default gen_random_uuid(), auth_user_id uuid unique not null references auth.users, email text not null, full_name text, status text not null default 'active', created_at timestamptz default now(), updated_at timestamptz default now());
create table businesses(id uuid primary key default gen_random_uuid(), business_name text not null, slug text unique not null check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'), category text, description text, logo_url text, cover_image_url text,
 phone text check (phone ~ '^\+[0-9]{8,15}$'), whatsapp_number text check (whatsapp_number ~ '^[0-9]{8,15}$'), email text,
 website_url text check (website_url ~* '^https?://'), instagram_url text check (instagram_url ~* '^https://'), facebook_url text check (facebook_url ~* '^https://'),
 google_review_url text check (google_review_url ~* '^https://'), google_maps_url text check (google_maps_url ~* '^https://'), address text, city text, state text, country text default 'India',
 status text not null default 'active' check (status in ('active','suspended','archived')), created_at timestamptz default now(), updated_at timestamptz default now());
create table business_profiles(id uuid primary key default gen_random_uuid(), business_id uuid unique not null references businesses, template text default 'general', theme text default 'dark', accent_color text default '#C9A96E' check (accent_color ~ '^#[0-9A-Fa-f]{6}$'), profile_settings jsonb default '{}', show_whatsapp bool default true, show_instagram bool default true, show_phone bool default true, show_website bool default true, show_address bool default true, show_ai_review bool default true, is_active bool default true, created_at timestamptz default now(), updated_at timestamptz default now());
create table nfc_cards(id uuid primary key default gen_random_uuid(), card_uid text unique, card_name text not null, card_type text check (card_type in ('NTAG213','NTAG215','NTAG216')), serial_number text, activation_code_hash text, business_id uuid references businesses, status text not null default 'unassigned' check (status in ('unassigned','registered','active','suspended','lost','replaced','deactivated')), assigned_at timestamptz, activated_at timestamptz, deactivated_at timestamptz, created_at timestamptz default now(), updated_at timestamptz default now());
create table ai_review_drafts(id uuid primary key default gen_random_uuid(), business_id uuid not null references businesses, language text, writing_style text, feedback_reference text, draft_text text, model_used text, token_usage int, status text, created_at timestamptz default now());
create table analytics_events(id bigint generated always as identity primary key, business_id uuid not null references businesses, event_type text not null check (event_type in ('profile_view','google_review_click','ai_review_open','ai_review_generate','ai_review_copy','whatsapp_click','instagram_click','phone_click','website_click','qr_visit','nfc_attributed_visit')), source text, session_id text, metadata jsonb, created_at timestamptz default now());
create table ai_usage(id uuid primary key default gen_random_uuid(), business_id uuid not null references businesses, draft_id uuid references ai_review_drafts on delete set null, model text, input_tokens int, output_tokens int, estimated_cost numeric(12,6), created_at timestamptz default now());
create table plans(id uuid primary key default gen_random_uuid(), name text not null, description text, price numeric(10,2), billing_period text, business_limit int, card_limit int, ai_generation_limit int, features jsonb default '[]', is_active bool default true, created_at timestamptz default now());
create table subscriptions(id uuid primary key default gen_random_uuid(), business_id uuid not null references businesses, plan_id uuid not null references plans, status text, start_date date, expiry_date date, renewal_date date, created_at timestamptz default now(), updated_at timestamptz default now());
create table audit_logs(id bigint generated always as identity primary key, admin_id uuid references admins, action text not null, entity_type text, entity_id uuid, metadata jsonb, created_at timestamptz default now());
create index on nfc_cards(status); create index on nfc_cards(business_id);
create index on analytics_events(business_id, created_at); create index on ai_usage(business_id, created_at); create index on subscriptions(status);

create function is_admin() returns boolean language sql stable security definer set search_path=public as
$$ select exists(select 1 from admins where auth_user_id=auth.uid() and status='active') $$;
do $$ declare t text; begin
 foreach t in array array['admins','businesses','business_profiles','nfc_cards','ai_review_drafts','analytics_events','ai_usage','plans','subscriptions','audit_logs'] loop
  execute format('alter table %I enable row level security', t);
  execute format('create policy admin_all on %I for all to authenticated using (is_admin()) with check (is_admin())', t);
 end loop; end $$;

-- The only public read path: returns safe fields and honours visibility switches.
create function public_profile(p_slug text) returns jsonb language sql stable security definer set search_path=public as $$
 select case when b.status<>'active' or not coalesce(p.is_active,true) then jsonb_build_object('available',false)
 else jsonb_build_object('available',true,'name',b.business_name,'category',b.category,'description',b.description,'logo',b.logo_url,
  'accent',coalesce(p.accent_color,'#C9A96E'),
  'whatsapp',case when coalesce(p.show_whatsapp,true) then b.whatsapp_number end,
  'instagram',case when coalesce(p.show_instagram,true) then b.instagram_url end,
  'phone',case when coalesce(p.show_phone,true) then b.phone end,
  'website',case when coalesce(p.show_website,true) then b.website_url end,
  'address',case when coalesce(p.show_address,true) then b.address end,
  'maps',b.google_maps_url,'review',b.google_review_url) end
 from businesses b left join business_profiles p on p.business_id=b.id where b.slug=p_slug and b.status<>'archived' $$;
grant execute on function public_profile(text) to anon;
