# PROMPT: Build Website Publik — Prolink Indonesia

> Copy-paste seluruh isi file ini sebagai prompt ke AI coding assistant (Claude Code, Cursor, dsb). Jalankan di root repo baru (project dimulai dari nol, bukan lanjutan repo lama).

---

## 0. Konteks Wajib Dibaca Dulu (urutan baca ini juga urutan prioritas jika ada konflik)

1. `docs/00_PRD.md` — scope produk, sitemap lengkap, status desain tiap halaman
2. `docs/01_ARCHITECTURE.md` — stack, prinsip struktur folder (BACA BAIK-BAIK bagian §2 soal hybrid shared vs lokal, ini keputusan arsitektur inti), struktur folder lengkap, dan §5 soal data layer Supabase+fallback mock
3. `docs/02_DESIGN_SYSTEM.md` — font (Aptos utama, Sofia Pro sekunder), warna, spacing, grid, scroll animation, responsive rules
4. `docs/03_CODING_STANDARD.md` — konvensi penamaan, pola `page.tsx`, aturan komponen shared vs lokal
5. `docs/04_PAGE_INVENTORY.md` — **acuan paling detail**, daftar section per halaman dengan nama file yang harus dibuat
6. `docs/06_SUPABASE_SCHEMA.md` — skema database lengkap, dipakai sebagai acuan bentuk tipe data & mapping di `lib/queries/**`

Semua file desain referensi (screenshot) ada di folder `design-reference/`, **nama file sama persis dengan nama halamannya** (contoh: `design-reference/ups-online-data-center.png`, `design-reference/hybrid-inverter.png`, `design-reference/stabilizer.png`, dst). Sebelum membangun satu halaman, **selalu buka dan amati file desain yang bersangkutan terlebih dahulu** — jangan menebak layout dari deskripsi teks saja, gambar adalah sumber kebenaran visual utama.

---

## 1. Tujuan

Bangun **seluruh halaman publik** Prolink Indonesia dari nol dengan Next.js App Router + TypeScript + Tailwind CSS, sesuai struktur folder di `01_ARCHITECTURE.md` dan sitemap di `00_PRD.md`, dengan tampilan **100% sesuai desain referensi** (bukan interpretasi bebas) — ini adalah requirement non-negotiable dari pemilik produk.

Untuk 4 halaman yang belum punya desain referensi (Nusa Tirta Water, EV Charger DC, Kalkulator UPS, Menjadi Mitra), bangun mengikuti struktur yang sudah diusulkan di `04_PAGE_INVENTORY.md` §C, dengan gaya visual konsisten mengikuti `02_DESIGN_SYSTEM.md` dan pola halaman sejenis yang sudah ada desainnya.

Backend: **Supabase dikonek sekalian dari awal** (lihat `01_ARCHITECTURE.md` §5 & `docs/06_SUPABASE_SCHEMA.md`), dengan pola fallback ke mock data selama environment variable belum diisi. Jadi development bisa langsung jalan tanpa menunggu Supabase project Putra siap, dan begitu env ditaruh, situs otomatis membaca data real tanpa refactor apa pun.

---

## 2. Setup Awal

1. Inisialisasi project: `create-next-app` dengan TypeScript, Tailwind CSS, App Router, ESLint.
2. Install dependency tambahan: `framer-motion` (scroll animation), `recharts` (chart perbandingan tegangan di Data Center & Banking), `lucide-react` (icon set — pakai ini kecuali ada icon custom di desain yang tidak tersedia, baru buat SVG custom).
3. Setup `next/font/local` untuk Aptos & Sofia Pro sesuai `02_DESIGN_SYSTEM.md` §1 (Putra akan menyediakan file font-nya di `public/fonts/` atau folder terpisah — kalau file font belum ada saat build, pakai font fallback sistem sementara dan beri komentar `// TODO: ganti ke Aptos/Sofia Pro asli` di `styles/fonts.ts`).
4. Definisikan token warna, breakpoint di `tailwind.config.ts` sesuai `02_DESIGN_SYSTEM.md` §2–3, ambil kode HEX presisi dari desain referensi (screenshot), bukan tebakan.

---

## 3. Bangun Komponen Shared Dulu (Lapis 1)

Sebelum masuk ke halaman satu-satu, bangun dulu semua komponen di `components/ui/` dan `components/shared/` sesuai daftar di `01_ARCHITECTURE.md` §6:

- `Navbar` + `MegaMenuSolusi` (mega menu 3 kolom kategori, dropdown saat hover desktop / accordion saat mobile) — **acuan visual navbar+dropdown ada di `design-reference/navbar-dropdown-solusi.png`**
- `Footer` (termasuk versi footer utama yang konsisten di semua halaman)
- `WhatsAppFloatingButton`
- `ConsultationForm` (form "Mulai Konsultasi Sekarang", 4 input + textarea, reusable di semua halaman produk)
- `ScrollReveal` (wrapper animasi scroll sesuai `02_DESIGN_SYSTEM.md` §5, hormati `prefers-reduced-motion`)
- `Tabs` (primitive generik, dipakai turunan: `UpsOnlineTabs`, `EvChargerTabs`, tab AVR Relay/Servo, tab Matahari Terik/Terbenam/Malam)
- `ProductCard` + `ProductGridCarousel`
- `FaqAccordion`
- `Pagination`
- `TestimonialCarousel`
- `BrandLogoStrip`

Setiap komponen shared: props jelas (tidak ada `any`), JSDoc comment singkat di atas fungsi, dan **hindari branching berdasarkan nama halaman** (lihat larangan di `03_CODING_STANDARD.md` §10).

---

## 4. Urutan Membangun Halaman

Bangun berurutan sesuai prioritas berikut (mengikuti kompleksitas menaik, supaya pola makin matang di halaman berikutnya):

1. **Beranda** (`/`) — paling banyak dipakai sebagai referensi pola section umum
2. **Tentang Kami** (`/tentang-kami`)
3. **Kontak** (`/kontak`)
4. **Artikel** (`/artikel` + `/artikel/[slug]`)
5. **UPS Line Interactive** (`/solusi/power-solution/ups-line-interactive`) — cek dulu apakah tab kategori atas dipertahankan (lihat catatan di `04_PAGE_INVENTORY.md` bagian akhir), kalau belum ada keputusan dari Putra, **bangun tanpa tab tersebut dulu** (default: dihapus, konsisten dengan Hybrid Inverter) dan tandai dengan komentar `// TODO: konfirmasi ke Putra soal tab kategori atas`
6. **Stabilizer** (`/solusi/power-solution/stabilizer`)
7. **UPS Online — 4 sub-halaman** (`data-center`, `medical`, `manufaktur`, `banking`) — bangun `UpsOnlineTabs.tsx` di `_shared/` dulu sebelum keempat halaman, karena dipakai bersama
8. **EV Charger AC** (`/solusi/power-solution/ev-charger/ac`)
9. **EV Charger DC** (`/solusi/power-solution/ev-charger/dc`) — belum ada desain, ikuti instruksi §6 di bawah. Bangun `EvChargerTabs.tsx` di `_shared/` bersamaan dengan AC.
10. **Hybrid Inverter** (`/solusi/renewable-energy/hybrid-inverter`) — **WAJIB tanpa tab kategori atas**, ini sudah final diputuskan Putra, jangan diimplementasikan meski ada di screenshot referensi
11. **Nusa Tirta Water** (`/solusi/water-desalination-solution/nusa-tirta-water`) — belum ada desain, ikuti instruksi §6
12. **Kalkulator UPS** (`/kalkulator-ups`) — belum ada desain, ikuti instruksi §6
13. **Menjadi Mitra** (`/menjadi-mitra`) — belum ada desain, ikuti instruksi §6

Untuk tiap halaman: buka file desain di `design-reference/` yang sesuai → identifikasi semua section sesuai `04_PAGE_INVENTORY.md` → buat tipe di `lib/types`, mock data di `lib/mock/...`, dan fungsi query (dengan fallback mock) di `lib/queries/...` → buat tiap komponen section di `_sections/` → susun `page.tsx` (async Server Component) memanggil fungsi query lalu komposisi section murni.

---

## 5. Kontrak Data — Supabase Sekalian dengan Fallback Mock

- Install `@supabase/supabase-js` (dan `@supabase/ssr` untuk pola server/client component) sejak awal.
- Setup `src/lib/supabase/client.ts`, `src/lib/supabase/server.ts`, `src/lib/supabase/config.ts` (`isSupabaseConfigured()`) sesuai `01_ARCHITECTURE.md` §5.1–5.3.
- Buat `.env.local.example` (commit, kosong) dengan 3 variable: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`.
- Jalankan migration SQL dari `docs/06_SUPABASE_SCHEMA.md` §3–8 (bisa disiapkan sebagai file `supabase/migrations/001_init.sql`, meski belum tentu langsung dieksekusi ke project Supabase asli di fase ini — tergantung apakah Putra sudah siapkan project Supabase).
- Semua fungsi di `lib/queries/**` mengikuti pola wajib di `01_ARCHITECTURE.md` §5.2: cek `isSupabaseConfigured()` → kalau false, return dari `lib/mock/**`; kalau true, query Supabase dengan fallback ke mock juga jika terjadi error.
- Data mock di `lib/mock/**` **strukturnya harus identik** dengan hasil mapping dari Supabase (bentuk `Content` di `lib/types/index.ts`), supaya section tidak peduli data berasal dari mock atau Supabase.
- `page.tsx` memanggil fungsi dari `lib/queries/**` (bukan langsung import dari `lib/mock/**`), supaya jalur data selalu lewat satu pintu yang sudah punya fallback logic.

---

## 6. Instruksi Khusus untuk 4 Halaman Tanpa Desain

Ikuti struktur yang sudah diusulkan di `04_PAGE_INVENTORY.md` §C dan bagian per-halaman terkait. Prinsip umum:

- Gaya visual (warna, tipografi, spacing, card style, animasi) **harus konsisten** dengan halaman lain yang sudah ada desainnya — jangan berimprovisasi gaya baru.
- **Nusa Tirta Water**: pola visual mendekati Hybrid Inverter (tema alam/lingkungan, warna hijau/biru muda) dikombinasi struktur UPS Online (kartu masalah, mengapa pilih kami, sertifikasi). Section teknis (cara kerja desalinasi, spec produk) pakai placeholder konten yang masuk akal, beri komentar `// TODO: konten teknis final dari klien Nusa Tirta`.
- **EV Charger DC**: duplikasi struktur EV Charger AC section demi section (lihat mapping detail di `04_PAGE_INVENTORY.md`), ganti konten ke tema DC fast-charging. Section `TeknologiAcDc` **jadikan komponen shared** di `_shared/TeknologiAcDc.tsx` (dipakai kedua halaman AC & DC) karena isinya identik terlepas halaman mana yang dibuka.
- **Kalkulator UPS**: bangun UI-nya saja (form input, area hasil rekomendasi), logika kalkulasi watt→VA taruh sebagai fungsi util `lib/utils/upsCalculator.ts` dengan implementasi dasar/sederhana dulu (bisa direvisi Putra nanti), beri komentar `// TODO: validasi logika kalkulasi dengan tim teknis Prolink`.
- **Menjadi Mitra**: bangun dengan field form sesuai usulan (`Nama Perusahaan, Jenis Usaha, Kota, No. Telp, Alasan`), beri komentar `// TODO: konfirmasi field final form pendaftaran mitra ke Putra`.

Setelah keempat halaman ini dibangun, **jangan finalisasikan copywriting/konten** sebagai kebenaran mutlak — tandai jelas bagian yang masih placeholder dengan komentar `// TODO` supaya gampang di-review Putra.

---

## 7. Standar Kode Wajib

Ikuti seluruh isi `docs/03_CODING_STANDARD.md`, terutama:
- `page.tsx` hanya komposisi, tidak ada JSX besar di dalamnya
- Section lokal di `_sections/` tidak fetch data sendiri (dumb component, terima props)
- Tidak ada `any`, TypeScript strict
- `next/image` untuk semua gambar, disimpan di `public/images/[nama-halaman]/...`
- Animasi scroll hanya lewat `<ScrollReveal>` shared, tidak menulis `motion.div` custom tersebar
- Komponen shared tidak boleh punya branching berdasarkan nama halaman

---

## 8. Checklist Sebelum Halaman Dianggap Selesai

Untuk setiap halaman, jalankan checklist di `docs/02_DESIGN_SYSTEM.md` §7 ("Sama Persis"):
- Urutan section identik dengan desain referensi
- Jumlah kolom grid desktop identik
- Warna dominan identik
- Responsive rapi di mobile/tablet/desktop (breakpoint sesuai `02_DESIGN_SYSTEM.md` §6)
- Scroll animation berjalan konsisten
- Interaksi (tab/accordion/carousel) berfungsi sesuai perilaku di desain

---

## 9. Definition of Done — Keseluruhan Project

- Semua path di `00_PRD.md` §2 (14 halaman total: 7 halaman utama + 10 halaman solusi, dikurangi kategori yang tanpa page) render tanpa error, sesuai sitemap.
- Semua komponen shared di §3 dibangun dan dipakai konsisten, tidak ada duplikasi logic Navbar/Footer/Form di file berbeda.
- Struktur folder 1:1 dengan `01_ARCHITECTURE.md` §3 — setiap halaman solusi punya `_sections/` sendiri, `_shared/` hanya untuk `UpsOnlineTabs` dan `EvChargerTabs` (dan `TeknologiAcDc` sesuai §6 di atas).
- Tidak ada halaman yang mengimpor section dari folder halaman lain (pelanggaran prinsip lokal per halaman) kecuali via komponen yang sudah dinaikkan ke `_shared/` atau `components/shared/`.
- Tidak ada koneksi Supabase di fase ini — murni mock data.
- Font Aptos/Sofia Pro terpasang (atau placeholder + TODO jika file font belum tersedia saat build).
