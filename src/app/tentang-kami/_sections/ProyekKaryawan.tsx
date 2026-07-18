'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ScrollReveal } from '@/components/shared/ScrollReveal';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const proyek = [
  {
    title: 'Studi Kasus Instalasi',
    image: '/images/proyek-1.jpg',
    category: 'Data Center'
  },
  {
    title: 'Teknologi Terkini',
    image: '/images/proyek-2.jpg',
    category: 'Enterprise'
  },
  {
    title: 'Solusi Terintegrasi',
    image: '/images/proyek-3.jpg',
    category: 'Industrial'
  },
  {
    title: 'Implementasi Smart Grid',
    image: '/images/proyek-4.jpg',
    category: 'Renewable'
  },
  {
    title: 'Sistem Monitoring',
    image: '/images/proyek-5.jpg',
    category: 'IoT'
  },
  {
    title: 'Manajemen Energi',
    image: '/images/proyek-6.jpg',
    category: 'Analytics'
  }
];

export function ProyekKaryawan() {
  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 3;
  const totalPages = Math.ceil(proyek.length / itemsPerPage);
  const currentItems = proyek.slice(
    currentPage * itemsPerPage,
    (currentPage + 1) * itemsPerPage
  );

  return (
    <section className="py-16 md:py-24 px-4 max-w-7xl mx-auto">
      <ScrollReveal>
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Proyek yang Telah Kami Kerjakan
          </h2>
          <p className="text-gray-700 mt-4">
            Pengalaman mengerjakan ratusan proyek sukses di berbagai industri
          </p>
        </div>
      </ScrollReveal>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        {currentItems.map((item, index) => (
          <ScrollReveal key={index}>
            <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
              <div className="relative h-48 w-full">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <p className="text-sm text-prolink-blue font-semibold mb-2">
                  {item.category}
                </p>
                <h3 className="text-lg font-bold text-gray-900">
                  {item.title}
                </h3>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-center gap-4">
        <button
          onClick={() => setCurrentPage(Math.max(0, currentPage - 1))}
          disabled={currentPage === 0}
          className="p-2 hover:bg-gray-100 rounded-full disabled:opacity-50"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div className="flex gap-2">
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentPage(i)}
              className={`w-10 h-10 rounded-full font-semibold transition-all ${
                currentPage === i
                  ? 'bg-prolink-blue text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {i + 1}
            </button>
          ))}
        </div>

        <button
          onClick={() => setCurrentPage(Math.min(totalPages - 1, currentPage + 1))}
          disabled={currentPage === totalPages - 1}
          className="p-2 hover:bg-gray-100 rounded-full disabled:opacity-50"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
}
