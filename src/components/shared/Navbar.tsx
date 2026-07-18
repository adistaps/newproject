'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const menuItems = [
    { label: 'Beranda', href: '/' },
    { label: 'Tentang Kami', href: '/tentang-kami' },
    {
      label: 'Solusi',
      submenu: [
        { label: 'UPS Line Interactive', href: '/solusi/power-solution/ups-line-interactive' },
        { label: 'Stabilizer', href: '/solusi/power-solution/stabilizer' },
        { label: 'UPS Online', href: '/solusi/power-solution/ups-online' },
        { label: 'EV Charger AC', href: '/solusi/renewable-energy/ev-charger/ac' },
        { label: 'EV Charger DC', href: '/solusi/renewable-energy/ev-charger/dc' },
        { label: 'Hybrid Inverter', href: '/solusi/renewable-energy/hybrid-inverter' },
        { label: 'Nusa Tirta Water', href: '/solusi/water-desalination-solution/nusa-tirta-water' },
      ]
    },
    { label: 'Artikel', href: '/artikel' },
    { label: 'Kalkulator UPS', href: '/kalkulator-ups' },
    { label: 'Menjadi Mitra', href: '/menjadi-mitra' },
    { label: 'Kontak', href: '/kontak' },
  ];

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-r from-prolink-blue to-prolink-purple rounded-lg flex items-center justify-center text-white font-bold text-lg">
              P
            </div>
            <span className="text-xl font-bold text-prolink-navy hidden sm:block">
              Prolink
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-1">
            {menuItems.map((item) => (
              <div key={item.label} className="relative group">
                <Link
                  href={item.href || '#'}
                  className="px-3 py-2 text-gray-700 hover:text-prolink-blue transition-colors flex items-center gap-1"
                >
                  {item.label}
                  {'submenu' in item && <ChevronDown className="w-4 h-4" />}
                </Link>

                {/* Dropdown Menu */}
                {'submenu' in item && (
                  <div className="absolute hidden group-hover:block left-0 mt-0 w-48 bg-white shadow-lg rounded-lg py-2 z-50">
                    {item.submenu?.map((subitem) => (
                      <Link
                        key={subitem.label}
                        href={subitem.href}
                        className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-prolink-blue transition-colors text-sm"
                      >
                        {subitem.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            {isOpen ? (
              <X className="w-6 h-6 text-gray-700" />
            ) : (
              <Menu className="w-6 h-6 text-gray-700" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            {menuItems.map((item) => (
              <div key={item.label}>
                <button
                  onClick={() => setOpenDropdown(openDropdown === item.label ? null : item.label)}
                  className="w-full text-left px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-prolink-blue transition-colors flex items-center justify-between"
                >
                  {item.label}
                  {'submenu' in item && (
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        openDropdown === item.label ? 'rotate-180' : ''
                      }`}
                    />
                  )}
                </button>

                {/* Mobile Submenu */}
                {'submenu' in item && openDropdown === item.label && (
                  <div className="pl-4 space-y-1">
                    {item.submenu?.map((subitem) => (
                      <Link
                        key={subitem.label}
                        href={subitem.href}
                        onClick={() => setIsOpen(false)}
                        className="block px-4 py-2 text-sm text-gray-600 hover:text-prolink-blue transition-colors"
                      >
                        {subitem.label}
                      </Link>
                    ))}
                  </div>
                )}

                {!('submenu' in item) && (
                  <Link
                    href={item.href || '#'}
                    onClick={() => setIsOpen(false)}
                    className="block px-4 py-2 text-gray-700 hover:text-prolink-blue transition-colors"
                  />
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
