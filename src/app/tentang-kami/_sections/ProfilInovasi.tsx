'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { ScrollReveal } from '@/components/shared/ScrollReveal';

export function ProfilInovasi() {
  return (
    <section className="py-16 md:py-24 px-4 max-w-7xl mx-auto">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <ScrollReveal>
          <div className="space-y-6">
            <div>
              <p className="text-sm font-semibold text-prolink-blue uppercase tracking-widest mb-2">
                SEKILAS PERUSAHAAN
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Hadirkan Inovasi untuk Masa Depan
              </h2>
            </div>
            
            <p className="text-gray-700 leading-relaxed">
              Sejak didirikan, Prolink berkomitmen menghadirkan solusi energi terbarukan dan teknologi canggih yang mendukung pertumbuhan berkelanjutan. Dengan tim berpengalaman dan fasilitas berstandar internasional, kami terus berinovasi untuk memenuhi kebutuhan pasar global.
            </p>

            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start gap-3">
                <span className="text-prolink-blue font-bold">•</span>
                <span>Bergabung Dengan Prolink: Karir & Peluang Pertumbuhan</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-prolink-blue font-bold">•</span>
                <span>Inovasi Berkelanjutan Terus Kami Kembangkan</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-prolink-blue font-bold">•</span>
                <span>Standar Kualitas Internasional Kami Pertahankan</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-prolink-blue font-bold">•</span>
                <span>Kepuasan Pelanggan Adalah Prioritas Utama</span>
              </li>
            </ul>
          </div>
        </ScrollReveal>

        {/* Image */}
        <ScrollReveal delay={0.2}>
          <Image
            src="/images/profil-perusahaan-tentang.jpg"
            alt="Profil Perusahaan"
            width={500}
            height={400}
            className="rounded-lg shadow-lg"
          />
        </ScrollReveal>
      </div>
    </section>
  );
}
