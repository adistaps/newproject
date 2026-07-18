import { Metadata } from 'next';
import Image from 'next/image';
import { ScrollReveal } from '@/components/shared/ScrollReveal';
import { SolutionTemplate } from '@/components/shared/SolutionTemplate';
import { BrandLogoStrip } from '@/components/shared/BrandLogoStrip';
import { ConnectForm } from '@/components/shared/ConnectForm';
import { Check } from 'lucide-react';

export const metadata: Metadata = {
  title: 'UPS Online Banking | Prolink Indonesia',
  description: 'Solusi UPS untuk sistem banking dengan compliance dan security tertinggi',
};

function BankingSections() {
  return (
    <>
      <section className="py-16 md:py-24 px-4 max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Sistem Banking Membutuhkan Perlindungan Maksimal
            </h2>
            <p className="text-gray-700 max-w-2xl mx-auto">
              Keamanan dan ketersediaan sistem transaksi adalah prioritas utama institusi keuangan
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-4 gap-6">
          {[
            { title: 'Compliance 24/7', icon: '✓' },
            { title: 'Zero Downtime', icon: '⏱️' },
            { title: 'Audit Ready', icon: '📋' },
            { title: 'Security Grade', icon: '🔒' },
          ].map((item, idx) => (
            <ScrollReveal key={idx} delay={idx * 0.1}>
              <div className="bg-prolink-blue text-white p-6 rounded-lg text-center">
                <div className="text-4xl mb-2">{item.icon}</div>
                <p className="font-semibold">{item.title}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Standar Keamanan Prolink
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-12">
            <ScrollReveal>
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Fitur Keamanan
                </h3>
                {['Bank Grade Encryption', 'ISO 27001 Certified', 'Real-time Audit Log', 'Dual Authentication', 'Network Isolation', 'Disaster Recovery'].map((feature, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <Check className="w-6 h-6 text-prolink-green flex-shrink-0" />
                    <span className="text-gray-700 font-medium">{feature}</span>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="relative h-96 w-full">
                <Image
                  src="/images/banking-security.jpg"
                  alt="Banking Security"
                  fill
                  className="object-cover rounded-lg shadow-lg"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <BrandLogoStrip />
      <ConnectForm />
    </>
  );
}

export default function BankingPage() {
  return (
    <SolutionTemplate
      heroTitle="UPS Online untuk Sistem Banking"
      heroSubtitle="Perlindungan maksimal dengan standar keamanan internasional"
      heroImage="/images/banking-hero.jpg"
      sections={<BankingSections />}
    />
  );
}
