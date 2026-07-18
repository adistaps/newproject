import { Metadata } from 'next';
import { HeroKontak } from './_sections/HeroKontak';
import { Konsultasi } from './_sections/Konsultasi';
import { TestimonialKontak } from './_sections/TestimonialKontak';
import { KlienGallery } from './_sections/KlienGallery';
import { MapSection } from './_sections/MapSection';
import { BrandLogoStrip } from '@/components/shared/BrandLogoStrip';

export const metadata: Metadata = {
  title: 'Kontak | Prolink Indonesia',
  description: 'Hubungi Prolink Indonesia untuk konsultasi dan informasi produk energi terbaik',
};

export default function KontakPage() {
  return (
    <main>
      <HeroKontak />
      <Konsultasi />
      <MapSection />
      <TestimonialKontak />
      <KlienGallery />
      <BrandLogoStrip />
    </main>
  );
}
