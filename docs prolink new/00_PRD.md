# PRD — Website Prolink Indonesia (Public Site)

> Dokumen ini adalah sumber kebenaran #1 untuk scope produk. Jika ada konflik dengan dokumen lain, PRD ini yang menang.

## 1. Latar Belakang

Website lama sempat dibangun ulang manual selama 4 hari dan hasilnya tidak konsisten dengan desain asli. Proyek ini **dimulai dari nol** dengan prinsip:

- Tampilan publik harus **100% sama persis** dengan desain yang sudah dibuat (tidak ada toleransi perbedaan UI/UX).
- Font utama **Aptos**, font sekunder **Sofia Pro**.
- Website **wajib responsive** (mobile, tablet, desktop) dengan grid & layout rapi di semua breakpoint.
- Ada **scroll animation** (reveal-on-scroll) di seluruh halaman, konsisten gaya animasinya.
- Struktur folder per halaman harus **rapi dan mudah didokumentasikan** ke klien — terutama halaman-halaman di bawah menu Solusi.

## 2. Sitemap Lengkap

### 2.1 Halaman Utama
| Halaman | Path | Status Desain |
|---|---|---|
| Beranda | `/` | ✅ Ada |
| Tentang Kami | `/tentang-kami` | ✅ Ada |
| Artikel (list) | `/artikel` | ✅ Ada |
| Artikel (detail) | `/artikel/[slug]` | ⚠️ Belum ada desain — ikut pola artikel list + konten umum |
| Kontak | `/kontak` | ✅ Ada |
| Kalkulator UPS | `/kalkulator-ups` | ❌ Belum ada desain — perlu dibuat baru |
| Menjadi Mitra | `/menjadi-mitra` | ❌ Belum ada desain — perlu dibuat baru |

### 2.2 Halaman Solusi (mega menu dropdown, 3 kategori tanpa page sendiri)

**Kategori: Power Solution** (`/solusi/power-solution` — TIDAK punya page, hanya label kategori di navbar)
| Halaman | Path | Status Desain |
|---|---|---|
| UPS Line Interactive | `/solusi/power-solution/ups-line-interactive` | ✅ Ada |
| UPS Online — Data Center | `/solusi/power-solution/ups-online/data-center` | ✅ Ada |
| UPS Online — Peralatan Medis | `/solusi/power-solution/ups-online/medical` | ✅ Ada |
| UPS Online — Manufaktur Industri | `/solusi/power-solution/ups-online/manufaktur` | ✅ Ada |
| UPS Online — Perbankan & Keuangan | `/solusi/power-solution/ups-online/banking` | ✅ Ada |
| Stabilizer (AVR) | `/solusi/power-solution/stabilizer` | ✅ Ada |
| EV Charger — AC | `/solusi/power-solution/ev-charger/ac` | ✅ Ada |
| EV Charger — DC | `/solusi/power-solution/ev-charger/dc` | ❌ Belum ada — dibuat mengikuti pola AC, konten disesuaikan tema DC charging |

**Kategori: Renewable Energy** (tidak punya page)
| Halaman | Path | Status Desain |
|---|---|---|
| Hybrid Inverter | `/solusi/renewable-energy/hybrid-inverter` | ✅ Ada (catatan: 3 tab kategori navigasi atas **dihapus**, jadi single page tanpa tab) |

**Kategori: Water Desalination Solutions** (tidak punya page)
| Halaman | Path | Status Desain |
|---|---|---|
| Nusa Tirta Water | `/solusi/water-desalination-solution/nusa-tirta-water` | ❌ Belum ada — dibuat baru mengikuti pola halaman produk lain |

## 3. Aturan Navigasi Solusi

- Dropdown "SOLUSI" di navbar adalah **mega menu** 3 kolom (sesuai kategori di atas), muncul saat hover/tap.
- Judul kategori (Power Solution / Renewable Energy / Water Desalination Solutions) **tidak clickable ke page**, murni label pengelompokan.
- Sub-item UPS Online (Data Center/Peralatan Medis/Manufaktur/Perbankan) punya **tab navigasi horizontal** yang konsisten tampil di keempat halaman tersebut (`UPS Online | Data Center | Peralatan Medis | Manufaktur Industri | Perbankan & Keuangan`). Klik salah satu tab pindah halaman, tab yang aktif di-highlight solid.
- EV Charger AC/DC punya **tab AC Charger | DC Charger** di halaman yang sama secara visual, tapi diimplementasikan sebagai **2 route terpisah** (`/ev-charger/ac` dan `/ev-charger/dc`) — bukan client-side tab switch — sesuai keputusan Putra soal file terpisah per halaman.
- Hybrid Inverter: tab navigasi kategori (UPS/Renewable/EV) di bagian atas **dihapus total** dari desain asli.

## 4. Non-Goals (Fase Ini)

- Admin panel/CMS — di luar scope sesi ini, dikerjakan terpisah setelah publik selesai (lihat dokumen admin panel terpisah).
- Kalkulator UPS — hanya UI/struktur halaman, logika kalkulasi bisnis menyusul.
- Integrasi pembayaran/e-commerce — tidak ada di scope Prolink (situs company profile + solusi, bukan toko).

## 5. Definition of Done — Web Publik

- Semua path di §2 punya halaman yang render tanpa error.
- Setiap halaman visual **cocok 1:1** dengan desain referensi (spacing, warna, tipografi, urutan section).
- Responsive di 3 breakpoint minimum: mobile (< 640px), tablet (640–1024px), desktop (> 1024px).
- Scroll animation konsisten diterapkan di semua section berbasis pola yang didefinisikan di `02_DESIGN_SYSTEM.md`.
- Struktur folder mengikuti `01_ARCHITECTURE.md` — setiap halaman solusi punya folder & file section sendiri, tidak saling mencampur.
