'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { ScrollReveal } from './ScrollReveal';

/**
 * ConnectForm - Contact/connection form component
 * Reusable across homepage and other pages
 */
export function ConnectForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    // TODO: Implement form submission to backend
    // For now, just simulate submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 5000);
    }, 1000);
  };

  return (
    <section className="py-12 md:py-16 lg:py-24 bg-gradient-to-b from-prolink-blue to-blue-900 text-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12">
        <ScrollReveal className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4">
            Mari Terhubung dengan Kami
          </h2>
          <p className="text-lg opacity-90">
            Kami siap membantu Anda menemukan solusi energi yang tepat
          </p>
        </ScrollReveal>

        <ScrollReveal>
          <div className="max-w-2xl mx-auto">
            {submitted ? (
              <div className="bg-green-500/20 border border-green-400 text-green-100 px-6 py-4 rounded-lg text-center">
                Terima kasih! Kami akan menghubungi Anda segera.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Nama Lengkap"
                  required
                  className="px-4 py-3 rounded-lg text-gray-900 placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                />
                <input
                  type="email"
                  placeholder="Email"
                  required
                  className="px-4 py-3 rounded-lg text-gray-900 placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                />
                <textarea
                  placeholder="Pesan Anda"
                  rows={4}
                  required
                  className="md:col-span-2 px-4 py-3 rounded-lg text-gray-900 placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-yellow-400 resize-none"
                />
                <div className="md:col-span-2">
                  <Button
                    type="submit"
                    variant="secondary"
                    size="lg"
                    isLoading={isSubmitting}
                    className="w-full"
                  >
                    Kirim Pesan
                  </Button>
                </div>
              </form>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
