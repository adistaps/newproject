'use client';

import Image from 'next/image';
import { ScrollReveal } from '@/components/shared/ScrollReveal';
import { Check } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export function ApaItuAVR() {
  return (
    <section className="py-16 md:py-24 px-4 max-w-7xl mx-auto">
      <ScrollReveal>
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Apa itu AVR (Automatic Voltage Regulator)?
          </h2>
          <p className="text-gray-700 max-w-2xl mx-auto">
            Stabilizer AVR adalah perangkat yang mengatur tegangan listrik secara otomatis untuk melindungi elektronik Anda
          </p>
        </div>
      </ScrollReveal>

      <div className="grid md:grid-cols-4 gap-6">
        {[
          {
            title: 'Stabilisasi Tegangan',
            desc: 'Menjaga tegangan tetap stabil'
          },
          {
            title: 'Proteksi Otomatis',
            desc: 'Perlindungan real-time 24/7'
          },
          {
            title: 'Hemat Energi',
            desc: 'Efisiensi daya hingga 98%'
          },
          {
            title: 'Umur Panjang',
            desc: 'Melindungi perangkat dari kerusakan'
          },
        ].map((benefit, idx) => (
          <ScrollReveal key={idx} delay={idx * 0.1}>
            <div className="bg-prolink-blue text-white p-6 rounded-lg text-center">
              <div className="text-4xl mb-4 font-bold">0{idx + 1}</div>
              <h4 className="font-bold mb-2">{benefit.title}</h4>
              <p className="text-sm text-blue-100">{benefit.desc}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}

export function GangguanListrik() {
  return (
    <section className="py-16 md:py-24 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Gangguan Listrik: Pisco Risiko Kerusakan
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: 'Tegangan Tinggi (Overvoltage)',
              items: ['Dapat merusak komponén elektronik', 'Risiko korsleting', 'Kebakaran potensial'],
              icon: '⚡',
              color: 'bg-red-50 border-red-200'
            },
            {
              title: 'Tegangan Rendah (Undervoltage)',
              items: ['Performa perangkat menurun', 'Umur perangkat berkurang', 'Panas berlebihan'],
              icon: '📉',
              color: 'bg-yellow-50 border-yellow-200'
            },
            {
              title: 'Fluktuasi Listrik',
              items: ['Gangguan sistem operasi', 'Kehilangan data potensial', 'Kerusakan motherboard'],
              icon: '〰️',
              color: 'bg-orange-50 border-orange-200'
            },
          ].map((issue, idx) => (
            <ScrollReveal key={idx} delay={idx * 0.1}>
              <div className={`${issue.color} border p-8 rounded-lg`}>
                <div className="text-5xl mb-4">{issue.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {issue.title}
                </h3>
                <ul className="space-y-2">
                  {issue.items.map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-gray-700">
                      <span className="text-lg">•</span>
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
  );
}

export function PilihanStabilizer() {
  return (
    <section className="py-16 md:py-24 px-4 max-w-7xl mx-auto">
      <ScrollReveal>
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Pilihan AVR untuk Perlingdungan Tergamang Optimal
          </h2>
        </div>
      </ScrollReveal>

      <div className="grid md:grid-cols-3 gap-8 mb-12">
        {[
          {
            name: 'AVR 500VA Controller',
            power: 'Hemat',
            specs: ['Input: 80V-260V', 'Output: 220V', 'Kapasitas: 500VA', 'Garansi: 1 Tahun'],
            price: 'Mulai dari Rp1.2jt'
          },
          {
            name: 'AVR 1000VA Controlled',
            power: 'Standard',
            specs: ['Input: 80V-260V', 'Output: 220V', 'Kapasitas: 1000VA', 'Garansi: 2 Tahun'],
            price: 'Mulai dari Rp1.8jt'
          },
          {
            name: 'AVR 3Phase Controller',
            power: 'Premium',
            specs: ['Input: 3Phase', 'Output: 220V', 'Kapasitas: 5000VA', 'Garansi: 3 Tahun'],
            price: 'Hubungi kami'
          },
        ].map((product, idx) => (
          <ScrollReveal key={idx} delay={idx * 0.1}>
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-all">
              <div className="bg-prolink-blue text-white p-6">
                <h3 className="text-xl font-bold mb-2">{product.name}</h3>
                <div className="text-sm bg-white/20 w-fit px-3 py-1 rounded-full">
                  {product.power}
                </div>
              </div>
              <div className="p-6">
                <ul className="space-y-3 mb-6">
                  {product.specs.map((spec, i) => (
                    <li key={i} className="flex items-center gap-2 text-gray-700">
                      <Check className="w-5 h-5 text-prolink-green" />
                      {spec}
                    </li>
                  ))}
                </ul>
                <div className="text-lg font-bold text-prolink-blue mb-4">
                  {product.price}
                </div>
                <Button variant="primary" className="w-full">
                  Pesan Sekarang
                </Button>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>

      <ScrollReveal>
        <div className="text-center">
          <Button variant="secondary">Lihat Semua Model</Button>
        </div>
      </ScrollReveal>
    </section>
  );
}

export function Pertanyaan() {
  return (
    <section className="py-16 md:py-24 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Pertanyaan Sering Ditanyakan
            </h2>
          </div>
        </ScrollReveal>

        <div className="space-y-4 max-w-3xl mx-auto">
          {[
            {
              q: 'Apakah AVR sama dengan UPS?',
              a: 'Tidak. AVR stabilizes voltage, sedangkan UPS menyediakan backup power saat listrik mati.'
            },
            {
              q: 'Berapa lama umur AVR?',
              a: 'Dengan perawatan yang baik, stabilizer dapat bertahan 5-8 tahun.'
            },
            {
              q: 'Apakah hemat listrik?',
              a: 'Ya, AVR Prolink memiliki efisiensi hingga 98% dan dapat menghemat energi.'
            },
            {
              q: 'Bisakah digunakan untuk 3 fase?',
              a: 'Ya, Prolink menyediakan solusi stabilizer untuk kebutuhan 3 fase industri.'
            },
          ].map((faq, idx) => (
            <ScrollReveal key={idx} delay={idx * 0.05}>
              <details className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer group">
                <summary className="font-bold text-gray-900 flex justify-between items-center">
                  {faq.q}
                  <span className="group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <p className="text-gray-700 mt-4 pt-4 border-t border-gray-200">
                  {faq.a}
                </p>
              </details>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
