import { Metadata } from 'next';
import { ScrollReveal } from '@/components/shared/ScrollReveal';
import { SolutionTemplate } from '@/components/shared/SolutionTemplate';
import { BrandLogoStrip } from '@/components/shared/BrandLogoStrip';
import { ConnectForm } from '@/components/shared/ConnectForm';
import { Zap } from 'lucide-react';

export const metadata: Metadata = {
  title: 'EV Charger DC | Prolink Indonesia',
  description: 'Solusi fast charging kendaraan listrik tipe DC dari Prolink',
};

function EvChargerDCSections() {
  return (
    <>
      <section className="py-16 md:py-24 px-4 max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              EV Charger DC - Fast Charging untuk Kendaraan Listrik
            </h2>
            <p className="text-gray-700 max-w-2xl mx-auto">
              Pengisian cepat hingga 80% dalam waktu kurang dari 30 menit
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: 'Charging Power',
              value: '50-350 kW',
              desc: 'Fast charging ultra cepat'
            },
            {
              title: 'Charging Speed',
              value: '<30 min',
              desc: 'Hingga 80% dalam 30 menit'
            },
            {
              title: 'Network Ready',
              value: 'Smart Grid',
              desc: 'Integrasi infrastruktur lengkap'
            },
          ].map((feature, idx) => (
            <ScrollReveal key={idx} delay={idx * 0.1}>
              <div className="bg-white p-8 rounded-lg shadow-md text-center border-t-4 border-prolink-blue">
                <Zap className="w-8 h-8 text-prolink-blue mx-auto mb-2" />
                <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                <div className="text-3xl font-bold text-prolink-blue mb-2">{feature.value}</div>
                <p className="text-gray-700 text-sm">{feature.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 bg-blue-50">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Keunggulan DC Fast Charging
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {[
              { title: 'Kecepatan Tinggi', desc: 'Pengisian hingga 80% dalam 20-30 menit' },
              { title: 'Efisiensi Energi', desc: 'Konversi energi optimal hingga 94%' },
              { title: 'Scalability', desc: 'Dapat di-stack untuk charging multiple vehicles' },
              { title: 'Remote Monitoring', desc: 'Dashboard terpusat untuk management' },
            ].map((benefit, idx) => (
              <ScrollReveal key={idx} delay={idx * 0.1}>
                <div className="bg-white p-6 rounded-lg shadow-sm">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{benefit.title}</h3>
                  <p className="text-gray-700">{benefit.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <BrandLogoStrip />
      <ConnectForm />
    </>
  );
}

export default function EvChargerDCPage() {
  return (
    <SolutionTemplate
      heroTitle="EV Charger DC - Fast Charging Revolusioner"
      heroSubtitle="Pengisian cepat hingga 350kW untuk infrastruktur charging modern"
      heroImage="/images/ev-charger-dc-hero.jpg"
      sections={<EvChargerDCSections />}
    />
  );
}
