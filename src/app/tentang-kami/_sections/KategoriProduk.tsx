'use client';

import Image from 'next/image';
import { ScrollReveal } from '@/components/shared/ScrollReveal';

const produkts = [
  {
    title: 'Gadget',
    image: '/images/kategori-gadget.jpg',
    items: ['Power & Charger', 'Kabel USB', 'Adaptor', 'Wireless Solution']
  },
  {
    title: 'Data Comm',
    image: '/images/kategori-datacomm.jpg',
    items: ['Networking Equipment', 'Server', 'Switch', 'Router']
  },
  {
    title: 'Smart Home',
    image: '/images/kategori-smarthome.jpg',
    items: ['Smart Controller', 'Sensor', 'Gateway', 'Automation System']
  },
  {
    title: 'Power Backup',
    image: '/images/kategori-powerbackup.jpg',
    items: ['UPS System', 'Battery', 'Power Supply', 'Stabilizer']
  }
];

export function KategoriProduk() {
  return (
    <section className="py-16 md:py-24 px-4 max-w-7xl mx-auto">
      <ScrollReveal>
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Kategori Produk
          </h2>
          <p className="text-gray-700 mt-4 max-w-2xl mx-auto">
            Rangkaian produk dan solusi lengkap untuk kebutuhan energi, telekomunikasi, dan teknologi modern
          </p>
        </div>
      </ScrollReveal>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {produkts.map((produk, index) => (
          <ScrollReveal key={index} delay={index * 0.1}>
            <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
              <div className="relative h-48 w-full">
                <Image
                  src={produk.image}
                  alt={produk.title}
                  fill
                  className="object-cover hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-3">
                  {produk.title}
                </h3>
                <ul className="space-y-2 text-sm text-gray-700">
                  {produk.items.map((item, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="text-prolink-blue">•</span>
                      {item}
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
