import { Metadata } from 'next';
import { ScrollReveal } from '@/components/shared/ScrollReveal';
import { BrandLogoStrip } from '@/components/shared/BrandLogoStrip';
import { ConnectForm } from '@/components/shared/ConnectForm';
import { CheckCircle, Users, Award, TrendingUp } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Menjadi Mitra | Prolink Indonesia',
  description: 'Bergabunglah dengan jaringan mitra Prolink dan tumbuh bersama',
};

export default function MenjadiMitraPage() {
  return (
    <main>
      <section className="relative w-full h-[300px] md:h-[400px] overflow-hidden bg-gradient-to-r from-prolink-navy to-prolink-blue flex items-center justify-center">
        <div className="text-center text-white px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Bergabunglah dengan Prolink</h1>
          <p className="text-lg text-blue-100">Mitra yang Terpercaya untuk Pertumbuhan Bersama</p>
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Mengapa Menjadi Mitra Prolink?
            </h2>
            <p className="text-gray-700 max-w-2xl mx-auto">
              Raih kesempatan bisnis yang menguntungkan dengan dukungan penuh dari Prolink
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: <TrendingUp className="w-8 h-8" />,
              title: 'Pertumbuhan Bisnis',
              desc: 'Akses pasar yang terus berkembang'
            },
            {
              icon: <Award className="w-8 h-8" />,
              title: 'Brand Terpercaya',
              desc: 'Dukungan brand Prolink yang established'
            },
            {
              icon: <Users className="w-8 h-8" />,
              title: 'Tim Support',
              desc: 'Tim marketing dan technical support'
            },
            {
              icon: <CheckCircle className="w-8 h-8" />,
              title: 'Margin Menarik',
              desc: 'Harga khusus untuk mitra resmi'
            },
          ].map((benefit, idx) => (
            <ScrollReveal key={idx} delay={idx * 0.1}>
              <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow text-center border-t-4 border-prolink-blue">
                <div className="text-prolink-blue mb-3 flex justify-center">
                  {benefit.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {benefit.title}
                </h3>
                <p className="text-gray-700 text-sm">
                  {benefit.desc}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Jenis Kemitraan
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Distributor',
                benefits: ['Harga grosir spesial', 'Territory eksklusif', 'Marketing support', 'Training produk']
              },
              {
                title: 'Reseller',
                benefits: ['Margin kompetitif', 'Stok produk', 'Marketing materials', 'Technical support']
              },
              {
                title: 'System Integrator',
                benefits: ['Customization support', 'Technical expertise', 'Project based pricing', 'On-site support']
              },
            ].map((type, idx) => (
              <ScrollReveal key={idx} delay={idx * 0.1}>
                <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-all">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">
                    {type.title}
                  </h3>
                  <ul className="space-y-3 mb-8">
                    {type.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-center gap-3 text-gray-700">
                        <CheckCircle className="w-5 h-5 text-prolink-green flex-shrink-0" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                  <button className="w-full bg-prolink-blue text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                    Pelajari Lebih Lanjut
                  </button>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="bg-prolink-blue text-white rounded-lg p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Siap Menjadi Mitra Prolink?
            </h2>
            <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
              Hubungi tim partnership kami untuk membahas peluang kerjasama yang sesuai dengan bisnis Anda
            </p>
            <button className="bg-white text-prolink-blue px-8 py-3 rounded-lg font-bold hover:bg-blue-50 transition-colors">
              Hubungi Kami
            </button>
          </div>
        </ScrollReveal>
      </section>

      <BrandLogoStrip />
      <ConnectForm />
    </main>
  );
}
