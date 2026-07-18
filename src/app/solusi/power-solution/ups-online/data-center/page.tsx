import { Metadata } from 'next';
import Image from 'next/image';
import { ScrollReveal } from '@/components/shared/ScrollReveal';
import { SolutionTemplate } from '@/components/shared/SolutionTemplate';
import { BrandLogoStrip } from '@/components/shared/BrandLogoStrip';
import { ConnectForm } from '@/components/shared/ConnectForm';
import { Check } from 'lucide-react';

export const metadata: Metadata = {
  title: 'UPS Online Data Center | Prolink Indonesia',
  description: 'Solusi UPS profesional untuk data center dengan uptime 99.99%',
};

function DataCenterSections() {
  return (
    <>
      <section className="py-16 md:py-24 px-4 max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Mengapa UPS Penting untuk Data Center?
            </h2>
            <p className="text-gray-700 max-w-2xl mx-auto">
              Data center membutuhkan uptime 99.99% untuk menjaga layanan tetap berjalan tanpa henti
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <ScrollReveal>
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Tantangan Data Center
                </h3>
                <ul className="space-y-3">
                  {['Uptime yang sangat tinggi diperlukan', 'Beban listrik fluktuatif', 'Cooling requirements kritis', 'Redundancy adalah keharusan'].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-gray-700">
                      <Check className="w-6 h-6 text-prolink-green flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="relative h-96 w-full">
              <Image
                src="/images/datacenter-overview.jpg"
                alt="Data Center"
                fill
                className="object-cover rounded-lg shadow-lg"
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Solusi Prolink untuk Data Center
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Modular Design',
                desc: 'Sistem UPS modular yang dapat diskalakan sesuai kebutuhan'
              },
              {
                title: 'Hot Standby',
                desc: 'Unit backup otomatis tanpa downtime switching'
              },
              {
                title: 'Monitoring 24/7',
                desc: 'Dashboard real-time dan alert system terintegrasi'
              },
              {
                title: 'High Efficiency',
                desc: 'Efisiensi hingga 98% mengurangi beban cooling'
              },
              {
                title: 'Extended Runtime',
                desc: 'Baterai extended untuk runtime optimal'
              },
              {
                title: 'Remote Management',
                desc: 'Kontrol dan monitoring dari jarak jauh'
              },
            ].map((feature, idx) => (
              <ScrollReveal key={idx} delay={idx * 0.1}>
                <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow border-l-4 border-prolink-blue">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-700 text-sm">
                    {feature.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="bg-prolink-blue text-white rounded-lg p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Siap untuk Solusi UPS Data Center?
            </h2>
            <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
              Hubungi tim expert Prolink untuk konsultasi dan proposal khusus data center Anda
            </p>
            <button className="bg-white text-prolink-blue px-8 py-3 rounded-lg font-bold hover:bg-blue-50 transition-colors">
              Konsultasi Gratis
            </button>
          </div>
        </ScrollReveal>
      </section>

      <BrandLogoStrip />
      <ConnectForm />
    </>
  );
}

export default function DataCenterPage() {
  return (
    <SolutionTemplate
      heroTitle="UPS Online untuk Data Center Berperforma Tinggi"
      heroSubtitle="Solusi backup power dengan uptime 99.99% dan monitoring 24/7"
      heroImage="/images/datacenter-hero.jpg"
      sections={<DataCenterSections />}
    />
  );
}
