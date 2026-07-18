# PAGE INVENTORY — Detail Section per Halaman

> Acuan presisi supaya tiap halaman dibangun 100% sesuai desain. Setiap baris = 1 section = 1 file di `_sections/`.

Legenda status: ✅ Ada desain acuan | ❌ Perlu dibuat baru (ikuti pola halaman sejenis)

---

## A. Halaman Utama

### Beranda (`/`) ✅
1. `HeroSlider.tsx` — slider dengan CTA "Lihat Selengkapnya"
2. `WhyChooseUs.tsx` — 3 kartu (Konsultasi, Layanan & Dukungan, Projek Kami)
3. `ProfilPerusahaan.tsx` — teks + gambar gedung
4. `Sertifikasi.tsx` — badge sertifikat + link
5. `VisiMisiStat.tsx` — visi/misi + 3 statistik lingkaran (46 negara, 98 SKU, 500+ proyek)
6. `SolusiKebutuhan.tsx` — 3 kartu besar (Renewable/Power/Water)
7. `ArtikelTerbaru.tsx` — 3 kartu artikel
8. `TestimonialCarousel.tsx` (shared)
9. `BrandLogoStrip.tsx` (shared) — "Dipercaya 1000+ Perusahaan"
10. `ConnectForm.tsx` — form connect with us

### Tentang Kami (`/tentang-kami`) ✅
1. `Hero.tsx` — "Menghadirkan Inovasi untuk Kehidupan yang Lebih Baik" + video bg
2. `SekilasPerusahaan.tsx` — teks sejak 1991 + gambar gedung + bullet list
3. `StatGlobal.tsx` — 3 statistik (19 negara, 46 channel, 30+ tahun) + gambar kapal kontainer
4. `KategoriProduk.tsx` — 4 kategori (Gadget, Data Comm, Smart Home, Power Backup)
5. `PortofolioFilterGrid.tsx` — tab filter (All/Data Center/Renewable Energy/EV Charger) + grid + pagination
6. `VideoProfilBanner.tsx` — banner besar dengan tombol play
7. `ConnectForm.tsx` (shared, sama seperti Beranda)

### Artikel (`/artikel`) ✅
1. `Hero.tsx` — "Mari Terhubung dengan Kami"
2. `FilterTab.tsx` — All / Tips & Saran / Berita / Kolaborasi & Kemitraan / Pameran
3. `ArtikelGrid.tsx` — grid 2 kolom, kartu (gambar, penulis, tanggal, judul, excerpt, tombol Lihat Detail)
4. `Pagination.tsx` (shared)

### Artikel Detail (`/artikel/[slug]`) ❌
Belum ada desain acuan — dibuat mengikuti pola umum halaman artikel: Hero singkat (judul + meta penulis/tanggal), konten rich text, gambar cover, section "Artikel Terkait" mengambil pola kartu yang sama dengan `ArtikelGrid.tsx`.

### Kontak (`/kontak`) ✅
1. `Hero.tsx` — "Mari Terhubung dengan Kami" (versi foto customer service)
2. `KonsultasiForm.tsx` — form + info kontak (alamat, WA, email, jam operasional)
3. `TestimonialCarousel.tsx` (shared) — versi dengan foto besar & kutipan panjang
4. `GaleriKegiatan.tsx` — grid 8 foto kegiatan
5. `BrandLogoStrip.tsx` (shared) — logo partner/institusi
6. `MapEmbed.tsx` — Google Maps

### Kalkulator UPS (`/kalkulator-ups`) ❌
Belum ada desain. Struktur yang diusulkan (dikonfirmasi ke Putra sebelum build):
1. `Hero.tsx` — judul singkat "Kalkulator Kebutuhan UPS"
2. `KalkulatorForm.tsx` — input daya perangkat (watt), jumlah perangkat, lama backup diinginkan → output rekomendasi kapasitas VA/kVA (logika kalkulasi = fase 2, UI dulu)
3. `HasilRekomendasi.tsx` — tampilkan hasil + rekomendasi produk terkait (pakai `ProductCard` shared)
4. `ConsultationForm.tsx` (shared)

### Menjadi Mitra (`/menjadi-mitra`) ❌
Belum ada desain. Struktur yang diusulkan:
1. `Hero.tsx` — "Menjadi Mitra Prolink"
2. `KeuntunganMitra.tsx` — 3–4 kartu benefit jadi mitra
3. `SyaratMitra.tsx` — list syarat/ketentuan
4. `PendaftaranForm.tsx` — form pendaftaran mitra (field berbeda dari consultation form: Nama Perusahaan, Jenis Usaha, Kota, No. Telp, Alasan)
5. `MitraExisting.tsx` — logo mitra yang sudah bergabung (reuse `BrandLogoStrip`)

---

## B. Halaman Solusi

### UPS Line Interactive (`/solusi/power-solution/ups-line-interactive`) ✅
1. `Hero.tsx`
2. `TabKategoriAtas.tsx` (shared component `Tabs`, isi: UPS Line Interactive/UPS Online sebagai link antar produk sejenis — **cek ulang saat implementasi apakah tab ini dipertahankan**, karena mirip pola yang dihapus di Hybrid Inverter)
3. `FaktorMasalah.tsx` — Faktor Teknis/Alam/Beban Berlebih
4. `ProdukShowcase.tsx` — diagram produk + label bagian
5. `FiturIconGrid.tsx` — Super Fast Charging, True AVR, Wide Input Voltage, dst
6. `HighlightAplikasi.tsx` — Home Appliances / Small Office Equipment
7. `BannerFiturUngu.tsx` — "Fitur Andal yang Bikin Kamu Tenang di Rumah & Kantor"
8. `PengisianCepat.tsx` — 2 lingkaran stat (2/4 jam, 8/more jam)
9. `BmsCommunication.tsx` — foto + ViewPower monitoring
10. `ProdukGrid.tsx` — 3 varian kapasitas
11. `TestimonialCarousel.tsx` (shared)
12. `BrandPartner.tsx` (shared)
13. `ConsultationForm.tsx` (shared)
14. `FaqAccordion.tsx` (shared)
15. `Downloads.tsx`

### UPS Online — 4 sub-halaman (Data Center / Medical / Manufaktur / Banking) ✅
Pola section identik di keempatnya (isi konten beda):
1. `Hero.tsx`
2. `UpsOnlineTabs.tsx` (di `_shared/`, dipakai ke-4 halaman) — 5 tab
3. `GangguanMasalah.tsx` — 3–4 kartu risiko spesifik sektor
4. `MengapaProlink.tsx` — icon list + gambar
5. `Sertifikasi.tsx`
6. `SectionKhususSektor.tsx` — **beda tiap halaman**, lihat detail di bawah
7. `ProdukGrid.tsx` — 4 varian PRO-series + download datasheet
8. `VideoBanner.tsx`
9. `PortofolioGrid.tsx`
10. `ConsultationForm.tsx` (shared)
11. `Downloads.tsx`
12. `CrossLinkSektor.tsx` — 4 kartu link ke sub-halaman lain

Detail `SectionKhususSektor` per halaman:
- **Data Center**: `ComparisonTable.tsx` (UPS Konvensional vs UPS Prolink) + `MonitoringRealtime.tsx` (99%/24-7/Global Support)
- **Medical**: `NumberedFeatureList.tsx` (5 fitur: Zero Transfer Time, dst) + `AplikasiMedisIconGrid.tsx`
- **Manufaktur**: `KeunggulanGrid.tsx` (6 kartu: Avoid Production Downtime, dst) + `KapasitasBesar.tsx`
- **Banking**: `RisikoStatCard.tsx` (Zero Transfer Time/Proteksi Data) + `ChartStabilitasTegangan.tsx`

### Stabilizer / AVR (`/solusi/power-solution/stabilizer`) ✅
1. `Hero.tsx` (layout kiri-teks kanan-gambar, beda dari hero lain)
2. `ApaItuAvr.tsx` — 4 kartu (Stabilitas Tegangan, Kinerja Andal, dst)
3. `GangguanRisiko.tsx` — 3 kartu
4. `AvrComparisonCard.tsx` — AVR Relay vs AVR Servo (2 kartu besar)
5. `ProsesFlowDiagram.tsx` — Input→AVR→Output→Perlindungan
6. `ProdukGrid.tsx` — 3 varian kapasitas
7. `TestimonialCarousel.tsx` (shared)
8. `BrandPartner.tsx` (shared)
9. `ConsultationForm.tsx` (shared)
10. `Downloads.tsx`
11. `FaqAccordion.tsx` (shared)

### EV Charger — AC (`/solusi/power-solution/ev-charger/ac`) ✅
1. `Hero.tsx`
2. `EvChargerTabs.tsx` (di `_shared/`) — tab AC Charger | DC Charger
3. `FiturCerdas.tsx` — 3 kartu
4. `KompatibilitasBrand.tsx` — progress bar brand kompatibel
5. `BannerProdukFisik.tsx` — background hijau tua + 3 stat (5+ tahun, 20+ instalasi, 99%)
6. `MengapaPilih.tsx` — 4 icon benefit
7. `MobileAppShowcase.tsx` — mockup HP + fitur app
8. `HighlightWallMounting.tsx` — spec produk wall-mounting
9. `TipeKonektorBadge.tsx`
10. `VideoTestimoni.tsx`
11. `PortofolioGrid.tsx`
12. `ConsultationForm.tsx` (shared)
13. `TeknologiAcDc.tsx` — 2 kartu perbandingan AC vs DC
14. `FaqAccordion.tsx` (shared)
15. `Downloads.tsx`

### EV Charger — DC (`/solusi/power-solution/ev-charger/dc`) ❌
Belum ada desain. **Struktur mengikuti 1:1 pola AC di atas**, dengan penyesuaian konten:
- Hero: tema DC fast-charging (kecepatan tinggi, untuk publik/komersial — bukan rumah)
- `FiturCerdas.tsx`: fokus ke kecepatan charging tinggi, kompatibilitas kendaraan komersial/publik
- `HighlightWallMounting.tsx` → diganti `HighlightDcFastCharger.tsx`: spec charger DC (kW lebih tinggi, konektor CCS2/CHAdeMO umum dipakai DC)
- `MobileAppShowcase.tsx`: tetap dipakai (app monitoring sama), sesuaikan copy
- `TeknologiAcDc.tsx`: section ini **tetap identik** dengan versi AC (perbandingan AC vs DC, section ini logically sama di kedua halaman — pertimbangkan jadikan komponen shared di `_shared/TeknologiAcDc.tsx` karena isinya literally sama, bukan section yang beda per halaman)
- Sisanya (FiturCerdas, Banner, MengapaPilih, Portofolio, Form, FAQ, Downloads) ikut pola AC dengan konten disesuaikan tema DC

### Hybrid Inverter (`/solusi/renewable-energy/hybrid-inverter`) ✅
**Catatan penting: tab kategori navigasi atas (UPS/Renewable/EV) DIHAPUS** dari implementasi, meski ada di screenshot referensi.
1. `Hero.tsx` — "Energi Cerdas Untuk Masa Depan"
2. ~~`TabKategoriAtas.tsx`~~ — **DIHAPUS, jangan diimplementasikan**
3. `SolusiEnergiBersih.tsx` — 4 icon benefit (Cost Savings, Energy Storage, dst)
4. `SolusiRumahBisnis.tsx` — showcase produk HAUS MPPT III + "Optimal di Iklim Indonesia"
5. `StabilitasDaya.tsx` — video instalasi + quote
6. `SorotanProduk.tsx` — spec fitur (Dual Output, High PV Power Input, dst) + Download Brochure
7. `SistemOperasiSolar.tsx` — tab interaktif Matahari Terik/Terbenam/Malam Hari + diagram
8. `KeunggulanBanner.tsx` — banner hijau tua, 4 kartu keunggulan
9. `TestimonialCarousel.tsx` (shared)
10. `BrandPartner.tsx` (shared)
11. `ConsultationForm.tsx` (shared)
12. `Downloads.tsx`

### Nusa Tirta Water (`/solusi/water-desalination-solution/nusa-tirta-water`) ❌
Belum ada desain. **Struktur diusulkan mengikuti pola halaman produk lain** (kombinasi pola Hybrid Inverter + UPS Online, karena sama-sama kategori "solution" berbasis instalasi teknis/lingkungan):
1. `Hero.tsx` — tema air bersih/desalinasi, tagline seputar solusi air untuk daerah krisis air bersih
2. `MasalahAirBersih.tsx` — 3 kartu masalah (krisis air bersih, kualitas air buruk, biaya distribusi tinggi) — pola sama seperti `GangguanMasalah` di UPS Online
3. `MengapaNusaTirta.tsx` — icon list + gambar, pola sama seperti `MengapaProlink`
4. `Sertifikasi.tsx` (shared pattern)
5. `TeknologiDesalinasi.tsx` — section khusus: cara kerja sistem desalinasi/filtrasi (diagram alur air, mirip pola `SistemOperasiSolar` di Hybrid Inverter tapi konten air)
6. `KeunggulanGrid.tsx` — 4 kartu keunggulan (pola sama seperti Manufaktur/Keunggulan Banner)
7. `ProdukGrid.tsx` — varian kapasitas unit desalinasi (jika ada data produk dari Putra; kalau belum ada, kartu placeholder dengan struktur sama seperti `ProdukGrid` halaman lain)
8. `VideoBanner.tsx`
9. `PortofolioGrid.tsx` — instalasi yang sudah berjalan
10. `ConsultationForm.tsx` (shared)
11. `Downloads.tsx`
12. `FaqAccordion.tsx` (shared)

> ⚠️ Section 5 dan 7 di atas butuh konfirmasi konten teknis dari Putra/klien (Nusa Tirta) sebelum copy final ditulis — struktur/layout sudah bisa dibangun duluan dengan placeholder.

---

## C. Ringkasan Halaman yang Butuh Keputusan Tambahan dari Putra

| Halaman | Yang Perlu Dikonfirmasi |
|---|---|
| Artikel Detail | Perlu 1 contoh screenshot referensi jika ada, atau lanjut dengan struktur umum di atas |
| Kalkulator UPS | Konfirmasi field input & logika kalkulasi (fase 2), UI struktur di atas untuk sementara |
| Menjadi Mitra | Konfirmasi field form pendaftaran mitra yang sesuai kebutuhan bisnis Prolink |
| EV Charger DC | Konfirmasi apakah `TeknologiAcDc` dijadikan shared component (disarankan: ya) |
| Nusa Tirta Water | Konfirmasi konten teknis desalinasi (kapasitas produk, cara kerja) untuk section 5 & 7 |
| UPS Line Interactive | Konfirmasi apakah tab kategori atas (poin 2) dipertahankan atau dihapus seperti Hybrid Inverter |
