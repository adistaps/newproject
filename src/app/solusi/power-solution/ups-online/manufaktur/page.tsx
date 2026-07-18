import { Metadata } from 'next';
import Image from 'next/image';
import { ScrollReveal } from '@/components/shared/ScrollReveal';
import { SolutionTemplate } from '@/components/shared/SolutionTemplate';
import { BrandLogoStrip } from '@/components/shared/BrandLogoStrip';
import { ConnectForm } from '@/components/shared/ConnectForm';
import { TrendingDown, Check } from 'lucide-react';

export const metadata: Metadata = {
  title: 'UPS Online Manufacturing | Prolink Indonesia',
  description: 'Solusi UPS untuk lini produksi industri manufacturing',
};

function ManufacturingSections() {
  return (
    <>
      <section className="py-16 md:py-24 px-4 max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Lini Produksi Tidak Boleh Berhenti
            </h2>
            <p className="text-gray-700 max-w-2xl mx-auto">
              Setiap menit downtime mengakibatkan kerugian finansial yang signifikan
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-12">
          <ScrollReveal>
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-gray-900">
                Dampak Downtime Produksi
              </h3>
              {[
                { loss: 'Rp50-500jt', desc: 'per menit downtime' },
                { loss: '15-30%', desc: 'kehilangan output harian' },
                { loss: '2-3 hari', desc: 'waktu recovery rata-rata' },
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <TrendingDown className="w-8 h-8 text-red-500 flex-shrink-0" />
                  <div>
                    <div className="font-bold text-lg text-red-600">{item.loss}</div>
                    <div className="text-gray-700 text-sm">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="relative h-96 w-full">
              <Image
                src="/images/manufacturing-line.jpg"
                alt="Manufacturing Line"
                fill
                className="object-cover rounded-lg shadow-lg"
              />
            </div>
          </ScrollReveal>
        </div>

        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Solusi Prolink untuk Manufacturing
            </h2>
            <div className="grid md:grid-cols-4 gap-6">
              {[
                { title: 'PLC Protection', icon: '🎮' },
                { title: 'HMI Systems', icon: '📊' },
                { title: 'Conveyor Systems', icon: '⛓️' },
                { title: 'Automation', icon: '🤖' },
              ].map((sol, idx) => (
                <div key={idx} className="bg-white p-6 rounded-lg shadow-md border-b-4 border-prolink-blue">
                  <div className="text-4xl mb-2">{sol.icon}</div>
                  <p className="font-semibold text-gray-900">{sol.title}</p>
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

export default function ManufacturingPage() {
  return (
    <SolutionTemplate
      heroTitle="UPS Online untuk Industri Manufacturing"
      heroSubtitle="Perlindungan lini produksi dari gangguan listrik dengan response time minimal"
      heroImage="/images/manufacturing-hero.jpg"
      sections={<ManufacturingSections />}
    />
  );
}
