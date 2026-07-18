import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Calendar, User, ChevronLeft } from 'lucide-react';
import { ScrollReveal } from '@/components/shared/ScrollReveal';
import { ConnectForm } from '@/components/shared/ConnectForm';

export const metadata: Metadata = {
  title: 'Artikel Detail | Prolink Indonesia',
  description: 'Baca artikel lengkap dari Prolink Indonesia',
};

export default function ArtikelDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  // Mock article data - dalam production, ambil dari database
  const article = {
    title: 'Proses Manufaktur UPS Prolink TKDN',
    excerpt: 'Memahami proses produksi dalam negeri yang memenuhi standar internasional...',
    image: '/images/artikel-1.jpg',
    author: 'Admin',
    date: '15 Januari 2024',
    category: 'Berita',
    content: `
      <p>Prolink Indonesia bangga mempersembahkan sistem UPS dengan teknologi TKDN (Tingkat Kandungan Dalam Negeri) yang tinggi. Produk ini adalah hasil dari investasi besar dalam riset dan pengembangan selama bertahun-tahun.</p>

      <h3>Komitmen Terhadap Kualitas</h3>
      <p>Setiap unit produk UPS Prolink melalui proses quality control yang ketat untuk memastikan standar internasional. Kami menggunakan komponen berkualitas tinggi dan teknologi terkini dalam proses manufaktur.</p>

      <h3>Proses Produksi</h3>
      <p>Dari pemilihan bahan baku hingga assembly final, setiap tahap dimonitor dengan ketat. Tim engineering kami yang berpengalaman memastikan setiap produk memenuhi spesifikasi yang telah ditetapkan.</p>

      <h3>Sertifikasi dan Standar</h3>
      <p>Produk kami telah tersertifikasi oleh lembaga internasional terkemuka dan memenuhi berbagai standar industri. Kami terus meningkatkan proses produksi untuk memberikan produk terbaik kepada pelanggan.</p>
    `
  };

  const relatedArticles = [
    {
      title: 'Tips Merawat UPS Agar Tahan Lama',
      slug: 'tips-merawat-ups',
      image: '/images/artikel-5.jpg'
    },
    {
      title: 'Perbandingan UPS Online vs Offline',
      slug: 'perbandingan-ups-online-offline',
      image: '/images/artikel-6.jpg'
    },
    {
      title: 'Efisiensi Energi dengan Teknologi Terbaru',
      slug: 'efisiensi-energi-teknologi',
      image: '/images/artikel-7.jpg'
    },
  ];

  return (
    <main>
      {/* Back Button */}
      <div className="pt-6 px-4 max-w-4xl mx-auto">
        <Link href="/artikel" className="inline-flex items-center gap-2 text-prolink-blue hover:underline mb-8">
          <ChevronLeft className="w-5 h-5" />
          Kembali ke Artikel
        </Link>
      </div>

      {/* Article Header */}
      <article className="max-w-4xl mx-auto px-4 mb-16">
        <ScrollReveal>
          <div className="mb-8">
            <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
              <span className="inline-block bg-prolink-blue/10 text-prolink-blue px-3 py-1 rounded-full font-semibold">
                {article.category}
              </span>
              <div className="flex items-center gap-1">
                <User className="w-4 h-4" />
                <span>{article.author}</span>
              </div>
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                <span>{article.date}</span>
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              {article.title}
            </h1>
          </div>
        </ScrollReveal>

        {/* Article Image */}
        <ScrollReveal delay={0.1}>
          <div className="relative h-96 w-full rounded-lg overflow-hidden shadow-lg mb-12">
            <Image
              src={article.image}
              alt={article.title}
              fill
              className="object-cover"
              priority
            />
          </div>
        </ScrollReveal>

        {/* Article Content */}
        <ScrollReveal delay={0.2}>
          <div className="prose prose-lg max-w-none text-gray-700 space-y-6 mb-16">
            <p className="text-xl leading-relaxed">
              {article.excerpt}
            </p>
            <p className="leading-relaxed">
              Prolink Indonesia bangga mempersembahkan sistem UPS dengan teknologi TKDN (Tingkat Kandungan Dalam Negeri) yang tinggi. Produk ini adalah hasil dari investasi besar dalam riset dan pengembangan selama bertahun-tahun.
            </p>

            <h3 className="text-2xl font-bold text-gray-900 mt-8">Komitmen Terhadap Kualitas</h3>
            <p className="leading-relaxed">
              Setiap unit produk UPS Prolink melalui proses quality control yang ketat untuk memastikan standar internasional. Kami menggunakan komponen berkualitas tinggi dan teknologi terkini dalam proses manufaktur.
            </p>

            <h3 className="text-2xl font-bold text-gray-900 mt-8">Proses Produksi</h3>
            <p className="leading-relaxed">
              Dari pemilihan bahan baku hingga assembly final, setiap tahap dimonitor dengan ketat. Tim engineering kami yang berpengalaman memastikan setiap produk memenuhi spesifikasi yang telah ditetapkan.
            </p>

            <h3 className="text-2xl font-bold text-gray-900 mt-8">Sertifikasi dan Standar</h3>
            <p className="leading-relaxed">
              Produk kami telah tersertifikasi oleh lembaga internasional terkemuka dan memenuhi berbagai standar industri. Kami terus meningkatkan proses produksi untuk memberikan produk terbaik kepada pelanggan.
            </p>
          </div>
        </ScrollReveal>
      </article>

      {/* Related Articles */}
      <section className="py-16 md:py-24 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
              Artikel Terkait
            </h2>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-8">
            {relatedArticles.map((article, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <Link href={`/artikel/${article.slug}`}>
                  <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-all hover:-translate-y-2">
                    <div className="relative h-48 w-full">
                      <Image
                        src={article.image}
                        alt={article.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="text-lg font-bold text-gray-900 hover:text-prolink-blue transition-colors">
                        {article.title}
                      </h3>
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Form */}
      <ConnectForm />
    </main>
  );
}
