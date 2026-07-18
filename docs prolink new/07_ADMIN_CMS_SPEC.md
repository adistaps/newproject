# ADMIN CMS SPEC — Website Prolink Indonesia

> Revisi dari spek admin panel versi lama, diselaraskan dengan struktur folder & routing baru di `01_ARCHITECTURE.md` dan skema di `06_SUPABASE_SCHEMA.md`. Dokumen ini acuan utama untuk build admin panel.

## 1. Prinsip

- Admin panel **mengelola konten repeatable**, bukan builder layout. Section unik tiap halaman tetap hardcode di kode web publik.
- Setiap modul admin memetakan 1:1 ke tabel di `06_SUPABASE_SCHEMA.md`.
- Setelah mutasi data (create/update/delete), panggil `revalidatePath()` untuk path publik terkait supaya perubahan langsung terlihat tanpa redeploy.
- Admin panel tetap bisa dibuka (meski data kosong) kalau env Supabase belum diisi — ikuti pola fallback yang sama seperti web publik (`isSupabaseConfigured()`).

## 2. Auth & Middleware

- Supabase Auth email/password.
- `src/middleware.ts` — cek session di semua route `/admin/*` kecuali `/admin/login`, redirect ke login kalau belum authenticated.
- Role check via `admin_profiles.role` — fase awal 1 role (`admin`), struktur query disiapkan extensible untuk role lain nanti.

## 3. Layout & Navigasi

Sidebar modul:
1. Dashboard
2. Homepage
3. Solusi (Kategori & Produk — read only info + akses ke Page Sections)
4. Product Cards
5. Artikel
6. Testimoni
7. Logo Klien Global
8. Portofolio Global
9. Leads / Form Submissions
10. Media Library (terintegrasi di semua form upload, tidak perlu halaman tersendiri wajib — bisa berupa modal picker)

## 4. Modul: Dashboard (`/admin/dashboard`)

Ringkasan sederhana: jumlah leads baru minggu ini, jumlah artikel published, jumlah produk aktif. Cukup query count, tidak perlu chart kompleks di fase awal.

## 5. Modul: Homepage (`/admin/homepage`)

Field-based form per section (bukan CRUD list generik lepas-lepas):
- **Hero Slider** — CRUD `hero_slides`: title, subtitle, image_url (upload ke `public-assets`), cta_text, cta_link, sort_order (drag reorder), status
- **Stat Counters** — CRUD `stat_counters` filter `page_context = 'homepage'`
- **Sertifikasi** — CRUD `certifications`
- **Visi & Misi / Profil Perusahaan** — edit langsung value `site_content` untuk key `visi`, `misi`, `profil_perusahaan` (bukan CRUD list — key sudah unique & fixed)

## 6. Modul: Solusi & Page Sections

### 6.1 `/admin/solusi` — List
Read-only: tampilkan data `solution_categories` → `solution_products` → (kalau `has_industry_pages`) → `product_industry_pages`, sesuai mapping slug di `06_SUPABASE_SCHEMA.md` §2. **Tidak ada tombol tambah kategori/produk baru** — penambahan produk/halaman baru tetap kerja developer (route + komponen baru di web publik, baru insert baris DB manual/migration). Tiap baris produk/industri punya tombol "Kelola Sections".

### 6.2 `/admin/solusi/[slug]/sections` (produk maupun industri page)
4 section sebagai tab/accordion:
1. **Logo Klien** (`page_client_logos`) — upload logo, nama opsional, reorder. Judul section (hardcode di komponen publik) tidak diinput di sini.
2. **Portofolio** (`page_portfolio_items`) — upload gambar, judul opsional, reorder.
3. **Downloads** (`page_downloads`) — label bebas, upload PDF ke bucket `documents`, reorder, repeatable tanpa batas.
4. **Product Cards** (`product_card_placements`) — checkbox multi-select dari `product_cards` yang sudah ada (modul 7), plus atur urutan tampil khusus halaman ini.

**Detail teknis wajib:**
- Route menerima parameter yang menentukan apakah target adalah `solution_products` atau `product_industry_pages` — gunakan slug lengkap dari struktur URL (mis. `power-solution/ups-online/manufaktur` untuk industry page, `power-solution/stabilizer` untuk produk langsung) supaya konsisten dengan routing web publik, lalu resolve ke `page_type` + `page_id` di server.
- **Validasi server-side wajib** sebelum insert ke `page_client_logos`/`page_portfolio_items`/`page_downloads`: pastikan `page_id` benar-benar ada di `solution_products` atau `product_industry_pages` sesuai `page_type` — karena bukan FK langsung di DB.
- Reorder: update `sort_order` batch sekali saat drag-drop selesai, jangan kirim request per-item saat drag berlangsung.
- Tombol "Lihat di halaman publik" membuka tab baru ke URL publik terkait (bangun URL dari slug kategori+produk+industri sesuai `00_PRD.md` §2).
- Tidak perlu validasi field required lintas section — tiap section optional sesuai variasi desain masing-masing halaman.
- Query helper di `lib/queries/pageSections.ts` (tambahkan fungsi insert/update/delete di sini, konsisten satu file untuk domain ini, bukan file baru terpisah).

## 7. Modul: Product Cards (`/admin/produk-cards`)

CRUD independen:
- Form: nama, series_name, form_factor (dropdown), capacity_range (teks bebas), capacity_va (angka, untuk sorting), gambar utama (upload), datasheet PDF (upload opsional, field terpisah dari `page_downloads`)
- List view: tabel + search + filter
- Tombol "Lihat halaman mana saja memakai kartu ini" — query `product_card_placements` join `solution_products`/`product_industry_pages`

## 8. Modul CMS Lain

| Modul | Route | Tabel | Catatan |
|---|---|---|---|
| Logo Klien Global | `/admin/klien` | `client_logos` | JANGAN dicampur dengan `page_client_logos` |
| Portofolio Global | `/admin/portofolio` | `portfolio_items` | Dipakai Tentang Kami (grid+filter+pagination), field `category` untuk filter tab. BEDA dari `page_portfolio_items` |
| Testimoni | `/admin/testimoni` | `testimonials` | Field `page_context` (homepage/kontak/all/slug produk tertentu) |
| Artikel | `/admin/artikel` | `articles` + `article_categories` | Rich text editor **Tiptap**, slug auto-generate dari title (bisa diedit manual, harus unique), status draft/published |
| Leads | `/admin/leads` | `form_submissions` | Read-only + export CSV, update kolom `status` (new/contacted/closed) |
| Media Library | terintegrasi di form upload | `media_files` | Upload ke Supabase Storage, catat metadata |
| Kalkulator Config | — | — | **SKIP dulu**, eksplisit fase 2 |

## 9. Standar Kode

Sama dengan `03_CODING_STANDARD.md` web publik, tambahan khusus admin:
- TypeScript strict, hindari `any`
- Server Components default, `"use client"` hanya untuk form/interaktivitas admin (drag-reorder, upload progress, dsb)
- Query Supabase kompleks di `lib/queries/`, jangan inline di komponen
- Form admin pakai Zod, konsisten pola dengan `lib/validation.ts`
- `next/image` untuk semua gambar
- Setelah mutasi data → `revalidatePath()` untuk path publik terdampak

## 10. Urutan Pengerjaan

1. Auth + middleware + layout admin
2. Homepage module (paling sederhana, pola CRUD dicontoh modul lain)
3. Product Cards (entity mandiri, dibutuhkan sebelum Page Sections karena ada relasi placement)
4. Solusi & Page Sections (paling kompleks)
5. Artikel, Testimoni, Klien Global, Portofolio Global, Leads
6. Test end-to-end: isi data dari admin untuk minimal 1 halaman produk (mis. Stabilizer) dan 1 halaman industri (mis. Manufaktur Industri) — cek muncul benar di publik

## 11. Definition of Done

- Semua modul di §3 ada dan berfungsi
- Semua tabel CMS di `06_SUPABASE_SCHEMA.md` punya UI CRUD-nya (kecuali tabel auto/read-only seperti `solution_categories`/`solution_products`/`product_industry_pages` yang murni referensi)
- Login admin berfungsi, route `/admin/*` terproteksi
- Test end-to-end berhasil (lihat §10 poin 6)
- Tidak ada breaking change ke `src/app/(public)/*`
- Tidak ada modul "block builder" bebas — murni page-sections generik + halaman hardcode
