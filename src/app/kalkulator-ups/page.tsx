import { Metadata } from 'next';
import { ScrollReveal } from '@/components/shared/ScrollReveal';
import { BrandLogoStrip } from '@/components/shared/BrandLogoStrip';
import { ConnectForm } from '@/components/shared/ConnectForm';

export const metadata: Metadata = {
  title: 'Kalkulator UPS | Prolink Indonesia',
  description: 'Hitung kebutuhan UPS Anda dengan kalkulator interaktif dari Prolink',
};

export default function KalkulatorUpsPage() {
  return (
    <main>
      <section className="relative w-full h-[300px] md:h-[400px] overflow-hidden bg-gradient-to-r from-prolink-navy to-prolink-blue flex items-center justify-center">
        <div className="text-center text-white px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Kalkulator UPS Prolink</h1>
          <p className="text-lg text-blue-100">Hitung kapasitas UPS yang tepat untuk kebutuhan Anda</p>
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 max-w-4xl mx-auto">
        <ScrollReveal>
          <div className="bg-white rounded-lg shadow-lg p-8 md:p-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">
              Tentukan Kebutuhan UPS Anda
            </h2>

            <form className="space-y-8">
              {/* Device Selection */}
              <div>
                <label className="block text-gray-900 font-semibold mb-4">
                  1. Pilih Perangkat Elektronik
                </label>
                <div className="space-y-2 bg-gray-50 p-6 rounded-lg">
                  {[
                    { name: 'Computer Desktop', power: 300, checked: false },
                    { name: 'Laptop', power: 65, checked: false },
                    { name: 'Monitor 21"', power: 30, checked: false },
                    { name: 'Printer Laser', power: 500, checked: false },
                    { name: 'Router WiFi', power: 10, checked: false },
                  ].map((device, idx) => (
                    <label key={idx} className="flex items-center gap-3 cursor-pointer hover:bg-white p-2 rounded">
                      <input type="checkbox" className="w-5 h-5" />
                      <span className="text-gray-700">{device.name}</span>
                      <span className="ml-auto text-prolink-blue font-semibold">{device.power}W</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Runtime Selection */}
              <div>
                <label className="block text-gray-900 font-semibold mb-4">
                  2. Durasi Backup yang Diinginkan
                </label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {[15, 30, 60, 120].map((min) => (
                    <button
                      key={min}
                      type="button"
                      className="p-3 border-2 border-gray-200 rounded-lg hover:border-prolink-blue hover:bg-blue-50 transition-all"
                    >
                      {min} menit
                    </button>
                  ))}
                </div>
              </div>

              {/* Safety Margin */}
              <div>
                <label className="block text-gray-900 font-semibold mb-4">
                  3. Faktor Keamanan (Rekomendasi: 1.25)
                </label>
                <input
                  type="range"
                  min="1"
                  max="2"
                  step="0.05"
                  defaultValue="1.25"
                  className="w-full h-2 bg-gray-200 rounded-lg"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-prolink-blue text-white py-4 rounded-lg font-bold text-lg hover:bg-blue-700 transition-colors"
              >
                Hitung Kebutuhan UPS
              </button>
            </form>

            {/* Result Placeholder */}
            <div className="mt-12 pt-12 border-t-2 border-gray-200">
              <ScrollReveal>
                <div className="bg-blue-50 p-8 rounded-lg border-l-4 border-prolink-blue">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">
                    Hasil Perhitungan:
                  </h3>
                  <p className="text-gray-700 mb-2">
                    <span className="font-semibold">Total Power:</span> 0 VA
                  </p>
                  <p className="text-gray-700 mb-4">
                    <span className="font-semibold">Kapasitas UPS yang Direkomendasikan:</span> 0 kVA
                  </p>
                  <p className="text-sm text-gray-600">
                    Silakan pilih perangkat dan pengaturan di atas untuk melihat hasil perhitungan
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </ScrollReveal>
      </section>

      <BrandLogoStrip />
      <ConnectForm />
    </main>
  );
}
