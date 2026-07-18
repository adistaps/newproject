'use client';

import Image from 'next/image';
import { ScrollReveal } from '@/components/shared/ScrollReveal';

interface ProfilPerusahaanProps {
  title: string;
  description: string;
  imageUrl: string;
}

/**
 * ProfilPerusahaan - Company profile section with text and image
 */
export function ProfilPerusahaan({ title, description, imageUrl }: ProfilPerusahaanProps) {
  return (
    <section className="py-12 md:py-16 lg:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12">
        <ScrollReveal>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-8">{title}</h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-center">
          <ScrollReveal>
            <p className="text-gray-700 text-base md:text-lg leading-relaxed mb-4">
              {description}
            </p>
            <ul className="space-y-3">
              {['Inovasi berkelanjutan', 'Komitmen pada kualitas', 'Layanan pelanggan terbaik'].map(
                (item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="text-prolink-green font-bold text-lg mt-1">✓</span>
                    <span className="text-gray-700">{item}</span>
                  </li>
                )
              )}
            </ul>
          </ScrollReveal>

          <ScrollReveal>
            <div className="relative w-full h-80 md:h-96 rounded-lg overflow-hidden bg-gray-100">
              <Image
                src={imageUrl}
                alt="Profil Perusahaan"
                fill
                className="object-cover"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
