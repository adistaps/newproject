'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ScrollReveal } from '@/components/shared/ScrollReveal';
import { Calendar, User } from 'lucide-react';

const categories = [
  { id: 'all', label: 'All' },
  { id: 'tips-saran', label: 'Tips & Saran' },
  { id: 'berita', label: 'Berita' },
  { id: 'kolaborasi', label: 'Kolaborasi & Kemitraan' },
  { id: 'pameran', label: 'Pameran' },
];

const articles = [
  {
    id: 1,
    title: 'Proses Manufaktur UPS Prolink TKDN',
    excerpt: 'Memahami proses produksi dalam negeri yang memenuhi standar internasional...',
    image: '/images/artikel-1.jpg',
    category: 'berita',
    author: 'Admin',
    date: '15 Januari 2024',
    slug: 'proses-manufaktur-ups-prolink-tkdn'
  },
  {
    id: 2,
    title: 'Mini Gathering Bersama Prolink untuk Kolaborasi dan Pertumb...',
    excerpt: 'Diskusi mendalam tentang peluang kolaborasi dan pertumbuhan bersama...',
    image: '/images/artikel-2.jpg',
    category: 'kolaborasi',
    author: 'Admin',
    date: '12 Januari 2024',
    slug: 'mini-gathering-kolaborasi'
  },
  {
    id: 3,
    title: 'Mengapa Anda Perlu Mempertimbangkan...',
    excerpt: 'Energi terbarukan adalah investasi jangka panjang untuk masa depan...',
    image: '/images/artikel-3.jpg',
    category: 'tips-saran',
    author: 'Admin',
    date: '10 Januari 2024',
    slug: 'mengapa-energi-terbarukan'
  },
  {
    id: 4,
    title: 'Data dan Transaksi Terganggu',
    excerpt: 'Solusi untuk menjaga data dan transaksi tetap aman...',
    image: '/images/artikel-4.jpg',
    category: 'tips-saran',
    author: 'Admin',
    date: '8 Januari 2024',
    slug: 'data-transaksi-aman'
  },
];

export function ArtikelGrid() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredArticles = activeCategory === 'all'
    ? articles
    : articles.filter(article => article.category === activeCategory);

  return (
    <section className="py-16 md:py-24 px-4 max-w-7xl mx-auto">
      {/* Categories */}
      <ScrollReveal>
        <div className="flex flex-wrap gap-3 justify-center mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-2 rounded-full font-semibold transition-all ${
                activeCategory === category.id
                  ? 'bg-prolink-blue text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>
      </ScrollReveal>

      {/* Articles Grid */}
      <div className="grid md:grid-cols-2 gap-8">
        {filteredArticles.map((article, index) => (
          <ScrollReveal key={article.id} delay={index * 0.1}>
            <Link href={`/artikel/${article.slug}`}>
              <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-all hover:-translate-y-2 cursor-pointer group">
                <div className="relative h-64 w-full overflow-hidden">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                    <div className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      <span>{article.author}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{article.date}</span>
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-prolink-blue transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-gray-700 line-clamp-2">
                    {article.excerpt}
                  </p>
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <span className="text-prolink-blue font-semibold hover:underline">
                      Lihat Detail →
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          </ScrollReveal>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center gap-2 mt-12">
        {[1, 2, 3, 4, 5].map((page) => (
          <button
            key={page}
            className={`w-10 h-10 rounded-full font-semibold transition-all ${
              page === 1
                ? 'bg-prolink-blue text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {page}
          </button>
        ))}
      </div>
    </section>
  );
}
