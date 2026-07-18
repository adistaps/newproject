'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Home, Package, Zap, FileText, MessageSquare, Users, Image, Briefcase, Mail, LogOut } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';

export function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const supabase = createClient();

  const menuItems = [
    { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/admin/homepage', label: 'Homepage', icon: Home },
    { href: '/admin/solusi', label: 'Solusi', icon: Zap },
    { href: '/admin/produk-cards', label: 'Product Cards', icon: Package },
    { href: '/admin/artikel', label: 'Artikel', icon: FileText },
    { href: '/admin/testimoni', label: 'Testimoni', icon: MessageSquare },
    { href: '/admin/klien', label: 'Logo Klien', icon: Users },
    { href: '/admin/portofolio', label: 'Portofolio', icon: Image },
    { href: '/admin/leads', label: 'Leads', icon: Mail },
  ];

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/');

  async function handleLogout() {
    await supabase.auth.signOut();
    router.push('/admin/login');
    router.refresh();
  }

  return (
    <aside className="w-64 bg-gray-900 text-white min-h-screen p-6">
      <Link href="/admin/dashboard" className="flex items-center gap-2 mb-8">
        <Zap className="w-6 h-6 text-blue-400" />
        <span className="font-bold text-lg">Prolink Admin</span>
      </Link>

      <nav className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-2 rounded-lg transition ${
                active
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-300 hover:bg-gray-800'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <button
        onClick={handleLogout}
        className="flex items-center gap-3 px-4 py-2 rounded-lg text-gray-300 hover:bg-gray-800 mt-8 w-full transition"
      >
        <LogOut className="w-5 h-5" />
        <span>Logout</span>
      </button>
    </aside>
  );
}
