# README — Cara Pakai Dokumen Ini

Folder ini berisi **9 file**, dibaca berurutan sesuai angka di depan nama file. Tidak ada file yang duplikat/bersaing — tiap nomor punya fungsi berbeda.

## Daftar File & Fungsinya

| # | File | Fungsi |
|---|---|---|
| 00 | `00_PRD.md` | Scope produk: daftar semua halaman, path URL, status desain (ada/belum) |
| 01 | `01_ARCHITECTURE.md` | Stack teknis, struktur folder project, cara kerja data (Supabase + fallback mock) |
| 02 | `02_DESIGN_SYSTEM.md` | Font, warna, spacing, grid, aturan animasi scroll, aturan responsive |
| 03 | `03_CODING_STANDARD.md` | Aturan penulisan kode: penamaan file, pola komponen, larangan |
| 04 | `04_PAGE_INVENTORY.md` | **Paling detail** — daftar section per halaman, section mana yang perlu dibuat sebagai file apa |
| 05 | `05_BUILD_PROMPT.md` | **Prompt siap pakai** untuk AI coding assistant, membangun web publik |
| 06 | `06_SUPABASE_SCHEMA.md` | Skema database lengkap (semua tabel, relasi, storage bucket) |
| 07 | `07_ADMIN_CMS_SPEC.md` | Spesifikasi detail tiap modul admin panel |
| 08 | `08_BUILD_PROMPT_ADMIN.md` | **Prompt siap pakai** untuk AI coding assistant, membangun admin panel |

File `00`–`04` dan `06`–`07` adalah **dokumen referensi** (dibaca oleh AI sebagai konteks). File `05` dan `08` adalah **prompt yang benar-benar di-copy-paste** ke chat AI coding assistant untuk memulai pengerjaan.

## Cara Pakai — Tahap 1: Web Publik

1. Buat repo/project baru, taruh semua isi folder `docs/` ini di `docs/` root project.
2. Buat folder `design-reference/` di root project juga, isi dengan semua file screenshot desain yang sudah Putra punya (nama file sudah sesuai nama halaman — pastikan penamaan file gambar konsisten dengan istilah yang dipakai di `00_PRD.md` §2, mis. `ups-online-data-center.png`, `stabilizer.png`, `hybrid-inverter.png`, dst, supaya AI gampang mencocokkan).
3. Buka AI coding assistant (Claude Code/Cursor/dst) di root project tersebut.
4. **Copy seluruh isi `05_BUILD_PROMPT.md`**, paste sebagai pesan pertama ke AI.
5. AI akan otomatis diarahkan untuk membaca `docs/00` sampai `docs/06` terlebih dahulu sebelum mulai coding (instruksinya sudah ada di dalam prompt itu sendiri).
6. Ikuti progress AI per halaman (prompt sudah mengatur urutan pembangunan halaman dari yang paling sederhana ke kompleks — lihat `05_BUILD_PROMPT.md` §4).
7. Setelah tiap halaman selesai, cocokkan dengan screenshot asli di `design-reference/` — checklist ada di `02_DESIGN_SYSTEM.md` §7.

**Supabase di tahap ini:** kode sudah disiapkan untuk konek Supabase, tapi selama file `.env.local` belum diisi value asli, situs otomatis pakai data contoh (mock) supaya tetap bisa dijalankan/di-preview. Kalau project Supabase Putra sudah siap, boleh langsung diisi env-nya kapan saja (lihat §Tahap 2 poin 1) — situs akan otomatis membaca data asli begitu env terisi, tidak perlu minta AI mengubah kode apa pun.

## Cara Pakai — Tahap 2: Admin Panel (Setelah Web Publik Selesai)

1. Siapkan project Supabase (kalau belum), isi `.env.local` dengan 3 value dari `06_SUPABASE_SCHEMA.md` §9 (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`) — ambil dari dashboard Supabase project Putra (Settings → API).
2. Jalankan migration SQL dari `06_SUPABASE_SCHEMA.md` (bagian §3–§8) ke project Supabase — bisa lewat SQL Editor di dashboard Supabase, atau minta AI membuatkan file migration lalu dijalankan via Supabase CLI.
3. Buka AI coding assistant di project yang sama (lanjutan dari Tahap 1, bukan project baru).
4. **Copy seluruh isi `08_BUILD_PROMPT_ADMIN.md`**, paste sebagai pesan ke AI.
5. AI akan membaca `01_ARCHITECTURE.md` §5, `06_SUPABASE_SCHEMA.md`, dan `07_ADMIN_CMS_SPEC.md` sebelum mulai membangun admin panel.
6. Setelah selesai, test: buka `/admin/login`, buat 1 akun admin (via Supabase Auth dashboard atau signup form kalau disediakan), coba isi 1 halaman produk dari admin, cek muncul di web publik.

## Kalau Ada yang Mau Direvisi

Karena ini dokumen, bukan kode — kalau Putra mau ubah keputusan apa pun (misal ganti struktur folder, ganti nama field, tambah halaman baru), **edit dokumennya dulu** sebelum minta AI coding assistant mengerjakan ulang. Jangan langsung minta AI mengubah kode tanpa dokumen diupdate — supaya dokumentasi tetap jadi sumber kebenaran yang bisa diserahkan ke klien kapan saja, dan tetap sinkron dengan kode yang sebenarnya berjalan.

## Ringkasan Alur

```
docs/00–06  (baca dulu, konteks)
     │
     ▼
docs/05_BUILD_PROMPT.md ──► paste ke AI ──► Web Publik jadi (Supabase-ready, jalan dengan mock)
     │
     ▼
isi .env.local + jalankan migration 06_SUPABASE_SCHEMA.md
     │
     ▼
docs/08_BUILD_PROMPT_ADMIN.md ──► paste ke AI ──► Admin Panel jadi (nyambung ke data yang sama)
```
