'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export function HeroTentangKami() {
  return (
    <section className="relative w-full h-[400px] md:h-[500px] overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 bg-gradient-to-r from-prolink-navy/80 to-prolink-blue/80">
        <Image
          src="/images/tentang-kami-hero.jpg"
          alt="Tentang Kami Hero"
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
            Menghadirkan Inovasi untuk Kehidupan yang Lebih Baik
          </h1>
          <p className="text-lg md:text-xl text-gray-200">
            Perjalanan Prolink dalam menciptakan solusi energi dan teknologi terdepan untuk masa depan yang berkelanjutan
          </p>
        </motion.div>
      </div>
    </section>
  );
}
