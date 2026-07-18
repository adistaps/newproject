# SUPABASE SCHEMA — Website Prolink Indonesia

> Satu sumber kebenaran skema database, dipakai bersama oleh web publik (baca/`lib/queries`) dan admin panel (tulis/CRUD). Jika ada penyesuaian skema di kemudian hari, dokumen ini yang diupdate duluan sebelum migration SQL ditulis.

## 1. Prinsip Desain Skema

- **Bukan block builder** — setiap halaman produk/industri tetap hardcode section-nya di kode (lihat `01_ARCHITECTURE.md`), tabel database hanya menyimpan **konten yang repeatable**: hero slide, stat counter, sertifikasi, logo klien, portofolio, download, product card, testimoni, artikel, form submission.
- **Polymorphic relation** dipakai untuk data yang menempel ke banyak jenis halaman (`page_client_logos`, `page_portfolio_items`, `page_downloads`, `product_card_placements`) via kolom `page_type` + `page_id` — **bukan foreign key langsung**, karena `page_id` bisa merujuk ke `solution_products` ATAU `product_industry_pages`. Validasi integritas dilakukan di server (admin panel), bukan di level DB constraint.
- Penambahan produk/halaman solusi baru = kerja developer (insert baris baru ke `solution_products`/`product_industry_pages` + bikin route & komponen baru), bukan fitur self-service di admin.

## 2. Mapping Halaman → Row Referensi

Karena struktur URL final sudah kebab-case per kategori (`00_PRD.md` §2), setiap baris `solution_products` dan `product_industry_pages` punya `slug` yang **harus identik** dengan segmen URL:

| Kategori | `solution_categories.slug` |
|---|---|
| Power Solution | `power-solution` |
| Renewable Energy | `renewable-energy` |
| Water Desalination Solutions | `water-desalination-solution` |

| Produk (`solution_products`) | `slug` | Punya sub-industri? |
|---|---|---|
| UPS Line Interactive | `ups-line-interactive` | tidak |
| UPS Online | `ups-online` | ya → lihat `product_industry_pages` |
| Stabilizer | `stabilizer` | tidak |
| EV Charger — AC | `ev-charger-ac` | tidak |
| EV Charger — DC | `ev-charger-dc` | tidak |
| Hybrid Inverter | `hybrid-inverter` | tidak |
| Nusa Tirta Water | `nusa-tirta-water` | tidak |

| Industri UPS Online (`product_industry_pages`) | `slug` | `solution_products.id` induk |
|---|---|---|
| Data Center | `data-center` | id UPS Online |
| Peralatan Medis | `medical` | id UPS Online |
| Manufaktur Industri | `manufaktur` | id UPS Online |
| Perbankan & Keuangan | `banking` | id UPS Online |

> Catatan: EV Charger AC & DC diperlakukan sebagai **2 baris terpisah** di `solution_products` (bukan 1 produk + industri page), karena masing-masing punya route file sendiri sesuai keputusan Putra — bukan tab client-side.

## 3. Tabel — Konten Global (dipakai lintas halaman)

```sql
-- Homepage hero slider
create table hero_slides (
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

-- Stat counter (Beranda: 500+ Proyek, dst) — page_context untuk pisahkan konteks pemakaian
create table stat_counters (
  id uuid primary key default gen_random_uuid(),
  page_context text not null default 'homepage', -- homepage | tentang-kami | dll
  label text not null,
  value text not null,       -- teks bebas, misal "500+", "30+"
  icon text,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- Sertifikasi
create table certifications (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  image_url text not null,
  link text,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- Konten teks bebas key-value (Visi, Misi, Profil Perusahaan, dsb)
create table site_content (
  key text primary key,       -- 'visi' | 'misi' | 'profil_perusahaan' | dst
  value text not null,
  updated_at timestamptz not null default now()
);

-- Logo klien GLOBAL (Beranda) — BEDA dari page_client_logos (per-halaman produk)
create table client_logos (
  id uuid primary key default gen_random_uuid(),
  name text,
  image_url text not null,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- Portofolio GLOBAL (Tentang Kami, grid+filter+pagination) — BEDA dari page_portfolio_items
create table portfolio_items (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  image_url text not null,
  category text,             -- untuk filter tab: 'data-center' | 'renewable-energy' | 'ev-charger' | dll
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- Testimoni
create table testimonials (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text,                 -- "RS Tarakan", dsb
  photo_url text,
  quote text not null,
  page_context text not null default 'all', -- 'homepage' | 'kontak' | 'all' | slug produk tertentu
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- Kategori artikel
create table article_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,        -- "Tips & Saran", "Berita", dst
  slug text not null unique
);

-- Artikel
create table articles (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  excerpt text,
  content text not null,      -- rich text HTML dari Tiptap
  cover_image_url text,
  category_id uuid references article_categories(id),
  author_name text default 'Admin',
  status text not null default 'draft' check (status in ('draft','published')),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
```

## 4. Tabel — Struktur Solusi (Kategori, Produk, Industri Page)

```sql
create table solution_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,          -- "Power Solution"
  slug text not null unique,   -- "power-solution"
  sort_order int not null default 0
);

create table solution_products (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references solution_categories(id),
  name text not null,           -- "UPS Online"
  slug text not null unique,    -- "ups-online" — HARUS sama dengan segmen folder/URL
  has_industry_pages boolean not null default false,
  sort_order int not null default 0
);

create table product_industry_pages (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references solution_products(id), -- induk, misal UPS Online
  name text not null,           -- "Manufaktur Industri"
  slug text not null unique,    -- "manufaktur"
  sort_order int not null default 0
);
```

## 5. Tabel — Konten Polymorphic per Halaman Produk/Industri

```sql
-- page_type membedakan apakah page_id merujuk ke solution_products atau product_industry_pages
-- TIDAK ADA foreign key constraint langsung di page_id — validasi integritas WAJIB di server action

create table page_client_logos (
  id uuid primary key default gen_random_uuid(),
  page_type text not null check (page_type in ('product','industry_page')),
  page_id uuid not null,
  name text,
  image_url text not null,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create table page_portfolio_items (
  id uuid primary key default gen_random_uuid(),
  page_type text not null check (page_type in ('product','industry_page')),
  page_id uuid not null,
  title text,
  image_url text not null,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create table page_downloads (
  id uuid primary key default gen_random_uuid(),
  page_type text not null check (page_type in ('product','industry_page')),
  page_id uuid not null,
  label text not null,          -- teks bebas, misal "Datasheet Solar Inverter"
  file_url text not null,       -- PDF di bucket 'documents'
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);
```

## 6. Tabel — Product Cards (Reusable Lintas Halaman)

```sql
create table product_cards (
  id uuid primary key default gen_random_uuid(),
  name text not null,             -- "PRO901-ES1 1KVA"
  series_name text,
  form_factor text check (form_factor in ('tower','rack','tower-rack')),
  capacity_range text,            -- teks bebas, "500VA to 3KVA"
  capacity_va numeric,            -- angka murni untuk sorting
  image_url text not null,
  datasheet_url text,             -- terpisah dari page_downloads, ini spesifik ke kartu produknya
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- penempatan kartu produk ke halaman tertentu, urutan tampil bisa beda per halaman
create table product_card_placements (
  id uuid primary key default gen_random_uuid(),
  product_card_id uuid not null references product_cards(id) on delete cascade,
  page_type text not null check (page_type in ('product','industry_page')),
  page_id uuid not null,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);
```

## 7. Tabel — Form Submission (Leads)

```sql
create table form_submissions (
  id uuid primary key default gen_random_uuid(),
  form_type text not null check (form_type in ('konsultasi','mitra','connect','kalkulator')),
  name text not null,
  email text,
  phone text,
  company text,
  message text,
  source_page text,             -- path halaman asal submit, untuk tracking
  status text not null default 'new' check (status in ('new','contacted','closed')),
  created_at timestamptz not null default now()
);
```

## 8. Tabel — Auth & Media (Pendukung Admin Panel)

```sql
create table admin_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  role text not null default 'admin', -- disiapkan extensible, fase awal 1 role saja dipakai
  created_at timestamptz not null default now()
);

create table media_files (
  id uuid primary key default gen_random_uuid(),
  file_url text not null,
  file_name text not null,
  file_type text,               -- image/pdf/dll
  uploaded_by uuid references admin_profiles(id),
  created_at timestamptz not null default now()
);
```

## 9. Supabase Storage Buckets

| Bucket | Isi | Akses |
|---|---|---|
| `public-assets` | gambar (hero, produk, logo, portofolio) | public read |
| `documents` | file PDF (datasheet, brochure, user guide) | public read |

## 10. Row Level Security (RLS) — Garis Besar

- Semua tabel di atas: **public read** untuk data berstatus `published` (atau tanpa kolom status → selalu public read, mis. `client_logos`, `product_cards`).
- Insert/update/delete: **hanya role `authenticated` dengan profil di `admin_profiles`** — dicek via policy yang query ke `admin_profiles` berdasarkan `auth.uid()`.
- `form_submissions`: insert bebas dari publik (anon) untuk keperluan form di web publik, tapi **select/update hanya admin**.
- Detail policy SQL lengkap ditulis saat implementasi migration, mengikuti garis besar ini.

## 11. Catatan Migrasi dari Mock ke Real Data

Struktur tipe di `lib/types/index.ts` (web publik) harus mengikuti bentuk **hasil mapping** dari tabel di atas (camelCase, sudah digabung/joined), bukan mentah snake_case dari Supabase. Fungsi mapping ditulis di `lib/queries/*.ts` masing-masing (lihat `01_ARCHITECTURE.md` §5.2).
