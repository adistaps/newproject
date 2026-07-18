import { Metadata } from 'next';
import { ScrollReveal } from '@/components/shared/ScrollReveal';
import { SolutionTemplate } from '@/components/shared/SolutionTemplate';
import { BrandLogoStrip } from '@/components/shared/BrandLogoStrip';
import { ConnectForm } from '@/components/shared/ConnectForm';
import { Droplets, Check } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Nusa Tirta Water | Prolink Indonesia',
  description: 'Solusi water treatment dan desalination dari Prolink',
};

function NusaTirtaSections() {
  return (
    <>
      <section className="py-16 md:py-24 px-4 max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Solusi Pengolahan Air Berkelanjutan
            </h2>
            <p className="text-gray-700 max-w-2xl mx-auto">
              Teknologi desalination dan treatment air terdepan untuk kebutuhan industri dan komunitas
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: 'Capacity',
              value: '100-10,000',
              unit: 'm³/day'
            },
            {
              title: 'Technology',
              value: 'RO System',
              unit: 'Advanced'
            },
            {
              title: 'Quality',
              value: '99.9%',
              unit: 'Pure'
            },
          ].map((spec, idx) => (
            <ScrollReveal key={idx} delay={idx * 0.1}>
              <div className="bg-white p-8 rounded-lg shadow-md text-center border-l-4 border-blue-500">
                <Droplets className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                <h3 className="text-sm font-semibold text-gray-600 mb-1 uppercase">{spec.title}</h3>
                <div className="text-3xl font-bold text-gray-900 mb-1">{spec.value}</div>
                <p className="text-sm text-gray-700">{spec.unit}</p>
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
                Fitur Nusa Tirta Water System
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {[
              { title: 'Multi-Stage Filtration', features: ['Pre-filter', 'Carbon filter', 'RO membrane', 'Post-treatment'] },
              { title: 'Monitoring System', features: ['Real-time TDS', 'Flow monitoring', 'Pressure gauge', 'Alert system'] },
              { title: 'Maintenance', features: ['Auto cleaning cycle', 'Filter replacement alert', 'Service schedule', 'Performance log'] },
              { title: 'Sustainability', features: ['Water recycling', 'Low waste', 'Energy efficient', 'Eco-friendly'] },
            ].map((feature, idx) => (
              <ScrollReveal key={idx} delay={idx * 0.1}>
                <div className="bg-white p-6 rounded-lg shadow-md">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">{feature.title}</h3>
                  <ul className="space-y-2">
                    {feature.features.map((f, i) => (
                      <li key={i} className="flex items-center gap-2 text-gray-700">
                        <Check className="w-5 h-5 text-blue-500 flex-shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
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

export default function NusaTirtaWaterPage() {
  return (
    <SolutionTemplate
      heroTitle="Nusa Tirta Water - Sistem Pengolahan Air Terpadu"
      heroSubtitle="Solusi desalination dan water treatment untuk kebutuhan industri berkelanjutan"
      heroImage="/images/nusa-tirta-hero.jpg"
      sections={<NusaTirtaSections />}
    />
  );
}
