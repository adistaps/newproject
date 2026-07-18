'use client';

import Image from 'next/image';
import { ScrollReveal } from '@/components/shared/ScrollReveal';

export function TechNotInnovation() {
  return (
    <section className="py-16 md:py-24 px-4 max-w-7xl mx-auto">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        {/* Image */}
        <ScrollReveal>
          <div className="relative h-96 w-full">
            <Image
              src="/images/tech-innovation.jpg"
              alt="Technology Innovation"
              fill
              className="object-cover rounded-lg shadow-lg"
            />
          </div>
        </ScrollReveal>

        {/* Content */}
        <ScrollReveal delay={0.2}>
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Kami tidak hanya menghadirkan inovasi teknologi
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Lebih dari sekadar produk, kami menyediakan solusi holistik yang mengintegrasikan teknologi terdepan dengan dukungan purna jual terbaik untuk memaksimalkan nilai investasi Anda
            </p>
            
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-prolink-blue/20 rounded-full flex items-center justify-center">
                  <span className="text-prolink-blue font-bold text-lg">1</span>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Dukungan 24/7</h4>
                  <p className="text-gray-700">Tim support profesional siap membantu kapan pun Anda membutuhkan</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-prolink-blue/20 rounded-full flex items-center justify-center">
                  <span className="text-prolink-blue font-bold text-lg">2</span>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Customization</h4>
                  <p className="text-gray-700">Solusi disesuaikan dengan kebutuhan spesifik bisnis Anda</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-prolink-blue/20 rounded-full flex items-center justify-center">
                  <span className="text-prolink-blue font-bold text-lg">3</span>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Garansi Extended</h4>
                  <p className="text-gray-700">Perlindungan investasi Anda dengan garansi komprehensif</p>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
