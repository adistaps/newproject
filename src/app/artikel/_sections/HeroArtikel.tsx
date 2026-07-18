'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export function HeroArtikel() {
  return (
    <section className="relative w-full h-[400px] md:h-[500px] overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 bg-gradient-to-r from-prolink-navy/80 to-prolink-blue/80">
        <Image
          src="/images/artikel-hero.jpg"
          alt="Artikel Hero"
          fill
          className="object-cover mix-blend-overlay"
          priority
        />
      </div>

      {/* Content */}
      <div className="relative h-full flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center text-white max-w-3xl"
        >
          <h1 className="text-4xl md:text-5xl font-bold font-aptos mb-4">
            Mari Terhubung dengan Kami
          </h1>
          <p className="text-lg md:text-xl text-gray-200">
            Menjajarkan Solusi Energi yang Disatukan untuk Memberikan Kinerja Maksimal dengan Stabilitas dan Efisiensi Tinggi Terpancang
          </p>
        </motion.div>
      </div>
    </section>
  );
}
