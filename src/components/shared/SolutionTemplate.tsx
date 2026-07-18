'use client';

import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { ScrollReveal } from './ScrollReveal';

interface SolutionTemplateProps {
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  sections: ReactNode;
}

export function SolutionTemplate({
  heroTitle,
  heroSubtitle,
  heroImage,
  sections,
}: SolutionTemplateProps) {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative w-full h-[400px] md:h-[500px] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-prolink-navy/80 to-prolink-blue/80">
          <Image
            src={heroImage}
            alt={heroTitle}
            fill
            className="object-cover mix-blend-overlay"
            priority
          />
        </div>

        <div className="relative h-full flex items-center justify-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center text-white max-w-3xl"
          >
            <h1 className="text-4xl md:text-5xl font-bold font-aptos mb-4">
              {heroTitle}
            </h1>
            <p className="text-lg md:text-xl text-gray-200">
              {heroSubtitle}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content Sections */}
      {sections}
    </main>
  );
}
