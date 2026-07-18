import { Metadata } from 'next';
import { ApaItuAVR, GangguanListrik, PilihanStabilizer, Pertanyaan } from './_sections/index';
import { SolutionTemplate } from '@/components/shared/SolutionTemplate';
import { BrandLogoStrip } from '@/components/shared/BrandLogoStrip';
import { ConnectForm } from '@/components/shared/ConnectForm';

export const metadata: Metadata = {
  title: 'Stabilizer AVR | Prolink Indonesia',
  description: 'Solusi stabilizer AVR terpercaya untuk melindungi perangkat elektronik Anda',
};

export default function StabilizerPage() {
  const sections = (
    <>
      <ApaItuAVR />
      <GangguanListrik />
      <PilihanStabilizer />
      <Pertanyaan />
      <BrandLogoStrip />
      <ConnectForm />
    </>
  );

  return (
    <SolutionTemplate
      heroTitle="AVR Stabilizer Listrik untuk Perindungan Perangkat Elektronik"
      heroSubtitle="Teknologi AVR (Automatic Voltage Regulator) terdepan untuk menjaga kualitas listrik dan melindungi perangkat berharga Anda"
      heroImage="/images/stabilizer-hero.jpg"
      sections={sections}
    />
  );
}
