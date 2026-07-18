import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Admin Prolink Indonesia',
  description: 'Admin CMS Panel for Prolink Indonesia',
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className="bg-gray-50">
        {children}
      </body>
    </html>
  );
}
