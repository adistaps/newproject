'use client';

import Image from 'next/image';
import { ScrollReveal, ScrollRevealStagger, ScrollRevealItem } from '@/components/shared/ScrollReveal';
import type { Certification } from '@/lib/types';

interface SertifikasiProps {
  certifications: Certification[];
}

/**
 * Sertifikasi - Grid showcase of certifications and awards
 */
export function Sertifikasi({ certifications }: SertifikasiProps) {
  return (
    <section className="py-12 md:py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12">
        <ScrollReveal className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4">
            Produk Tersertifikasi, Pilihan Terpercaya
          </h2>
          <p className="text-gray-600 text-base md:text-lg">
            Semua produk kami telah mendapatkan sertifikasi internasional
          </p>
        </ScrollReveal>

        <ScrollRevealStagger className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
          {certifications.map((cert) => (
            <ScrollRevealItem key={cert.id}>
              <a
                href={cert.link || '#'}
                className="block p-4 rounded-lg border border-gray-200 hover:border-prolink-blue hover:shadow-lg transition-all duration-300 bg-white"
              >
                <div className="relative w-full h-32 mb-3 rounded bg-gray-100">
                  <Image
                    src={cert.imageUrl}
                    alt={cert.title}
                    fill
                    className="object-contain p-2"
                  />
                </div>
                <h3 className="text-center text-sm md:text-base font-semibold text-gray-900">
                  {cert.title}
                </h3>
              </a>
            </ScrollRevealItem>
          ))}
        </ScrollRevealStagger>
      </div>
    </section>
  );
}
