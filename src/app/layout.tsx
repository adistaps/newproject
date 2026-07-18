import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Prolink Indonesia - Solusi Daya dan Energi Terpercaya',
  description: 'Solusi energi inovatif dan terpercaya untuk kebutuhan backup power, renewable energy, dan water desalination di Indonesia.',
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
    userScalable: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className="bg-white text-gray-900">
        {children}
      </body>
    </html>
  );
}
