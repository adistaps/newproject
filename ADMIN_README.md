# Prolink Admin Panel

## Overview

Admin CMS panel untuk mengelola konten website Prolink Indonesia. Panel admin memungkinkan tim untuk:
- Mengelola konten homepage (hero slider, stat counters, certifications, site content)
- Membuat dan mengelola artikel blog dengan rich text editor
- Mengelola testimonial pelanggan
- Mengelola logo klien global dan portofolio global
- Mengelola reusable product cards
- Mengelola konten per-halaman produk (logo klien, portofolio, downloads, product cards)
- Track form submissions dan leads

## Architecture

### Tech Stack
- Next.js 16 App Router (Route Group `(admin)`)
- TypeScript strict mode
- Supabase (Auth + Database)
- Tailwind CSS

### Database Schema
Semua skema database sudah di-setup di `/supabase/migrations/001_init.sql`:
- Hero slides, stat counters, certifications, site content (global)
- Articles, article categories
- Testimonials, client logos, portfolio items (global)
- Solution structure (categories, products, industry pages)
- Product cards dan placements
- Form submissions (leads)
- Admin profiles dan media files

### Folder Structure
```
src/app/(admin)/
  ├── admin/
  │   ├── login/page.tsx             # Login page
  │   ├── dashboard/page.tsx         # Dashboard
  │   ├── homepage/                  # Homepage content
  │   ├── produk-cards/              # Product cards CRUD
  │   ├── artikel/                   # Articles management
  │   ├── testimoni/                 # Testimonials
  │   ├── klien/                     # Client logos global
  │   ├── portofolio/                # Portfolio global
  │   ├── leads/                     # Form submissions
  │   └── solusi/                    # Solutions & page sections
  ├── _components/
  │   ├── AdminSidebar.tsx           # Sidebar navigation
  │   ├── AdminLayoutWrapper.tsx     # Layout wrapper
  │   ├── FormInput.tsx              # Form input component
  │   └── ...other admin components
  └── layout.tsx                     # Admin layout

lib/queries/
  ├── adminHomepage.ts               # Homepage CRUD operations
  ├── adminProductCards.ts           # Product cards operations
  └── adminSolusi.ts                 # Solutions & page sections operations

middleware.ts                        # Auth & route protection
```

## Getting Started

### 1. Setup Supabase Database

Run the migration SQL:
```sql
-- From /supabase/migrations/001_init.sql
-- Run all CREATE TABLE statements in your Supabase project
```

### 2. Environment Variables

Add to `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 3. Create Admin Account

In Supabase:
1. Go to Authentication > Users
2. Create a new user with email/password
3. In the `admin_profiles` table, insert a record with that user's ID and role='admin'

### 4. Access Admin Panel

Navigate to `http://localhost:3000/admin/login` and login with the account created above.

## Features by Module

### 1. Dashboard (`/admin/dashboard`)
- Overview: jumlah new leads, total leads, published articles, product cards
- Quick stats display
- Navigation to all modules

### 2. Homepage (`/admin/homepage`)
Tab-based interface for:
- **Hero Slider**: CRUD hero slides dengan image upload, CTA link, drag-reorder
- **Stat Counters**: Manage "500+ Proyek", "30+ Tahun", etc.
- **Certifications**: Upload certification logos dengan link
- **Site Content**: Edit visi, misi, profil perusahaan (key-value pairs)

### 3. Product Cards (`/admin/produk-cards`)
- CRUD interface untuk reusable product specification cards
- Fields: name, series name, form factor (dropdown), capacity range, capacity VA, image, datasheet
- Search & filter
- View where each card is used

### 4. Solutions & Page Sections (`/admin/solusi`)
- List semua solution categories & products
- Per-product: manage 4 types of sections:
  - **Logo Klien**: Upload logos yang muncul di halaman produk
  - **Portofolio**: Upload gambar proyek/instalasi
  - **Downloads**: Upload PDF (datasheet, user guide, etc.)
  - **Product Cards**: Select & reorder product cards untuk halaman ini
- Support untuk sub-halaman industri (UPS Online memiliki 4 industri page)

### 5. Artikel (`/admin/artikel`)
- Create, edit, delete articles
- Rich text editor (Tiptap) untuk content
- Auto-generate slug dari title (bisa diedit manual)
- Category assignment
- Draft/Published status
- Cover image upload

### 6. Testimoni (`/admin/testimoni`)
- Add customer testimonials dengan photo
- Assign ke halaman spesifik atau "all pages"
- Drag-reorder untuk sort

### 7. Logo Klien Global (`/admin/klien`)
- Upload client logos untuk strip "Dipercaya 1000+ Perusahaan" di homepage
- Separate dari `page_client_logos` (per-halaman)

### 8. Portofolio Global (`/admin/portofolio`)
- Manage portfolio items untuk halaman Tentang Kami
- Category filter support
- Separate dari `page_portfolio_items` (per-halaman)

### 9. Leads (`/admin/leads`)
- Read-only list of form submissions
- Filter by status (new, contacted, closed)
- Update status via admin
- Export to CSV

## API Routes & Server Actions

### Authentication Flow
1. Login di `/admin/login` with email/password
2. Middleware (`src/middleware.ts`) proteksi semua `/admin/*` routes
3. Role check via `admin_profiles.role` di server

### Data Updates & Revalidation
Setiap create/update/delete operation:
1. Query dengan Supabase
2. Call `revalidatePath()` untuk path publik terdampak
3. Return updated data ke client

Contoh:
```typescript
export async function updateHeroSlide(id: string, payload) {
  const supabase = await getSupabaseClient();
  const { data, error } = await supabase
    .from('hero_slides')
    .update(payload)
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  revalidatePath('/');  // Revalidate homepage
  return data;
}
```

## Coding Standards

- TypeScript strict mode, no `any`
- Server Components by default
- `"use client"` only for forms, drag-reorder, uploads
- Zod validation for all forms
- `next/image` for all images
- Query functions di `lib/queries/admin*.ts`, organized by domain
- Reusable UI components di `(admin)/_components/`

## Fallback Mode

Kalau Supabase belum dikonfigurasi (`isSupabaseConfigured()` returns false):
- Admin panel tetap accessible
- Form fields readonly/disabled
- Empty state dengan instruksi setup
- Tidak crash, tetapi tidak functional

## Testing Checklist

Sebelum deploy:

1. ✅ Login berfungsi, route `/admin/*` terproteksi
2. ✅ Homepage module: create/update/delete hero, stat counters, certs
3. ✅ Product Cards: CRUD cards, search/filter
4. ✅ Artikel: Create article dengan rich text, publish/draft
5. ✅ Solusi: Edit product sections untuk minimal 1 product + 1 industry page
6. ✅ Leads: View submissions, update status, export CSV
7. ✅ Changes di admin langsung terlihat di halaman publik (revalidation)

## Future Enhancements

- [ ] Media library modal untuk image/file picker di semua forms
- [ ] Bulk upload untuk product cards
- [ ] Email notifications untuk new leads
- [ ] Role-based access control (RBAC) untuk team admin berbeda
- [ ] Audit log untuk track semua changes
- [ ] Preview mode untuk draft content
- [ ] SEO editor untuk articles
- [ ] Analytics dashboard
- [ ] Two-factor authentication
