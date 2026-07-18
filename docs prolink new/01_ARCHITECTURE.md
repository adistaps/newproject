# ARCHITECTURE — Website Prolink Indonesia (Public Site)

## 1. Stack

- **Next.js 14+ (App Router)**
- **TypeScript** (strict mode)
- **Tailwind CSS**
- Font: **Aptos** (utama, heading & body utama), **Sofia Pro** (sekunder, dipakai di elemen tertentu sesuai desain — lihat `02_DESIGN_SYSTEM.md`)
- Animasi scroll: **Framer Motion** (`motion` + `whileInView`) — dipilih karena ringan untuk reveal animation dan native ke React/Next
- Data untuk fase ini: **mock/local data** (TypeScript objects/JSON), disusun agar gampang diganti ke Supabase nanti tanpa mengubah komponen (lihat §5)

## 2. Prinsip Struktur Folder (Keputusan Kunci)

**Masalah yang mau dihindari:** kalau semua section jadi 1 komponen shared super-generic dengan banyak props conditional, akan cepat jadi "spaghetti props" begitu ada 10 halaman produk yang mirip tapi tidak identik — ini salah satu penyebab web lama berantakan.

**Masalah kalau semua 100% duplikat tanpa reuse sama sekali:** button, card, form, navbar, footer, FAQ accordion akan copy-paste puluhan kali → 1 perubahan style kecil harus diedit di puluhan file.

**Solusi: Hybrid 2 lapis.**

### Lapis 1 — Primitives & Shared Layout (boleh reusable, karena ini genuinely identik di semua halaman)
Isinya elemen yang **secara desain memang selalu sama**, tidak akan pernah beda antar halaman produk:
- `Navbar`, `MegaMenuSolusi`, `Footer`, `WhatsAppFloatingButton`
- UI primitives: `Button`, `Badge`, `Input`, `Textarea`, `Accordion` (dipakai FAQ), `Tabs` (dipakai tab UPS Online & tab AVR Relay/Servo dsb), `Pagination`
- `ConsultationForm` (form "Mulai Konsultasi Sekarang" — layout & field-nya identik di semua halaman produk, hanya butuh prop judul/subjudul)
- `ScrollReveal` wrapper (pembungkus animasi scroll, dipakai di mana-mana)

### Lapis 2 — Section per Halaman (TIDAK reusable, sengaja dipisah per file/folder)
Setiap halaman solusi (produk & industri) punya section unik: Hero-nya beda gambar/copy/layout, jumlah kartu fitur beda, ada yang punya comparison table (Stabilizer, Data Center) ada yang tidak, dst. **Section-section ini ditulis sebagai komponen lokal di dalam folder halaman masing-masing**, bukan di `components/shared`.

Konsekuensi: kalau Putra mau ganti isi halaman Stabilizer, semua yang perlu diubah ada di **satu folder** `stabilizer/`. Tidak perlu takut mengubah komponen shared yang dipakai halaman lain. Ini juga yang membuat dokumentasi ke klien rapi — 1 folder = 1 halaman = 1 unit yang bisa dijelaskan berdiri sendiri.

## 3. Struktur Folder Lengkap

```
src/
├── app/
│   ├── (public)/
│   │   ├── layout.tsx                      # Navbar + Footer + WhatsApp button wrapper
│   │   ├── page.tsx                        # Beranda
│   │   ├── tentang-kami/
│   │   │   └── page.tsx
│   │   ├── artikel/
│   │   │   ├── page.tsx                    # list + filter tab + pagination
│   │   │   └── [slug]/
│   │   │       └── page.tsx                # detail artikel
│   │   ├── kontak/
│   │   │   └── page.tsx
│   │   ├── kalkulator-ups/
│   │   │   └── page.tsx
│   │   ├── menjadi-mitra/
│   │   │   └── page.tsx
│   │   └── solusi/
│   │       ├── power-solution/
│   │       │   ├── ups-line-interactive/
│   │       │   │   ├── page.tsx
│   │       │   │   └── _sections/
│   │       │   │       ├── Hero.tsx
│   │       │   │       ├── FaktorMasalah.tsx
│   │       │   │       ├── ProdukShowcase.tsx
│   │       │   │       ├── FiturIcon.tsx
│   │       │   │       ├── HomeOfficeHighlight.tsx
│   │       │   │       ├── BannerFiturUngu.tsx
│   │       │   │       ├── BmsCommunication.tsx
│   │       │   │       ├── ProdukGrid.tsx
│   │       │   │       ├── Testimoni.tsx
│   │       │   │       ├── BrandPartner.tsx
│   │       │   │       ├── Faq.tsx
│   │       │   │       └── Downloads.tsx
│   │       │   ├── ups-online/
│   │       │   │   ├── data-center/
│   │       │   │   │   ├── page.tsx
│   │       │   │   │   └── _sections/...
│   │       │   │   ├── medical/
│   │       │   │   │   ├── page.tsx
│   │       │   │   │   └── _sections/...
│   │       │   │   ├── manufaktur/
│   │       │   │   │   ├── page.tsx
│   │       │   │   │   └── _sections/...
│   │       │   │   ├── banking/
│   │       │   │   │   ├── page.tsx
│   │       │   │   │   └── _sections/...
│   │       │   │   └── _shared/
│   │       │   │       └── UpsOnlineTabs.tsx     # tab nav 5 item, dipakai ke-4 halaman di atas
│   │       │   ├── stabilizer/
│   │       │   │   ├── page.tsx
│   │       │   │   └── _sections/...
│   │       │   └── ev-charger/
│   │       │       ├── ac/
│   │       │       │   ├── page.tsx
│   │       │       │   └── _sections/...
│   │       │       ├── dc/
│   │       │       │   ├── page.tsx
│   │       │       │   └── _sections/...
│   │       │       └── _shared/
│   │       │           └── EvChargerTabs.tsx     # tab AC | DC, dipakai kedua halaman
│   │       ├── renewable-energy/
│   │       │   └── hybrid-inverter/
│   │       │       ├── page.tsx
│   │       │       └── _sections/...
│   │       └── water-desalination-solution/
│   │           └── nusa-tirta-water/
│   │               ├── page.tsx
│   │               └── _sections/...
│   └── globals.css
├── components/
│   ├── ui/                     # Lapis 1: Button, Badge, Input, Accordion, Tabs, Pagination, dll
│   ├── shared/                 # Lapis 1: Navbar, MegaMenuSolusi, Footer, WhatsAppFloatingButton,
│   │                           #          ConsultationForm, ScrollReveal, ProductCard, FaqAccordion
│   └── icons/
├── lib/
│   ├── data/                   # mock data per halaman (dipisah sama seperti section, per folder)
│   │   ├── homepage.ts
│   │   ├── tentang-kami.ts
│   │   ├── artikel.ts
│   │   └── solusi/
│   │       ├── ups-line-interactive.ts
│   │       ├── ups-online/
│   │       │   ├── data-center.ts
│   │       │   ├── medical.ts
│   │       │   ├── manufaktur.ts
│   │       │   └── banking.ts
│   │       ├── stabilizer.ts
│   │       ├── ev-charger/
│   │       │   ├── ac.ts
│   │       │   └── dc.ts
│   │       ├── hybrid-inverter.ts
│   │       └── nusa-tirta-water.ts
│   ├── types/
│   │   └── index.ts            # tipe TS untuk semua struktur data di atas
│   └── utils.ts
└── styles/
    └── fonts.ts                 # next/font config Aptos + Sofia Pro
```

### Aturan penamaan `_sections/`
- Prefix underscore (`_sections`) supaya Next.js **tidak** menganggapnya sebagai route segment.
- Nama file section = nama section dalam Bahasa Indonesia/Inggris yang deskriptif (bukan `Section1.tsx`, `Section2.tsx`) — supaya dokumentasi ke klien gampang: "Hero.tsx = bagian hero", dst.
- `page.tsx` di tiap halaman **hanya berisi komposisi** (import semua section, susun urutan) — tidak ada logic/JSX besar di `page.tsx` itu sendiri. Ini bikin `page.tsx` selalu pendek dan gampang dibaca sebagai "daftar isi" halaman.

### Kapan section boleh naik jadi shared?
Section dipindah ke `components/shared/` **hanya kalau** dipakai identik oleh ≥ 2 halaman TANPA variasi struktur (bukan cuma variasi teks/gambar). Contoh yang tetap lokal walau mirip: `ProdukGrid` di tiap halaman UPS Online — walau terlihat mirip, jumlah kartu & kolom kadang beda (3 vs 4), jadi tetap section lokal yang menerima data lokal, bukan dipaksa 1 komponen generik.

## 4. Routing Map (ringkas, detail lihat PRD §2)

Semua path solusi konsisten kebab-case, 1:1 dengan struktur folder di atas.

## 5. Data Layer — Supabase Sekalian dari Awal (dengan Fallback Mock)

**Keputusan:** Supabase **dikonek sekalian dari awal build web publik** (bukan ditunda ke fase admin panel), supaya begitu Putra menaruh environment variable Supabase, situs langsung membaca data real tanpa refactor apa pun. Selama env belum diisi, situs tetap berjalan normal memakai mock data (fallback), jadi development bisa jalan duluan tanpa menunggu Supabase project siap.

### 5.1 Struktur

```
src/
├── lib/
│   ├── supabase/
│   │   ├── client.ts           # Supabase client untuk Client Component ("use client")
│   │   ├── server.ts           # Supabase client untuk Server Component/Route Handler
│   │   └── config.ts           # isSupabaseConfigured() — cek env ada & valid
│   ├── queries/                # SATU-SATUNYA tempat pemanggilan Supabase, per domain data
│   │   ├── homepage.ts
│   │   ├── tentangKami.ts
│   │   ├── artikel.ts
│   │   ├── kontak.ts
│   │   └── solusi/
│   │       ├── upsLineInteractive.ts
│   │       ├── upsOnline.ts        # 1 file, fungsi menerima param sektor (data-center/medical/manufaktur/banking)
│   │       ├── stabilizer.ts
│   │       ├── evCharger.ts        # 1 file, fungsi menerima param tipe (ac/dc)
│   │       ├── hybridInverter.ts
│   │       └── nusaTirtaWater.ts
│   ├── mock/                    # data dummy, struktur & tipe SAMA PERSIS dengan return value lib/queries/**
│   │   ├── homepage.ts
│   │   ├── ... (mirror 1:1 terhadap lib/queries/**)
│   └── types/
│       └── index.ts             # tipe bersama, dipakai baik oleh queries maupun mock
```

### 5.2 Pola Wajib di Tiap File `lib/queries/*.ts`

```ts
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createServerClient } from "@/lib/supabase/server";
import { mockHomepageContent } from "@/lib/mock/homepage";
import type { HomepageContent } from "@/lib/types";

export async function getHomepageContent(): Promise<HomepageContent> {
  if (!isSupabaseConfigured()) {
    return mockHomepageContent; // fallback, situs tetap jalan tanpa env
  }

  const supabase = createServerClient();
  const { data, error } = await supabase
    .from("hero_slides")
    .select("*")
    .order("sort_order", { ascending: true });

  if (error || !data) {
    console.error("getHomepageContent error, fallback to mock:", error);
    return mockHomepageContent;
  }

  return mapHeroSlidesToHomepageContent(data /* , data lain yang di-join */);
}
```

Aturan:
- **`page.tsx` (Server Component) yang memanggil fungsi query**, bukan section. Section tetap dumb component menerima props — prinsip ini tidak berubah dari versi awal dokumen.
- Fallback ke mock **wajib ada di setiap fungsi query**, baik karena env belum diisi maupun karena terjadi error saat fetch (jangan biarkan halaman crash gara-gara Supabase down/misconfigured).
- Fungsi mapping dari bentuk tabel Supabase (snake_case, relational) ke bentuk `Content` yang dipakai komponen (camelCase, sudah digabung) ditulis di file query yang sama, bukan di komponen.
- Konsisten satu fungsi = satu halaman/domain, supaya gampang ditelusuri saat debugging data mana yang tampil di halaman mana.

### 5.3 Environment Variables

Disiapkan sejak awal di `.env.local.example` (commit ke repo, TANPA value asli) dan `.env.local` (isi asli, di-gitignore):

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=   # hanya dipakai server-side (admin panel nanti), JANGAN pernah expose ke client
```

`isSupabaseConfigured()` mengecek `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY` terisi dan bukan string placeholder kosong. Selama Putra belum menaruh value asli, semua fungsi query otomatis fallback ke mock — **tidak perlu flag manual apa pun untuk switch mode**, cukup isi `.env.local` lalu restart dev server.

### 5.4 Skema Database

Skema tabel lengkap (nama tabel, kolom, relasi, migration SQL) didefinisikan di dokumen terpisah `docs/06_SUPABASE_SCHEMA.md`, dipakai bersama oleh web publik (baca data) dan admin panel (tulis data) — satu sumber kebenaran skema untuk kedua sisi.

## 6. Komponen Shared yang Sudah Pasti Dibutuhkan (Lapis 1)

| Komponen | Dipakai di |
|---|---|
| `Navbar` + `MegaMenuSolusi` | semua halaman |
| `Footer` | semua halaman |
| `WhatsAppFloatingButton` | semua halaman |
| `ConsultationForm` | semua halaman produk/industri (Mulai Konsultasi Sekarang) |
| `ScrollReveal` | semua section, semua halaman |
| `ProductCard` + `ProductGridCarousel` (primitive kartu, bukan isi data) | semua halaman produk |
| `FaqAccordion` | semua halaman produk yang punya FAQ |
| `Tabs` (primitive generik) | dasar untuk `UpsOnlineTabs`, `EvChargerTabs`, tab AVR Relay/Servo, tab Matahari Terik/Terbenam/Malam di Hybrid Inverter |
| `Pagination` | Artikel list, Portofolio grid |
| `TestimonialCarousel` | Beranda, Kontak, halaman produk |
| `BrandLogoStrip` | Beranda + beberapa halaman solusi |

## 7. Responsive & Animasi (ringkas — detail di `02_DESIGN_SYSTEM.md`)

- Breakpoint Tailwind default dipakai apa adanya (`sm`, `md`, `lg`, `xl`), tidak custom kecuali ditemukan kebutuhan khusus saat implementasi.
- Semua section dibungkus `<ScrollReveal>` dengan varian animasi terbatas (fade-up, fade-in) — **konsisten**, tidak variatif berlebihan antar halaman supaya terasa satu kesatuan produk.
