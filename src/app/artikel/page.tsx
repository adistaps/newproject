import { Metadata } from 'next';
import { HeroArtikel } from './_sections/HeroArtikel';
import { ArtikelGrid } from './_sections/ArtikelGrid';
import { BrandLogoStrip } from '@/components/shared/BrandLogoStrip';
import { ConnectForm } from '@/components/shared/ConnectForm';

export const metadata: Metadata = {
  title: 'Artikel | Prolink Indonesia',
  description: 'Baca artikel dan berita terbaru tentang solusi energi dan teknologi dari Prolink',
};

export default function ArtikelPage() {
  return (
    <main>
      <HeroArtikel />
      <ArtikelGrid />
      <BrandLogoStrip />
      <ConnectForm />
    </main>
  );
}
