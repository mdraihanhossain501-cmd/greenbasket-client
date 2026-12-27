import HeroSlider from '@/components/home/HeroSlider';
import CategoriesSection from '@/components/home/CategoriesSection';
import FeaturedSection from '@/components/home/FeaturedSection';
import OffersSection from '@/components/home/OffersSection';
import WhyChoose from '@/components/home/WhyChoose';
import HowItWorks from '@/components/home/HowItWorks';
import StoresSection from '@/components/home/StoresSection';
import FaqSection from '@/components/home/FaqSection';
import CtaBanner from '@/components/home/CtaBanner';

export default function Home() {
  return (
    <>
      <HeroSlider />
      <CategoriesSection />
      <FeaturedSection />
      <OffersSection />
      <WhyChoose />
      <HowItWorks />
      <StoresSection />
      <FaqSection />
      <CtaBanner />
    </>
  );
}
