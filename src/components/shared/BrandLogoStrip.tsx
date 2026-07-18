'use client';

import Image from 'next/image';
import { ScrollReveal } from './ScrollReveal';
import type { ClientLogo } from '@/lib/types';

interface BrandLogoStripProps {
  logos: ClientLogo[];
  title?: string;
  subtitle?: string;
}

/**
 * BrandLogoStrip - Horizontal strip of client logos
 */
export function BrandLogoStrip({
  logos,
  title = 'Dipercaya oleh 1000+ Perusahaan',
  subtitle,
}: BrandLogoStripProps) {
  if (logos.length === 0) return null;

  return (
    <section className="py-12 md:py-16 lg:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12">
        <ScrollReveal className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-2">{title}</h2>
          {subtitle && <p className="text-gray-600 text-base md:text-lg">{subtitle}</p>}
        </ScrollReveal>

        <div className="flex justify-center items-center overflow-x-auto gap-8 md:gap-12 pb-4">
          {logos.map((logo) => (
            <div
              key={logo.id}
              className="flex-shrink-0 h-16 md:h-20 relative opacity-70 hover:opacity-100 transition-opacity"
            >
              <Image
                src={logo.imageUrl}
                alt={logo.name || 'Partner logo'}
                fill
                className="object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
