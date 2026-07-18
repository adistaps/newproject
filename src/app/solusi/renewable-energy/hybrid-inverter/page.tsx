import { Metadata } from 'next';
import { ScrollReveal } from '@/components/shared/ScrollReveal';
import { SolutionTemplate } from '@/components/shared/SolutionTemplate';
import { BrandLogoStrip } from '@/components/shared/BrandLogoStrip';
import { ConnectForm } from '@/components/shared/ConnectForm';
import { Sun, Battery, Zap } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Hybrid Inverter | Prolink Indonesia',
  description: 'Solusi hybrid inverter untuk sistem energi terbarukan terintegrasi',
};

function HybridInverterSections() {
  return (
    <>
      <section className="py-16 md:py-24 px-4 max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Hybrid Inverter - Solusi Energi Terintegrasi
            </h2>
            <p className="text-gray-700 max-w-2xl mx-auto">
              Menggabungkan panel surya, baterai, dan grid untuk efisiensi energi maksimal
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: <Sun className="w-12 h-12" />,
              title: 'Solar Ready',
              desc: 'Kompatibel dengan panel surya berbagai kapasitas'
            },
            {
              icon: <Battery className="w-12 h-12" />,
              title: 'Battery Support',
              desc: 'Integrasi baterai untuk energy storage'
            },
            {
              icon: <Zap className="w-12 h-12" />,
              title: 'Grid Connected',
              desc: 'Seamless grid connection untuk backup'
            },
          ].map((feature, idx) => (
            <ScrollReveal key={idx} delay={idx * 0.1}>
              <div className="bg-white p-8 rounded-lg shadow-md text-center border-b-4 border-prolink-green">
                <div className="text-prolink-green mb-4 flex justify-center">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-700 text-sm">{feature.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 bg-green-50">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Fitur Utama Hybrid Inverter Prolink
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: 'MPPT Technology',
                items: ['Maximum Power Point Tracking', 'Efisiensi solar hingga 98%', 'Real-time optimization']
              },
              {
                title: 'Battery Management',
                items: ['Multi-chemistry support', 'Automatic charging control', 'Battery protection']
              },
              {
                title: 'Grid Integration',
                items: ['Seamless switching', 'Zero downtime', 'Smart load balancing']
              },
              {
                title: 'Monitoring',
                items: ['Real-time dashboard', 'Mobile app control', 'Performance analytics']
              },
            ].map((feature, idx) => (
              <ScrollReveal key={idx} delay={idx * 0.1}>
                <div className="bg-white p-6 rounded-lg shadow-md">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">{feature.title}</h3>
                  <ul className="space-y-2">
                    {feature.items.map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-gray-700">
                        <span className="w-2 h-2 bg-prolink-green rounded-full"></span>
                        {item}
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

export default function HybridInverterPage() {
  return (
    <SolutionTemplate
      heroTitle="Hybrid Inverter - Sistem Energi Terbarukan Terpadu"
      heroSubtitle="Menggabungkan energi surya, penyimpanan baterai, dan grid untuk efisiensi maksimal"
      heroImage="/images/hybrid-inverter-hero.jpg"
      sections={<HybridInverterSections />}
    />
  );
}
