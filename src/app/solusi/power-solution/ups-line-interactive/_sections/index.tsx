'use client';

import Image from 'next/image';
import { ScrollReveal } from '@/components/shared/ScrollReveal';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/Tabs';
import { Check } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export function PemanfaatanLineListing() {
  return (
    <section className="py-16 md:py-24 px-4 max-w-7xl mx-auto">
      <ScrollReveal>
        <div className="text-center mb-16">
          <p className="text-sm font-semibold text-prolink-blue uppercase tracking-widest mb-2">
            PEMANFAATAN
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Pemanfaatan Listrik Perancangan Optimal
          </h2>
          <p className="text-gray-700 max-w-2xl mx-auto">
            UPS Line Interactive memberikan perlindungan terbaik untuk perangkat elektronik Anda dengan teknologi canggih
          </p>
        </div>
      </ScrollReveal>

      <div className="grid md:grid-cols-3 gap-8">
        {[
          {
            title: 'Data Center',
            items: ['Uptime Guarantee', 'Load Balancing', 'Redundancy System'],
            icon: '🔒'
          },
          {
            title: 'Enterprise',
            items: ['High Availability', 'Network Protection', 'Real-time Monitoring'],
            icon: '🏢'
          },
          {
            title: 'Industrial',
            items: ['Voltage Regulation', 'Equipment Protection', 'Safety Features'],
            icon: '⚙️'
          },
        ].map((item, idx) => (
          <ScrollReveal key={idx} delay={idx * 0.1}>
            <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow border-l-4 border-prolink-blue">
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">{item.title}</h3>
              <ul className="space-y-2">
                {item.items.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-gray-700">
                    <Check className="w-5 h-5 text-prolink-green" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}

export function ProductComparison() {
  return (
    <section className="py-16 md:py-24 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Pilih AVR yang Tepat: Relay atau Servo?
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-8">
          {[
            {
              title: 'AVR Relay',
              subtitle: 'Untuk Kebutuhan Standar',
              features: [
                'Response time : 10ms',
                'Voltage range : 150V - 260V',
                'Suitable untuk rumah tangga',
                'Harga terjangkau'
              ],
              image: '/images/avr-relay.jpg'
            },
            {
              title: 'AVR Servo',
              subtitle: 'Untuk Perlindungan Premium',
              features: [
                'Response time : <1ms',
                'Voltage range : 80V - 260V',
                'Cocok untuk perangkat sensitif',
                'Garansi extended'
              ],
              image: '/images/avr-servo.jpg'
            },
          ].map((product, idx) => (
            <ScrollReveal key={idx} delay={idx * 0.1}>
              <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-all">
                <div className="relative h-64 w-full">
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-1">
                    {product.title}
                  </h3>
                  <p className="text-gray-600 mb-6">{product.subtitle}</p>
                  <ul className="space-y-3 mb-6">
                    {product.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-gray-700">
                        <Check className="w-5 h-5 text-prolink-blue" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button variant="primary" className="w-full">
                    Pelajari Lebih Lanjut
                  </Button>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PerformaKonsistensi() {
  return (
    <section className="py-16 md:py-24 px-4 max-w-7xl mx-auto">
      <ScrollReveal>
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Performa Konsistensi dengan Recharge Cepat
          </h2>
        </div>
      </ScrollReveal>

      <div className="grid md:grid-cols-2 gap-12 items-center">
        <ScrollReveal>
          <div className="relative h-96 w-full">
            <Image
              src="/images/performa-chart.jpg"
              alt="Performance Chart"
              fill
              className="object-contain"
            />
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                Keunggulan Teknologi Kami
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Dengan teknologi charging otomatis dan monitoring real-time, sistem kami menjamin konsistensi performa dalam segala kondisi
              </p>
            </div>

            <div className="space-y-4">
              {[
                { label: 'Response Time', value: '<1ms' },
                { label: 'Efficiency', value: '98.5%' },
                { label: 'Battery Runtime', value: '4-8 jam' },
                { label: 'Recharge Time', value: '2-4 jam' },
              ].map((stat, idx) => (
                <div key={idx} className="flex justify-between items-center pb-3 border-b border-gray-200">
                  <span className="text-gray-700 font-medium">{stat.label}</span>
                  <span className="text-prolink-blue font-bold text-lg">{stat.value}</span>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
