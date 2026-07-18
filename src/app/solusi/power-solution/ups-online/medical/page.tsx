import { Metadata } from 'next';
import Image from 'next/image';
import { ScrollReveal } from '@/components/shared/ScrollReveal';
import { SolutionTemplate } from '@/components/shared/SolutionTemplate';
import { BrandLogoStrip } from '@/components/shared/BrandLogoStrip';
import { ConnectForm } from '@/components/shared/ConnectForm';
import { AlertCircle, Check } from 'lucide-react';

export const metadata: Metadata = {
  title: 'UPS Online Medical | Prolink Indonesia',
  description: 'Solusi UPS untuk fasilitas kesehatan dengan standar medis internasional',
};

function MedicalSections() {
  return (
    <>
      <section className="py-16 md:py-24 px-4 max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Fasilitas Kesehatan Membutuhkan Backup Power Tanpa Kompromi
            </h2>
            <p className="text-gray-700 max-w-2xl mx-auto">
              Sistem medis kritis bergantung pada power supply yang 100% reliable
            </p>
          </div>
        </ScrollReveal>

        <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-lg mb-8">
          <div className="flex items-start gap-4">
            <AlertCircle className="w-6 h-6 text-red-500 flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-bold text-gray-900 mb-2">Standar Internasional</h3>
              <p className="text-gray-700">
                Semua sistem UPS Prolink untuk medical memenuhi standar IEC 62040, EN 50160, dan regulasi medis lokal
              </p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: 'Operating Room', systems: ['Surgical Lights', 'Anesthesia', 'Monitors'] },
            { title: 'ICU', systems: ['Ventilators', 'Monitors', 'Infusion Pumps'] },
            { title: 'Lab', systems: ['Equipment', 'Refrigeration', 'Data Systems'] },
          ].map((dept, idx) => (
            <ScrollReveal key={idx} delay={idx * 0.1}>
              <div className="bg-white p-6 rounded-lg shadow-md border-t-4 border-red-500">
                <h3 className="text-xl font-bold text-gray-900 mb-4">{dept.title}</h3>
                <ul className="space-y-2">
                  {dept.systems.map((sys, i) => (
                    <li key={i} className="flex items-center gap-2 text-gray-700">
                      <Check className="w-5 h-5 text-prolink-green" />
                      {sys}
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <BrandLogoStrip />
      <ConnectForm />
    </>
  );
}

export default function MedicalPage() {
  return (
    <SolutionTemplate
      heroTitle="UPS Online untuk Fasilitas Kesehatan"
      heroSubtitle="Backup power kritis dengan standar medis internasional yang ketat"
      heroImage="/images/medical-hero.jpg"
      sections={<MedicalSections />}
    />
  );
}
