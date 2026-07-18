# PROMPT: Build Admin Panel/CMS — Prolink Indonesia

> Copy-paste seluruh isi file ini sebagai prompt ke AI coding assistant. Jalankan **setelah web publik selesai dibangun**, di repo yang sama.

---

## 0. Konteks Wajib Dibaca Dulu

1. `docs/01_ARCHITECTURE.md` §5 — pola data layer web publik (`lib/queries`, `lib/supabase`, fallback mock) — admin panel HARUS pakai koneksi Supabase yang sama, jangan buat pola baru
2. `docs/06_SUPABASE_SCHEMA.md` — skema database lengkap, semua tabel dan aturan polymorphic relation
3. `docs/07_ADMIN_CMS_SPEC.md` — spesifikasi detail tiap modul admin (**acuan utama**)
4. `docs/03_CODING_STANDARD.md` — konvensi kode yang berlaku juga untuk admin panel

Lalu pelajari kode web publik yang sudah ada:
- `src/lib/supabase/*.ts` — pola koneksi Supabase yang sudah dipakai publik, gunakan ulang persis
- `src/lib/queries/*.ts` — pola query + fallback mock, ikuti pola sama untuk query admin (tambah fungsi write di file yang sama sesuai domainnya, jangan file baru terpisah kecuali domainnya memang beda)
- `src/lib/types/index.ts` — tipe TypeScript sudah ada sesuai skema, pakai ulang, jangan duplikat
- `src/app/(public)/*` — **jangan diubah**, admin panel murni tambahan baru di `src/app/(admin)/*`

---

## 1. Tujuan

Bangun route group `(admin)` sesuai `07_ADMIN_CMS_SPEC.md`, sehingga semua konten yang saat ini di-mock/dibaca dari Supabase read-only bisa dikelola non-developer lewat panel admin, dan perubahannya langsung berdampak ke halaman publik (via `revalidatePath()`).

Sebelum mulai coding, jalankan migration SQL dari `06_SUPABASE_SCHEMA.md` ke project Supabase Putra (buat file migration di `supabase/migrations/001_init.sql` berisi seluruh `create table` di dokumen tersebut, plus RLS policy dasar sesuai §10 dokumen itu).

---

## 2. Auth & Middleware (kerjakan pertama)

- Supabase Auth email/password
- `src/middleware.ts` — proteksi semua route `/admin/*` kecuali `/admin/login`
- Role check via `admin_profiles.role`, extensible untuk role lain nanti meski fase ini cuma 1 role
- `src/app/(admin)/admin/login/page.tsx`

---

## 3. Layout & Navigasi

- `src/app/(admin)/layout.tsx` — sidebar ke semua modul (lihat `07_ADMIN_CMS_SPEC.md` §3), cek session di sini juga (defense in depth)
- `src/app/(admin)/admin/dashboard/page.tsx` — ringkasan sederhana (count leads baru, artikel published, dst)

---

## 4. Bangun Modul Sesuai Urutan di `07_ADMIN_CMS_SPEC.md` §10

1. Auth + middleware + layout
2. Homepage (`/admin/homepage`)
3. Product Cards (`/admin/produk-cards`)
4. Solusi & Page Sections (`/admin/solusi`, `/admin/solusi/[slug]/sections`) — paling kompleks, baca §6 di spec dengan teliti soal polymorphic `page_type`/`page_id` dan validasi server-side wajib
5. Artikel (`/admin/artikel`, Tiptap editor)
6. Testimoni (`/admin/testimoni`)
7. Logo Klien Global (`/admin/klien`)
8. Portofolio Global (`/admin/portofolio`)
9. Leads (`/admin/leads`, read-only + export CSV)

Untuk tiap modul, ikuti detail field & tabel persis seperti tertulis di `07_ADMIN_CMS_SPEC.md` — jangan menambah/mengurangi field tanpa alasan jelas.

---

## 5. Standar Kode Wajib

- TypeScript strict, tidak ada `any`
- Server Components default, `"use client"` hanya untuk form/drag-reorder/upload
- Query Supabase kompleks di `lib/queries/`, tidak inline di komponen
- Zod untuk validasi semua form admin
- `next/image` untuk semua gambar
- Setelah create/update/delete → panggil `revalidatePath()` untuk path publik terdampak (mis. edit hero slide → revalidate `/`; edit page section produk → revalidate path publik produk/industri terkait, bangun path dari slug sesuai `00_PRD.md` §2)
- Admin panel tetap render (meski kosong/disabled) kalau `isSupabaseConfigured()` false — pakai pola fallback sama seperti publik, jangan sampai admin panel crash di environment tanpa Supabase

---

## 6. Definition of Done

- Semua route di `07_ADMIN_CMS_SPEC.md` §3 ada dan berfungsi
- Semua tabel CMS di `06_SUPABASE_SCHEMA.md` (bukan tabel referensi read-only) punya UI CRUD
- Login admin berfungsi, `/admin/*` terproteksi
- Test end-to-end: isi data lewat admin untuk minimal 1 halaman produk (mis. Stabilizer) dan 1 halaman industri (mis. Manufaktur Industri) — logo klien, portofolio, downloads, product card placement — lalu cek muncul benar di halaman publik masing-masing setelah revalidate
- Tidak ada modul "block builder" bebas
- Tidak ada breaking change ke `src/app/(public)/*`
