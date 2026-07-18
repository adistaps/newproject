'use client';

import Image from 'next/image';
import { ScrollReveal } from '@/components/shared/ScrollReveal';

const klienGallery = [
  { image: '/images/klien-1.jpg' },
  { image: '/images/klien-2.jpg' },
  { image: '/images/klien-3.jpg' },
  { image: '/images/klien-4.jpg' },
  { image: '/images/klien-5.jpg' },
  { image: '/images/klien-6.jpg' },
];

export function KlienGallery() {
  return (
    <section className="py-16 md:py-24 px-4 max-w-7xl mx-auto">
      <ScrollReveal>
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Kami tidak hanya menghadirkan inovasi teknologi
          </h2>
          <p className="text-gray-700 mt-4 max-w-2xl mx-auto">
            Galeri foto proyek dan implementasi solusi Prolink di berbagai industri
          </p>
        </div>
      </ScrollReveal>

      <div className="grid md:grid-cols-3 gap-6">
        {klienGallery.map((item, index) => (
          <ScrollReveal key={index} delay={index * 0.05}>
            <div className="relative h-64 w-full rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-all group">
              <Image
                src={item.image}
                alt={`Klien ${index + 1}`}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-300"
              />
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
