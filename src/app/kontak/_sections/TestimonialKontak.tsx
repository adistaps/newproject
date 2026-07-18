'use client';

import { ScrollReveal } from '@/components/shared/ScrollReveal';
import { TestimonialCarousel } from '@/components/shared/TestimonialCarousel';

export function TestimonialKontak() {
  return (
    <section className="py-16 md:py-24 px-4 bg-gray-100">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-prolink-blue uppercase tracking-widest mb-2">
              TESTIMONI
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Bersama Klien, Membangun Kepercayaan
            </h2>
            <p className="text-gray-700 max-w-2xl mx-auto">
              Ribuan klien puas telah mempercayai Prolink untuk solusi energi dan teknologi terbaik
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-12">
          <TestimonialCarousel />
        </div>
      </div>
    </section>
  );
}
