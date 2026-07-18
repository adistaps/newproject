'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { ScrollReveal, ScrollRevealStagger, ScrollRevealItem } from '@/components/shared/ScrollReveal';

interface Solution {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  link: string;
}

interface SolusiKebutuhanProps {
  solutions: Solution[];
}

/**
 * SolusiKebutuhan - 3-column solutions showcase
 */
export function SolusiKebutuhan({ solutions }: SolusiKebutuhanProps) {
  return (
    <section className="py-12 md:py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12">
        <ScrollReveal className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4">
            Solusi Daya dan Energi untuk Berbagai Kebutuhan
          </h2>
          <p className="text-gray-600 text-base md:text-lg">
            Temukan solusi tepat untuk bisnis Anda dari portfolio lengkap kami
          </p>
        </ScrollReveal>

        <ScrollRevealStagger className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {solutions.map((solution) => (
            <ScrollRevealItem key={solution.id}>
              <Link href={solution.link}>
                <div className="group h-full flex flex-col rounded-lg overflow-hidden bg-white border border-gray-200 hover:border-prolink-blue hover:shadow-xl transition-all duration-300">
                  {/* Image */}
                  <div className="relative w-full h-48 md:h-56 overflow-hidden bg-gray-100">
                    <Image
                      src={solution.imageUrl}
                      alt={solution.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  {/* Content */}
                  <div className="flex-1 p-6 flex flex-col">
                    <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2 group-hover:text-prolink-blue transition-colors">
                      {solution.title}
                    </h3>
                    <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-4 flex-1">
                      {solution.description}
                    </p>
                    <div className="flex items-center text-prolink-blue font-semibold group-hover:gap-2 transition-all">
                      <span>Pelajari Lebih Lanjut</span>
                      <ArrowRight size={20} className="ml-2" />
                    </div>
                  </div>
                </div>
              </Link>
            </ScrollRevealItem>
          ))}
        </ScrollRevealStagger>
      </div>
    </section>
  );
}
