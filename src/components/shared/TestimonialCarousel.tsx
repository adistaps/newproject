'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';
import type { Testimonial } from '@/lib/types';

interface TestimonialCarouselProps {
  testimonials: Testimonial[];
  title?: string;
  showTitle?: boolean;
}

/**
 * TestimonialCarousel - Carousel component showcasing customer testimonials
 */
export function TestimonialCarousel({
  testimonials,
  title = 'Apa Kata Pelanggan Kami',
  showTitle = true,
}: TestimonialCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  if (testimonials.length === 0) return null;

  const visibleTestimonials = [
    testimonials[currentIndex],
    testimonials[(currentIndex + 1) % testimonials.length],
    testimonials[(currentIndex + 2) % testimonials.length],
  ];

  return (
    <section className="py-12 md:py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12">
        {showTitle && (
          <ScrollReveal className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4">{title}</h2>
            <p className="text-gray-600 text-base md:text-lg">
              Kepercayaan pelanggan adalah prioritas utama kami
            </p>
          </ScrollReveal>
        )}

        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-4 lg:gap-6">
            {visibleTestimonials.map((testimonial, idx) => (
              <div
                key={`${testimonial.id}-${idx}`}
                className="bg-gray-50 rounded-lg p-6 md:p-5 lg:p-6 hover:shadow-lg transition-shadow"
              >
                <div className="text-yellow-400 mb-4 text-xl">★★★★★</div>
                <p className="text-gray-700 text-sm md:text-base leading-relaxed mb-6 italic">
                  &quot;{testimonial.quote}&quot;
                </p>
                <div className="flex items-center gap-4">
                  {testimonial.photoUrl && (
                    <div className="relative w-12 h-12 rounded-full overflow-hidden bg-gray-200 flex-shrink-0">
                      <Image
                        src={testimonial.photoUrl}
                        alt={testimonial.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                  )}
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <p className="text-xs md:text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Buttons */}
          {testimonials.length > 3 && (
            <>
              <button
                onClick={goToPrevious}
                className="absolute -left-4 md:-left-6 top-1/2 -translate-y-1/2 z-10 bg-prolink-blue hover:bg-blue-900 text-white p-2 rounded-full transition-colors"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={goToNext}
                className="absolute -right-4 md:-right-6 top-1/2 -translate-y-1/2 z-10 bg-prolink-blue hover:bg-blue-900 text-white p-2 rounded-full transition-colors"
                aria-label="Next testimonial"
              >
                <ChevronRight size={20} />
              </button>
            </>
          )}
        </div>

        {/* Indicators */}
        {testimonials.length > 3 && (
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`w-2 h-2 rounded-full transition-all ${
                  idx === currentIndex ? 'bg-prolink-blue w-6' : 'bg-gray-300'
                }`}
                aria-label={`Go to testimonial ${idx + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
