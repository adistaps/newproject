# CODING STANDARD — Website Prolink Indonesia

## 1. Penamaan

- Komponen React: **PascalCase** (`Hero.tsx`, `ProdukGrid.tsx`, `UpsOnlineTabs.tsx`)
- Folder: **kebab-case** (`ups-online`, `ev-charger`, `nusa-tirta-water`)
- Folder khusus non-route: prefix underscore (`_sections`, `_shared`) supaya tidak dianggap route segment oleh Next.js App Router
- Util/helper function: **camelCase** (`formatCurrency`, `getUpsOnlineTabs`)
- Tipe/interface TypeScript: **PascalCase** dengan suffix deskriptif (`UpsOnlinePageContent`, `ProductCard`, `FaqItem`)
- Data file: nama sama dengan halamannya (`data-center.ts` untuk halaman `data-center/page.tsx`)

## 2. Struktur `page.tsx`

`page.tsx` di tiap route **hanya berisi komposisi**, contoh pola wajib:

```tsx
import Hero from "./_sections/Hero";
import FaktorMasalah from "./_sections/FaktorMasalah";
import ProdukGrid from "./_sections/ProdukGrid";
// ...import lain

import { getUpsOnlineContent } from "@/lib/queries/solusi/upsOnline";

export default async function DataCenterPage() {
  const content = await getUpsOnlineContent("data-center");

  return (
    <>
      <Hero data={content.hero} />
      <FaktorMasalah data={content.masalah} />
      <ProdukGrid data={content.produk} />
      {/* ... */}
    </>
  );
}
```

Tidak boleh ada JSX section besar langsung di `page.tsx` — semua harus jadi komponen di `_sections/`.

## 3. Komponen Section (Lapis 2 — lokal per halaman)

- Terima data via props bertipe eksplisit (tidak `any`), bentuk tipe didefinisikan di `lib/types/index.ts`.
- Tidak melakukan fetch data sendiri — murni presentational ("dumb component").
- Dibungkus `<ScrollReveal>` dari `components/shared` untuk animasi scroll (lihat `02_DESIGN_SYSTEM.md`).
- Boleh punya sedikit local state (`useState`) untuk interaktivitas murni UI (tab aktif, accordion expand) — bukan untuk data fetching.

## 4. Komponen Shared (Lapis 1)

- Ditulis generik dengan props jelas, dihindari branching kompleks berdasarkan nama halaman (`if (page === "data-center")` **dilarang** — kalau butuh logic beda per halaman, berarti komponen itu seharusnya jadi section lokal, bukan shared).
- Setiap komponen shared didokumentasikan singkat via JSDoc comment di atas fungsi (props apa saja, contoh pemakaian).

## 5. TypeScript

- `strict: true` di `tsconfig.json`.
- Hindari `any` — kalau data belum pasti bentuknya saat draft awal, pakai `unknown` + narrowing, bukan `any`.
- Semua props komponen didefinisikan via `interface XxxProps` di atas komponen, bukan inline type kompleks.

## 6. Styling

- Tailwind CSS utility-first, hindari custom CSS file kecuali untuk hal yang tidak bisa di-Tailwind-kan (mis. font-face declaration).
- Warna, breakpoint kustom didefinisikan di `tailwind.config.ts` sebagai token (lihat `02_DESIGN_SYSTEM.md`), bukan hex/px hardcoded berulang di banyak file.
- Class Tailwind ditulis mobile-first berurutan (`base → sm → md → lg → xl`).

## 7. Gambar

- Selalu `next/image`, tidak pernah `<img>` mentah, agar optimasi otomatis (penting karena catatan lama: performa mobile portofolio jadi masalah karena gambar tidak dioptimasi).
- Gambar statis disimpan di `public/images/[nama-halaman]/...` mengikuti struktur folder halaman, supaya gambar per halaman juga rapi & mudah diserahkan ke klien.

## 8. Animasi

- Hanya lewat komponen shared `<ScrollReveal>` (dan variannya bila perlu, mis. `<ScrollRevealStagger>` untuk grid kartu) — tidak menulis `motion.div` custom berulang-ulang tersebar di section, supaya animasi tetap konsisten satu sumber kontrol.

## 9. Commit & Dokumentasi per Folder (untuk kebutuhan serah-terima ke klien)

- Setiap folder halaman solusi (`_sections/`) idealnya disertai `README.md` singkat berisi: daftar section & fungsinya, sumber data (fungsi `lib/queries/...` yang dipanggil, plus mock fallback di `lib/mock/...`), dan catatan khusus (mis. "section FAQ pakai komponen shared FaqAccordion"). Ini opsional tapi sangat dianjurkan Putra untuk kerapian dokumentasi ke klien — bisa digenerate belakangan setelah halaman stabil.

## 10. Larangan

- Tidak ada "block builder" generik untuk konten solusi (keputusan sudah final, lihat `01_ARCHITECTURE.md`).
- Tidak mengubah komponen shared demi menyesuaikan 1 halaman tertentu — kalau butuh beda, buat section lokal baru.
- Tidak hardcode teks Bahasa Indonesia campur Inggris tidak konsisten dalam 1 komponen yang sama (ikuti bahasa yang dipakai di desain aslinya per halaman).
