import { Metadata } from 'next';
import Link from 'next/link';
import { ProblemaUps, KarakteristikUps, IndustriGambar, DesainUps } from './_sections/UpsOnlineShared';
import { SolutionTemplate } from '@/components/shared/SolutionTemplate';
import { BrandLogoStrip } from '@/components/shared/BrandLogoStrip';
import { ConnectForm } from '@/components/shared/ConnectForm';
import { ChevronRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'UPS Online | Prolink Indonesia',
  description: 'Solusi UPS Online profesional untuk data center, banking, hospital, dan manufacturing',
};

export default function UpsOnlinePage() {
  const sections = (
    <>
      <ProblemaUps />
      <KarakteristikUps />
      <IndustriGambar />

      {/* Industry Sub-pages CTA */}
      <section className="py-16 md:py-24 px-4 bg-gray-50 max-w-7xl mx-auto w-full">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Solusi untuk Industri Spesifik
          </h2>
          <p className="text-gray-700">Pilih industri Anda untuk melihat solusi UPS yang disesuaikan</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {[
            {
              title: 'Data Center',
              desc: 'Perlindungan 99.99% uptime untuk infrastruktur data center',
              href: '/solusi/power-solution/ups-online/data-center',
              icon: '🖥️'
            },
            {
              title: 'Banking',
              desc: 'Solusi UPS dengan compliance ketat untuk sistem banking',
              href: '/solusi/power-solution/ups-online/banking',
              icon: '🏦'
            },
            {
              title: 'Medical/Hospital',
              desc: 'Sistem backup power kritis untuk fasilitas kesehatan',
              href: '/solusi/power-solution/ups-online/medical',
              icon: '🏥'
            },
            {
              title: 'Manufacturing',
              desc: 'Proteksi lini produksi dari gangguan listrik',
              href: '/solusi/power-solution/ups-online/manufaktur',
              icon: '⚙️'
            },
          ].map((industry, idx) => (
            <Link key={idx} href={industry.href}>
              <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-all hover:-translate-y-2 cursor-pointer group">
                <div className="text-5xl mb-4">{industry.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-prolink-blue transition-colors">
                  {industry.title}
                </h3>
                <p className="text-gray-700 mb-4">{industry.desc}</p>
                <div className="flex items-center gap-2 text-prolink-blue font-semibold">
                  Pelajari lebih lanjut
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <DesainUps />
      <BrandLogoStrip />
      <ConnectForm />
    </>
  );

  return (
    <SolutionTemplate
      heroTitle="Proteksi Daya Andal untuk Operasional Tanpa Henti"
      heroSubtitle="Sistem UPS Online Prolink menghadirkan teknologi dual-conversion terdepan untuk uptime maksimal"
      heroImage="/images/ups-online-hero.jpg"
      sections={sections}
    />
  );
}
