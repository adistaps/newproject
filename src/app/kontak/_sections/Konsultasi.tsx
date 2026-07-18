'use client';

import { ScrollReveal } from '@/components/shared/ScrollReveal';
import { ConnectForm } from '@/components/shared/ConnectForm';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

export function Konsultasi() {
  const contactInfo = [
    {
      icon: MapPin,
      title: 'Alamat',
      details: [
        'JL Ciliwung Raya No 75, RT 01/RW 01',
        'Kebon Kacang, Jakarta'
      ],
    },
    {
      icon: Phone,
      title: 'Telepon',
      details: ['(62-21) 654-8008', '+62 812 888 9888'],
    },
    {
      icon: Mail,
      title: 'Email',
      details: ['sales@prolink.co.id'],
    },
    {
      icon: Clock,
      title: 'Jam Operasional',
      details: ['Mon - Fri : 08AM - 05PM'],
    },
  ];

  return (
    <section className="py-16 md:py-24 px-4 max-w-7xl mx-auto">
      <div className="grid md:grid-cols-2 gap-12">
        {/* Form */}
        <ScrollReveal>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              Konsultasikan Kebutuhan Anda!
            </h2>
            <p className="text-gray-700 mb-8">
              Isi form berikut untuk mendapatkan informasi lengkap Prolink yang sesuai dengan kebutuhan Anda
            </p>
            <ConnectForm />
          </div>
        </ScrollReveal>

        {/* Contact Info */}
        <ScrollReveal delay={0.2}>
          <div className="space-y-8">
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              return (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-prolink-blue/10 rounded-full flex items-center justify-center">
                    <Icon className="w-6 h-6 text-prolink-blue" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">{info.title}</h3>
                    {info.details.map((detail, i) => (
                      <p key={i} className="text-gray-700">
                        {detail}
                      </p>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
