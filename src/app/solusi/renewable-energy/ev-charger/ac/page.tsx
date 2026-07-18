import { Metadata } from 'next';
import { ScrollReveal } from '@/components/shared/ScrollReveal';
import { SolutionTemplate } from '@/components/shared/SolutionTemplate';
import { BrandLogoStrip } from '@/components/shared/BrandLogoStrip';
import { ConnectForm } from '@/components/shared/ConnectForm';
import { Check } from 'lucide-react';

export const metadata: Metadata = {
  title: 'EV Charger AC | Prolink Indonesia',
  description: 'Solusi pengisian daya kendaraan listrik tipe AC dari Prolink',
};

function EvChargerACSections() {
  return (
    <>
      <section className="py-16 md:py-24 px-4 max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              EV Charger AC - Solusi Pengisian Daya Efisien
            </h2>
            <p className="text-gray-700 max-w-2xl mx-auto">
              Teknologi pengisian daya AC terdepan untuk kendaraan listrik modern
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: 'Power Output',
              value: '7-22 kW',
              desc: 'Pengisian cepat dan aman'
            },
            {
              title: 'Safety Features',
              value: '5-Layer',
              desc: 'Perlindungan maksimal pengguna'
            },
            {
              title: 'Connectivity',
              value: 'IoT Ready',
              desc: 'Monitoring real-time terintegrasi'
            },
          ].map((feature, idx) => (
            <ScrollReveal key={idx} delay={idx * 0.1}>
              <div className="bg-white p-8 rounded-lg shadow-md text-center border-t-4 border-prolink-green">
                <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                <div className="text-3xl font-bold text-prolink-green mb-2">{feature.value}</div>
                <p className="text-gray-700 text-sm">{feature.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Spesifikasi Teknis
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {[
              { label: 'Input Voltage', value: '3 Phase 380V' },
              { label: 'Charging Time', value: '30-60 min' },
              { label: 'Efficiency', value: '96%' },
              { label: 'Warranty', value: '5 Tahun' },
            ].map((spec, idx) => (
              <ScrollReveal key={idx} delay={idx * 0.1}>
                <div className="bg-white p-6 rounded-lg flex justify-between items-center">
                  <span className="text-gray-700">{spec.label}</span>
                  <span className="font-bold text-prolink-blue">{spec.value}</span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Fitur Keamanan
            </h2>
            <div className="grid md:grid-cols-5 gap-4">
              {['Leakage Protection', 'Temperature Control', 'Overload Protection', 'Lightning Protection', 'Auto Shutdown'].map((feature, i) => (
                <div key={i} className="flex items-center gap-2 justify-center">
                  <Check className="w-5 h-5 text-prolink-green" />
                  <span className="text-sm text-gray-700">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </section>

      <BrandLogoStrip />
      <ConnectForm />
    </>
  );
}

export default function EvChargerACPage() {
  return (
    <SolutionTemplate
      heroTitle="EV Charger AC - Teknologi Pengisian Daya Terdepan"
      heroSubtitle="Solusi pengisian daya kendaraan listrik dengan efisiensi dan keamanan maksimal"
      heroImage="/images/ev-charger-ac-hero.jpg"
      sections={<EvChargerACSections />}
    />
  );
}
