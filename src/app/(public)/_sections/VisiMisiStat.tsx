'use client';

import { ScrollReveal, ScrollRevealStagger, ScrollRevealItem } from '@/components/shared/ScrollReveal';
import type { StatCounter } from '@/lib/types';

interface VisiMisiStatProps {
  visi: string;
  misi: string;
  stats: StatCounter[];
}

/**
 * VisiMisiStat - Vision, mission, and statistics section with circular stat displays
 */
export function VisiMisiStat({ visi, misi, stats }: VisiMisiStatProps) {
  return (
    <section className="py-12 md:py-16 lg:py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12">
        {/* Vision & Mission */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mb-16">
          <ScrollReveal>
            <div className="bg-prolink-blue text-white p-8 rounded-lg">
              <h3 className="text-2xl font-bold mb-4">Visi Kami</h3>
              <p className="text-lg leading-relaxed opacity-90">{visi}</p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div className="bg-prolink-green text-white p-8 rounded-lg">
              <h3 className="text-2xl font-bold mb-4">Misi Kami</h3>
              <p className="text-lg leading-relaxed opacity-90">{misi}</p>
            </div>
          </ScrollReveal>
        </div>

        {/* Statistics */}
        <ScrollReveal className="mb-4">
          <h3 className="text-center text-xs md:text-sm font-semibold uppercase tracking-wide text-gray-600 mb-12">
            Pencapaian Global Kami
          </h3>
        </ScrollReveal>

        <ScrollRevealStagger className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 lg:gap-8">
          {stats.map((stat, idx) => (
            <ScrollRevealItem key={stat.id} className="flex flex-col items-center">
              <div className="relative w-32 h-32 md:w-28 md:h-28 lg:w-32 lg:h-32 mb-6 rounded-full bg-gradient-to-br from-prolink-blue to-prolink-green flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow">
                <div className="text-center">
                  <div className="text-4xl md:text-3xl lg:text-4xl font-bold text-white">
                    {stat.value}
                  </div>
                  <div className="text-sm text-white/90 mt-1">{stat.label}</div>
                </div>
              </div>
            </ScrollRevealItem>
          ))}
        </ScrollRevealStagger>
      </div>
    </section>
  );
}
