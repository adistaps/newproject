'use client';

import { ScrollReveal } from '@/components/shared/ScrollReveal';

export function MapSection() {
  return (
    <section className="py-16 md:py-24 px-4">
      <ScrollReveal>
        <div className="w-full h-96 rounded-lg overflow-hidden shadow-lg">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.521260322635!2d106.8235!3d-6.1728!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3e945e34567%3A0x500ebed3eb1f670!2sProlink%20Indonesia!5e0!3m2!1sid!2sid!4v1234567890"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </ScrollReveal>
    </section>
  );
}
