import { Metadata } from 'next';
import { HeroTentangKami } from './_sections/HeroTentangKami';
import { ProfilInovasi } from './_sections/ProfilInovasi';
import { Milestone } from './_sections/Milestone';
import { KategoriProduk } from './_sections/KategoriProduk';
import { ProyekKaryawan } from './_sections/ProyekKaryawan';
import { TestimonialKontakUPS } from './_sections/TestimonialKontakUPS';
import { TechNotInnovation } from './_sections/TechNotInnovation';
import { BrandLogoStrip } from '@/components/shared/BrandLogoStrip';
import { ConnectForm } from '@/components/shared/ConnectForm';

export const metadata: Metadata = {
  title: 'Tentang Kami | Prolink Indonesia',
  description: 'Pelajari tentang perjalanan Prolink dalam menghadirkan inovasi energi dan solusi teknologi terdepan',
};

export default function TentangKamiPage() {
  return (
    <main>
      <HeroTentangKami />
      <ProfilInovasi />
      <Milestone />
      <KategoriProduk />
      <ProyekKaryawan />
      <TestimonialKontakUPS />
      <TechNotInnovation />
      <BrandLogoStrip />
      <ConnectForm />
    </main>
  );
}
