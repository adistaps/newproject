'use client';

import { motion } from 'framer-motion';
import { ScrollReveal } from '@/components/shared/ScrollReveal';
import { TestimonialCarousel } from '@/components/shared/TestimonialCarousel';

export function TestimonialKontakUPS() {
  return (
    <section className="py-16 md:py-24 px-4 bg-gray-100">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-12">
            <p className="text-sm font-semibold text-prolink-blue uppercase tracking-widest mb-2">
              TESTIMONI
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Bersama Klien, Membangun Kepercayaan
            </h2>
            <p className="text-gray-700 max-w-2xl mx-auto">
              Sejajaran ribuan klien, kami melayani solusi Prolink agar nantinya semua klien kami mengerti akan nilai serta keunggulan jangka panjang, serta siap untuk mengembangkan bisnis kelanjutan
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
