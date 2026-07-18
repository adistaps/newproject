'use client';

import Image from 'next/image';
import { ScrollReveal, ScrollRevealStagger, ScrollRevealItem } from '@/components/shared/ScrollReveal';

interface WhyChooseUsItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
}

interface WhyChooseUsProps {
  items: WhyChooseUsItem[];
}

/**
 * WhyChooseUs - 3-column grid showcasing why customers should choose Prolink
 */
export function WhyChooseUs({ items }: WhyChooseUsProps) {
  return (
    <section className="py-12 md:py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12">
        <ScrollReveal>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-center mb-4">
            Mengapa Ribuan Pelanggan Memilih Prolink?
          </h2>
          <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">
            Dengan pengalaman lebih dari 30 tahun, kami memahami kebutuhan bisnis Anda
          </p>
        </ScrollReveal>

        <ScrollRevealStagger className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 lg:gap-8">
          {items.map((item) => (
            <ScrollRevealItem key={item.id} className="flex flex-col">
              <div className="relative w-full h-48 md:h-40 lg:h-48 mb-4 rounded-lg overflow-hidden bg-gray-100">
                <Image
                  src={item.imageUrl}
                  alt={item.title}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                {item.description}
              </p>
            </ScrollRevealItem>
          ))}
        </ScrollRevealStagger>
      </div>
    </section>
  );
}
