import { getHomepageContent } from '@/lib/queries/homepage';
import { HeroSlider } from './_sections/HeroSlider';
import { WhyChooseUs } from './_sections/WhyChooseUs';
import { ProfilPerusahaan } from './_sections/ProfilPerusahaan';
import { Sertifikasi } from './_sections/Sertifikasi';
import { VisiMisiStat } from './_sections/VisiMisiStat';
import { SolusiKebutuhan } from './_sections/SolusiKebutuhan';
import { ArtikelTerbaru } from './_sections/ArtikelTerbaru';
import { TestimonialCarousel } from '@/components/shared/TestimonialCarousel';
import { BrandLogoStrip } from '@/components/shared/BrandLogoStrip';
import { ConnectForm } from '@/components/shared/ConnectForm';

/**
 * Homepage (Beranda) - Main landing page
 * Composition of all sections for the homepage
 */
export default async function HomePage() {
  const content = await getHomepageContent();

  return (
    <main className="overflow-x-hidden">
      {/* Hero Slider */}
      <HeroSlider slides={content.heroSlides} />

      {/* Why Choose Us */}
      <WhyChooseUs items={content.whyChooseUs} />

      {/* Company Profile */}
      <ProfilPerusahaan
        title={content.companyProfile.title}
        description={content.companyProfile.description}
        imageUrl={content.companyProfile.imageUrl}
      />

      {/* Certifications */}
      <Sertifikasi certifications={content.certifications} />

      {/* Vision, Mission & Statistics */}
      <VisiMisiStat
        visi={content.visiMisiStats.visi}
        misi={content.visiMisiStats.misi}
        stats={content.visiMisiStats.stats}
      />

      {/* Solutions */}
      <SolusiKebutuhan solutions={content.solutions} />

      {/* Latest Articles */}
      <ArtikelTerbaru articles={content.latestArticles} />

      {/* Testimonials */}
      <TestimonialCarousel testimonials={content.testimonials} />

      {/* Client Logos */}
      <BrandLogoStrip logos={content.clientLogos} />

      {/* Connect Form */}
      <ConnectForm />
    </main>
  );
}
