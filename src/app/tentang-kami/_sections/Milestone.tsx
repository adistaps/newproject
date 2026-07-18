'use client';

import { motion } from 'framer-motion';
import { ScrollReveal } from '@/components/shared/ScrollReveal';

const milestones = [
  {
    year: 'Tahun Global',
    title: 'Distribusi Channel Terbesar',
    description: 'Memperluas jaringan distribusi ke seluruh wilayah dengan standar layanan terbaik'
  },
  {
    year: 'Tahun Inovasi',
    title: 'Akreditasi Internasional',
    description: 'Mendapatkan sertifikasi kualitas internasional untuk semua lini produk'
  },
  {
    year: 'Tahun Ekspansi',
    title: 'Penghargaan Terkemuka',
    description: 'Meraih penghargaan bergengsi sebagai perusahaan energi terdepan di Asia'
  }
];

export function Milestone() {
  return (
    <section className="py-16 md:py-24 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-prolink-blue uppercase tracking-widest mb-2">
              PENCAPAIAN KAMI
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Perjalanan Kesuksesan Prolink
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8">
          {milestones.map((milestone, index) => (
            <ScrollReveal key={index} delay={index * 0.1}>
              <motion.div
                className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow"
                whileHover={{ y: -5 }}
              >
                <div className="text-prolink-blue text-5xl font-bold mb-4 font-aptos">
                  {milestone.year.split(' ')[0]}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {milestone.title}
                </h3>
                <p className="text-gray-700">
                  {milestone.description}
                </p>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
