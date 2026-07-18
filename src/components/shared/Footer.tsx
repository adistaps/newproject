'use client';

import Link from 'next/link';
import { Facebook, Share2, Linkedin, Camera, MapPin, Phone, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 py-16 md:py-24">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-prolink-blue to-prolink-purple rounded-lg flex items-center justify-center text-white font-bold">
                P
              </div>
              <h3 className="text-xl font-bold text-white">Prolink</h3>
            </div>
            <p className="text-sm text-gray-400 mb-4">
              Solusi energi dan teknologi terdepan untuk masa depan berkelanjutan
            </p>
            <div className="flex gap-3">
              {[
                { icon: Facebook, href: '#' },
                { icon: Share2, href: '#' },
                { icon: Linkedin, href: '#' },
                { icon: Camera, href: '#' },
              ].map((social, idx) => {
                const Icon = social.icon;
                return (
                  <a
                    key={idx}
                    href={social.href}
                    className="w-10 h-10 bg-gray-800 hover:bg-prolink-blue rounded-full flex items-center justify-center transition-colors"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-white font-bold mb-4">Produk</h4>
            <ul className="space-y-2 text-sm">
              {[
                { label: 'UPS Online', href: '/solusi/power-solution/ups-online' },
                { label: 'Stabilizer', href: '/solusi/power-solution/stabilizer' },
                { label: 'EV Charger', href: '/solusi/renewable-energy/ev-charger/ac' },
                { label: 'Hybrid Inverter', href: '/solusi/renewable-energy/hybrid-inverter' },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="hover:text-prolink-blue transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-bold mb-4">Perusahaan</h4>
            <ul className="space-y-2 text-sm">
              {[
                { label: 'Tentang Kami', href: '/tentang-kami' },
                { label: 'Artikel', href: '/artikel' },
                { label: 'Menjadi Mitra', href: '/menjadi-mitra' },
                { label: 'Kontak', href: '/kontak' },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="hover:text-prolink-blue transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-4">Hubungi Kami</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="w-5 h-5 text-prolink-blue flex-shrink-0 mt-0.5" />
                <span>JL Ciliwung Raya No 75, Kebon Kacang, Jakarta</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-5 h-5 text-prolink-blue flex-shrink-0" />
                <a href="tel:+622165480008" className="hover:text-prolink-blue transition-colors">
                  (62-21) 654-8008
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-5 h-5 text-prolink-blue flex-shrink-0" />
                <a href="mailto:sales@prolink.co.id" className="hover:text-prolink-blue transition-colors">
                  sales@prolink.co.id
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 pt-8">
          <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-400">
            <div>
              <p>&copy; 2024 Prolink Indonesia. Hak Cipta Dilindungi.</p>
            </div>
            <div className="md:text-right space-x-4">
              <Link href="#" className="hover:text-prolink-blue transition-colors">
                Kebijakan Privasi
              </Link>
              <span>|</span>
              <Link href="#" className="hover:text-prolink-blue transition-colors">
                Syarat & Ketentuan
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
