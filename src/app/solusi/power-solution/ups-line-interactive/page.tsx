import { Metadata } from 'next';
import { PemanfaatanLineListing, ProductComparison, PerformaKonsistensi } from './_sections/index';
import { SolutionTemplate } from '@/components/shared/SolutionTemplate';
import { BrandLogoStrip } from '@/components/shared/BrandLogoStrip';
import { ConnectForm } from '@/components/shared/ConnectForm';

export const metadata: Metadata = {
  title: 'UPS Line Interactive | Prolink Indonesia',
  description: 'Solusi UPS Line Interactive untuk perlindungan perangkat elektronik terbaik',
};

export default function UpsLineInteractivePage() {
  const sections = (
    <>
      <PemanfaatanLineListing />
      <ProductComparison />
      <PerformaKonsistensi />
      <BrandLogoStrip />
      <ConnectForm />
    </>
  );

  return (
    <SolutionTemplate
      heroTitle="Perlindungan Maksimal Saat Listrik Tidak Stabil"
      heroSubtitle="UPS Line Interactive memberikan solusi terpadu untuk menjaga kualitas listrik dan melindungi perangkat Anda"
      heroImage="/images/ups-line-hero.jpg"
      sections={sections}
    />
  );
}
