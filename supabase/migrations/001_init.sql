-- Enable required extensions
create extension if not exists "uuid-ossp";
create extension if not exists "http";

-- ========================================
-- 3. GLOBAL CONTENT TABLES
-- ========================================

create table if not exists hero_slides (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  subtitle text,
  image_url text not null,
  cta_text text,
  cta_link text,
  sort_order int not null default 0,
  status text not null default 'published' check (status in ('draft','published')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists stat_counters (
  id uuid primary key default gen_random_uuid(),
  page_context text not null default 'homepage',
  label text not null,
  value text not null,
  icon text,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists certifications (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  image_url text not null,
  link text,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists site_content (
  key text primary key,
  value text not null,
  updated_at timestamptz not null default now()
);

create table if not exists client_logos (
  id uuid primary key default gen_random_uuid(),
  name text,
  image_url text not null,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists portfolio_items (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  image_url text not null,
  category text,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists testimonials (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text,
  photo_url text,
  quote text not null,
  page_context text not null default 'all',
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists article_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique
);

create table if not exists articles (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  excerpt text,
  content text not null,
  cover_image_url text,
  category_id uuid references article_categories(id),
  author_name text default 'Admin',
  status text not null default 'draft' check (status in ('draft','published')),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ========================================
-- 4. SOLUTION STRUCTURE TABLES
-- ========================================

create table if not exists solution_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  sort_order int not null default 0
);

create table if not exists solution_products (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references solution_categories(id),
  name text not null,
  slug text not null unique,
  has_industry_pages boolean not null default false,
  sort_order int not null default 0
);

create table if not exists product_industry_pages (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references solution_products(id),
  name text not null,
  slug text not null unique,
  sort_order int not null default 0
);

-- ========================================
-- 5. POLYMORPHIC PAGE CONTENT TABLES
-- ========================================

create table if not exists page_client_logos (
  id uuid primary key default gen_random_uuid(),
  page_type text not null check (page_type in ('product','industry_page')),
  page_id uuid not null,
  name text,
  image_url text not null,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists page_portfolio_items (
  id uuid primary key default gen_random_uuid(),
  page_type text not null check (page_type in ('product','industry_page')),
  page_id uuid not null,
  title text,
  image_url text not null,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists page_downloads (
  id uuid primary key default gen_random_uuid(),
  page_type text not null check (page_type in ('product','industry_page')),
  page_id uuid not null,
  label text not null,
  file_url text not null,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- ========================================
-- 6. PRODUCT CARDS TABLES
-- ========================================

create table if not exists product_cards (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  series_name text,
  form_factor text check (form_factor in ('tower','rack','tower-rack')),
  capacity_range text,
  capacity_va numeric,
  image_url text not null,
  datasheet_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists product_card_placements (
  id uuid primary key default gen_random_uuid(),
  product_card_id uuid not null references product_cards(id) on delete cascade,
  page_type text not null check (page_type in ('product','industry_page')),
  page_id uuid not null,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- ========================================
-- 7. FORM SUBMISSION TABLE
-- ========================================

create table if not exists form_submissions (
  id uuid primary key default gen_random_uuid(),
  form_type text not null check (form_type in ('konsultasi','mitra','connect','kalkulator')),
  name text not null,
  email text,
  phone text,
  company text,
  message text,
  source_page text,
  status text not null default 'new' check (status in ('new','contacted','closed')),
  created_at timestamptz not null default now()
);

-- ========================================
-- 8. AUTH & MEDIA TABLES
-- ========================================

create table if not exists admin_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  role text not null default 'admin',
  created_at timestamptz not null default now()
);

create table if not exists media_files (
  id uuid primary key default gen_random_uuid(),
  file_url text not null,
  file_name text not null,
  file_type text,
  uploaded_by uuid references admin_profiles(id),
  created_at timestamptz not null default now()
);

-- ========================================
-- INDEXES
-- ========================================

create index if not exists idx_articles_slug on articles(slug);
create index if not exists idx_articles_status on articles(status);
create index if not exists idx_solution_products_category on solution_products(category_id);
create index if not exists idx_industry_pages_product on product_industry_pages(product_id);
create index if not exists idx_page_client_logos on page_client_logos(page_type, page_id);
create index if not exists idx_page_portfolio_items on page_portfolio_items(page_type, page_id);
create index if not exists idx_page_downloads on page_downloads(page_type, page_id);
create index if not exists idx_product_card_placements on product_card_placements(page_type, page_id);
create index if not exists idx_form_submissions_status on form_submissions(status);

-- ========================================
-- RLS POLICIES
-- ========================================

-- Enable RLS on all tables
alter table hero_slides enable row level security;
alter table stat_counters enable row level security;
alter table certifications enable row level security;
alter table site_content enable row level security;
alter table client_logos enable row level security;
alter table portfolio_items enable row level security;
alter table testimonials enable row level security;
alter table article_categories enable row level security;
alter table articles enable row level security;
alter table solution_categories enable row level security;
alter table solution_products enable row level security;
alter table product_industry_pages enable row level security;
alter table page_client_logos enable row level security;
alter table page_portfolio_items enable row level security;
alter table page_downloads enable row level security;
alter table product_cards enable row level security;
alter table product_card_placements enable row level security;
alter table form_submissions enable row level security;
alter table admin_profiles enable row level security;
alter table media_files enable row level security;

-- Public read for published content
create policy "public_read_hero_slides" on hero_slides
  for select using (status = 'published');

create policy "public_read_stat_counters" on stat_counters
  for select using (true);

create policy "public_read_certifications" on certifications
  for select using (true);

create policy "public_read_site_content" on site_content
  for select using (true);

create policy "public_read_client_logos" on client_logos
  for select using (true);

create policy "public_read_portfolio_items" on portfolio_items
  for select using (true);

create policy "public_read_testimonials" on testimonials
  for select using (true);

create policy "public_read_articles" on articles
  for select using (status = 'published');

create policy "public_read_solution_categories" on solution_categories
  for select using (true);

create policy "public_read_solution_products" on solution_products
  for select using (true);

create policy "public_read_product_industry_pages" on product_industry_pages
  for select using (true);

create policy "public_read_page_client_logos" on page_client_logos
  for select using (true);

create policy "public_read_page_portfolio_items" on page_portfolio_items
  for select using (true);

create policy "public_read_page_downloads" on page_downloads
  for select using (true);

create policy "public_read_product_cards" on product_cards
  for select using (true);

create policy "public_read_product_card_placements" on product_card_placements
  for select using (true);

-- Public insert for form submissions
create policy "public_insert_form_submissions" on form_submissions
  for insert with check (true);

-- Admin-only write policies (simplified - check auth.uid() exists)
create policy "admin_all_hero_slides" on hero_slides
  for all using (
    exists (select 1 from admin_profiles where admin_profiles.id = auth.uid())
  );

create policy "admin_all_stat_counters" on stat_counters
  for all using (
    exists (select 1 from admin_profiles where admin_profiles.id = auth.uid())
  );

create policy "admin_all_certifications" on certifications
  for all using (
    exists (select 1 from admin_profiles where admin_profiles.id = auth.uid())
  );

create policy "admin_all_site_content" on site_content
  for all using (
    exists (select 1 from admin_profiles where admin_profiles.id = auth.uid())
  );

create policy "admin_all_client_logos" on client_logos
  for all using (
    exists (select 1 from admin_profiles where admin_profiles.id = auth.uid())
  );

create policy "admin_all_portfolio_items" on portfolio_items
  for all using (
    exists (select 1 from admin_profiles where admin_profiles.id = auth.uid())
  );

create policy "admin_all_testimonials" on testimonials
  for all using (
    exists (select 1 from admin_profiles where admin_profiles.id = auth.uid())
  );

create policy "admin_all_articles" on articles
  for all using (
    exists (select 1 from admin_profiles where admin_profiles.id = auth.uid())
  );

create policy "admin_all_product_cards" on product_cards
  for all using (
    exists (select 1 from admin_profiles where admin_profiles.id = auth.uid())
  );

create policy "admin_all_page_client_logos" on page_client_logos
  for all using (
    exists (select 1 from admin_profiles where admin_profiles.id = auth.uid())
  );

create policy "admin_all_page_portfolio_items" on page_portfolio_items
  for all using (
    exists (select 1 from admin_profiles where admin_profiles.id = auth.uid())
  );

create policy "admin_all_page_downloads" on page_downloads
  for all using (
    exists (select 1 from admin_profiles where admin_profiles.id = auth.uid())
  );

create policy "admin_all_product_card_placements" on product_card_placements
  for all using (
    exists (select 1 from admin_profiles where admin_profiles.id = auth.uid())
  );

create policy "admin_read_form_submissions" on form_submissions
  for select using (
    exists (select 1 from admin_profiles where admin_profiles.id = auth.uid())
  );

create policy "admin_update_form_submissions" on form_submissions
  for update using (
    exists (select 1 from admin_profiles where admin_profiles.id = auth.uid())
  );

create policy "admin_all_media_files" on media_files
  for all using (
    exists (select 1 from admin_profiles where admin_profiles.id = auth.uid())
  );
