# DESIGN SYSTEM — Website Prolink Indonesia

> Tujuan dokumen ini: memastikan hasil implementasi **100% sama persis** dengan desain referensi. Tidak ada toleransi improvisasi visual tanpa persetujuan Putra.

## 1. Tipografi

- **Font utama: Aptos** — dipakai untuk hampir seluruh teks: heading, body, navigasi, tombol.
- **Font sekunder: Sofia Pro** — dipakai di elemen aksen tertentu sesuai desain asli (mis. logo "prolink" di navbar, tagline besar tertentu di hero). **Saat implementasi per halaman, developer harus cek screenshot asli untuk menentukan elemen mana yang pakai Sofia Pro** — default-nya Aptos, Sofia Pro adalah pengecualian, bukan sebaliknya.
- Setup via `next/font/local` di `src/styles/fonts.ts`, expose sebagai CSS variable (`--font-aptos`, `--font-sofia-pro`) lalu dipakai di `tailwind.config.ts` (`fontFamily.sans` = Aptos, `fontFamily.accent` = Sofia Pro).
- Skala heading (acuan awal, disesuaikan saat implementasi per halaman berdasar screenshot):
  - H1 Hero: `text-4xl md:text-5xl lg:text-6xl font-bold`
  - H2 Section: `text-2xl md:text-3xl lg:text-4xl font-bold`
  - H3 Card/Sub: `text-lg md:text-xl font-semibold`
  - Body: `text-sm md:text-base`
  - Caption/label kecil (mis. "SEKILAS PERUSAHAAN", "PORTOFOLIO"): `text-xs md:text-sm font-semibold tracking-wide uppercase`

## 2. Warna

Warna diambil langsung dari referensi desain (bukan warna generik Tailwind default), didefinisikan sebagai token di `tailwind.config.ts`:

| Token | Kegunaan | Contoh di Desain |
|---|---|---|
| `prolink-navy` (dark navy, mis. `#1A2138`) | Navbar background, footer background, hero overlay gelap | Navbar semua halaman, Footer |
| `prolink-blue` (biru korporat, mis. `#1E3A8A`–`#1E40AF` range) | CTA button, stat card background, tab aktif | Banner "Investasi Cerdas" (Banking), Stat card Beranda |
| `prolink-green` (hijau, mis. `#22C55E`/`#16A34A`) | CTA button hero (mis. tombol hijau di beberapa hero), aksen Renewable Energy | Hero Hybrid Inverter, tombol "Lihat Selengkapnya" Beranda |
| `prolink-purple` (ungu, dipakai spesifik) | Banner "Fitur Andal yang Bikin Kamu Tenang" — UPS Line Interactive | UPS Line Interactive |
| Neutral grays | Background section abu-abu muda (`bg-gray-50`/`bg-gray-100`), teks body (`text-gray-600`/`700`) | dipakai luas di semua halaman |
| White | Card background, section terang | dipakai luas |

**Catatan implementasi:** ambil kode HEX presisi dari file desain asli (Figma/screenshot) saat mengerjakan tiap halaman — tabel di atas adalah panduan kategori warna, bukan nilai HEX final yang mengikat.

## 3. Spacing & Layout Grid

- Container utama: `max-w-7xl mx-auto px-4 md:px-8 lg:px-12` (sesuaikan per section jika desain menunjukkan container lebih sempit, mis. form konsultasi).
- Section vertical spacing: `py-12 md:py-16 lg:py-24` sebagai default antar section besar.
- Grid kartu:
  - 3 kolom (fitur/masalah): `grid grid-cols-1 md:grid-cols-3 gap-6`
  - 4 kolom (kartu sektor UPS Online, produk grid): `grid grid-cols-2 md:grid-cols-4 gap-6`
  - 2 kolom (comparison AVR Relay/Servo, teknologi AC/DC EV Charger): `grid grid-cols-1 md:grid-cols-2 gap-8`
- Hero: full-width dengan gambar background/overlay, konten teks dibatasi container, tinggi disesuaikan per halaman dari referensi (umumnya `min-h-[400px] md:min-h-[500px]`).

## 4. Komponen Visual Berulang (dari observasi seluruh desain)

- **Tab navigasi horizontal** (UPS Online 5-tab, EV Charger AC/DC, AVR Relay/Servo, Matahari Terik/Terbenam/Malam): pill/underline style, item aktif diberi background solid warna brand + teks putih, item non-aktif teks abu-abu dengan separator `|`.
- **Kartu masalah/fitur dengan foto**: gambar di atas, label singkat overlay/di bawah gambar, biasanya 3–4 kartu sejajar.
- **Numbered feature list** (mis. "1. Zero Transfer Time" di Medical, "1–4" di AVR): angka bulat kecil + judul + deskripsi singkat, disusun 2 kolom di desktop.
- **Icon list kiri + gambar kanan** ("Mengapa Prolink untuk [Sektor]"): pola konsisten di semua sub-halaman UPS Online.
- **Comparison table** (UPS Konvensional vs UPS Prolink; AVR Relay vs Servo): baris fitur dengan icon centang hijau/silang merah.
- **Chart perbandingan** (stabilitas tegangan Data Center & Banking): line chart sederhana, dibangun pakai library chart ringan (`recharts`) saat implementasi, styling menyesuaikan warna brand.
- **FAQ Accordion**: chevron di kanan, expand/collapse, biasanya di section terakhir sebelum footer.
- **Form konsultasi**: 4 input (Nama, Email, Perusahaan, Telephone) + 1 textarea (Komentar), tombol submit rounded, konsisten field & layout di semua halaman produk & Kontak.
- **Portofolio grid + pagination**: grid foto 3 kolom + kontrol "Prev / 1 2 3 4 5 / Next".
- **Downloads list**: baris teks link dengan separator `|`, kadang dikelompokkan per kategori dokumen (Datasheet, Brochure, User Guide).
- **Footer 4-kolom cross-link** (khusus 4 sub-halaman UPS Online): kartu kecil Data Center/Peralatan Medis/Manufaktur/Perbankan sebagai internal link, muncul sebelum footer utama.

## 5. Scroll Animation

- Library: **Framer Motion**.
- Pola standar via komponen shared `<ScrollReveal>`:
  ```tsx
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.5, ease: "easeOut" }}
  >
    {children}
  </motion.div>
  ```
- **Konsisten di seluruh situs** — hanya 1–2 varian animasi (fade-up untuk section/card, fade-in sederhana untuk gambar besar/hero). Tidak dianjurkan menambah variasi animasi baru per halaman tanpa alasan kuat, supaya terasa sebagai satu produk yang koheren.
- Stagger untuk grid kartu (3–4 kartu sejajar): delay antar-card `0.1s` increment, memakai `staggerChildren` di parent `motion` container.
- Hormati preferensi aksesibilitas: hormati `prefers-reduced-motion` (Framer Motion otomatis mengurangi animasi jika `useReducedMotion()` dicek dan diterapkan di `ScrollReveal`).

## 6. Responsive Rules

- Mobile-first: semua class Tailwind ditulis dari mobile ke atas (`text-2xl md:text-3xl lg:text-4xl`, bukan sebaliknya).
- Navbar: hamburger menu di mobile (< `lg`), mega menu dropdown Solusi di mobile berubah jadi accordion expand (bukan hover, karena tidak ada hover di touch device).
- Tab navigasi horizontal (UPS Online, EV Charger, dll): di mobile jadi horizontal scroll (`overflow-x-auto`) agar tidak wrap berantakan.
- Grid kartu 3–4 kolom → 2 kolom di tablet → 1 kolom di mobile, kecuali dinyatakan lain oleh desain spesifik halaman.
- Gambar besar hero: gunakan `next/image` dengan `fill` + `object-cover`, crop area disesuaikan per breakpoint kalau referensi menunjukkan komposisi beda signifikan di mobile vs desktop.

## 7. Checklist "Sama Persis" per Halaman

Sebelum halaman dianggap selesai, cocokkan terhadap screenshot asli untuk:
- [ ] Urutan section identik
- [ ] Jumlah kolom grid tiap section identik di desktop
- [ ] Warna dominan tiap section identik
- [ ] Copy/teks placeholder minimal representatif (final copy menyusul dari Putra/klien)
- [ ] Spacing antar section terasa proporsional dengan referensi (tidak harus px-perfect, tapi rasio harus mendekati)
- [ ] Elemen interaktif (tab, accordion, carousel) berfungsi sesuai perilaku di desain
