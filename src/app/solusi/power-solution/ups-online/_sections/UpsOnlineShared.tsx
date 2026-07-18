'use client';

import Image from 'next/image';
import { ScrollReveal } from '@/components/shared/ScrollReveal';
import { Check } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export function ProblemaUps() {
  return (
    <section className="py-16 md:py-24 px-4 max-w-7xl mx-auto">
      <ScrollReveal>
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Mengapa UPS Penting Bagi Bisnis Anda?
          </h2>
          <p className="text-gray-700 max-w-2xl mx-auto">
            Perlindungan daya yang andal adalah fondasi operasional bisnis modern
          </p>
        </div>
      </ScrollReveal>

      <div className="grid md:grid-cols-3 gap-8">
        {[
          {
            title: 'Mencegah Downtime',
            desc: 'Menjaga sistem tetap berjalan saat terjadi gangguan listrik',
            icon: '⏱️'
          },
          {
            title: 'Melindungi Data',
            desc: 'Backup graceful shutdown untuk menjaga integritas data',
            icon: '💾'
          },
          {
            title: 'Efisiensi Operasional',
            desc: 'Biaya operasional berkurang dengan uptime yang lebih tinggi',
            icon: '💰'
          },
        ].map((item, idx) => (
          <ScrollReveal key={idx} delay={idx * 0.1}>
            <div className="bg-white p-8 rounded-lg shadow-md border-t-4 border-prolink-blue hover:shadow-lg transition-shadow">
              <div className="text-5xl mb-4">{item.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
              <p className="text-gray-700">{item.desc}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}

export function KarakteristikUps() {
  return (
    <section className="py-16 md:py-24 px-4 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Karakteristik UPS Online Prolink
            </h2>
          </div>
        </ScrollReveal>

        <div className="space-y-6">
          {[
            { spec: 'Kapasitas', value: '1-600 kVA' },
            { spec: 'Waktu Transfer', value: '<10ms' },
            { spec: 'Efisiensi', value: '95-98%' },
            { spec: 'Dual Input Voltage', value: '120/208/240/380/400V' },
            { spec: 'Runtime', value: '5-15 menit (tergantung beban)' },
            { spec: 'Garansi', value: '3 Tahun' },
          ].map((item, idx) => (
            <ScrollReveal key={idx} delay={idx * 0.05}>
              <div className="flex justify-between items-center pb-4 border-b border-gray-700">
                <span className="text-gray-300">{item.spec}</span>
                <span className="font-bold text-prolink-blue">{item.value}</span>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function IndustriGambar() {
  return (
    <section className="py-16 md:py-24 px-4 max-w-7xl mx-auto">
      <ScrollReveal>
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Implementasi di Berbagai Industri
          </h2>
        </div>
      </ScrollReveal>

      <div className="grid md:grid-cols-4 gap-6">
        {[
          {
            title: 'Data Center',
            image: '/images/industri-datacenter.jpg',
            features: ['99.99% Uptime', 'Redundant Systems', 'Hot Standby']
          },
          {
            title: 'Banking',
            image: '/images/industri-banking.jpg',
            features: ['Keamanan 24/7', 'Compliance Ready', 'Fast Recovery']
          },
          {
            title: 'Hospital',
            image: '/images/industri-hospital.jpg',
            features: ['Critical Systems', 'No Downtime', 'Certified']
          },
          {
            title: 'Manufacturing',
            image: '/images/industri-manufaktur.jpg',
            features: ['Production Line', 'Zero Loss', 'Efficiency']
          },
        ].map((industry, idx) => (
          <ScrollReveal key={idx} delay={idx * 0.1}>
            <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-all group">
              <div className="relative h-48 w-full overflow-hidden">
                <Image
                  src={industry.image}
                  alt={industry.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">
                  {industry.title}
                </h3>
                <ul className="space-y-2">
                  {industry.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-gray-700">
                      <Check className="w-4 h-4 text-prolink-green" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}

export function DesainUps() {
  return (
    <section className="py-16 md:py-24 px-4 max-w-7xl mx-auto">
      <ScrollReveal>
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Design UPS untuk Kebutuhan Anda
          </h2>
        </div>
      </ScrollReveal>

      <div className="grid md:grid-cols-3 gap-8">
        {[1, 2, 3].map((idx) => (
          <ScrollReveal key={idx} delay={idx * 0.1}>
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-all">
              <div className="relative h-64 w-full">
                <Image
                  src={`/images/ups-design-${idx}.jpg`}
                  alt={`UPS Design ${idx}`}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Model {1600 + idx * 800} kVA
                </h3>
                <ul className="space-y-2 text-gray-700 mb-6">
                  <li>• Dual-Conversion Technology</li>
                  <li>• Advanced Monitoring</li>
                  <li>• Network Management Card</li>
                </ul>
                <Button variant="primary" className="w-full">
                  Detail Produk
                </Button>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
