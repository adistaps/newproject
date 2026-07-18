'use client';

import Link from 'next/link';
import Image from 'next/image';
import { formatDate } from '@/lib/utils';
import { ScrollReveal, ScrollRevealStagger, ScrollRevealItem } from '@/components/shared/ScrollReveal';
import type { Article } from '@/lib/types';

interface ArtikelTerbaruProps {
  articles: Article[];
}

/**
 * ArtikelTerbaru - 3-column latest articles showcase
 */
export function ArtikelTerbaru({ articles }: ArtikelTerbaruProps) {
  return (
    <section className="py-12 md:py-16 lg:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12">
        <ScrollReveal className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4">
            Insight dan Artikel Terbaru
          </h2>
          <p className="text-gray-600 text-base md:text-lg">
            Baca tips, berita, dan pengetahuan terkini tentang industri energi
          </p>
        </ScrollReveal>

        <ScrollRevealStagger className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {articles.map((article) => (
            <ScrollRevealItem key={article.id}>
              <Link href={`/artikel/${article.slug}`}>
                <div className="group h-full flex flex-col rounded-lg overflow-hidden bg-white hover:shadow-lg transition-shadow duration-300">
                  {/* Cover Image */}
                  {article.coverImageUrl && (
                    <div className="relative w-full h-48 md:h-56 overflow-hidden bg-gray-100">
                      <Image
                        src={article.coverImageUrl}
                        alt={article.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  )}

                  {/* Content */}
                  <div className="flex-1 p-6 flex flex-col">
                    <div className="flex items-center gap-3 mb-3 text-sm text-gray-500">
                      <span>{article.authorName}</span>
                      <span>•</span>
                      <span>{formatDate(article.publishedAt || article.createdAt)}</span>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-prolink-blue transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3 flex-1">
                      {article.excerpt || article.content}
                    </p>
                    <button className="text-prolink-blue font-semibold hover:underline text-sm">
                      Lihat Detail →
                    </button>
                  </div>
                </div>
              </Link>
            </ScrollRevealItem>
          ))}
        </ScrollRevealStagger>

        <ScrollReveal className="text-center mt-12">
          <Link href="/artikel">
            <button className="inline-flex items-center justify-center px-8 py-3 bg-prolink-blue hover:bg-blue-900 text-white font-semibold rounded-lg transition-colors">
              Lihat Semua Artikel
            </button>
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
