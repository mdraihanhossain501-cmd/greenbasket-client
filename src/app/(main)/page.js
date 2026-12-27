import HeroSlider from '@/components/home/HeroSlider';
import TrustBar from '@/components/home/TrustBar';
import CategoriesSection from '@/components/home/CategoriesSection';
import FeaturedSection from '@/components/home/FeaturedSection';
import OffersSection from '@/components/home/OffersSection';
import StatsSection from '@/components/home/StatsSection';
import WhyChoose from '@/components/home/WhyChoose';
import HowItWorks from '@/components/home/HowItWorks';
import StoresSection from '@/components/home/StoresSection';
import SellerCta from '@/components/home/SellerCta';
import FaqSection from '@/components/home/FaqSection';
import CtaBanner from '@/components/home/CtaBanner';

export default function Home() {
  return (
    <>
      <HeroSlider />
      <TrustBar />
      <CategoriesSection />
      <FeaturedSection />
      <OffersSection />
      <StatsSection />
      <WhyChoose />
      <HowItWorks />
      <StoresSection />
      <SellerCta />
      <FaqSection />
      <CtaBanner />
    </>
  );
}
