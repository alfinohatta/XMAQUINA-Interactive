import HomeSection from '@/components/sections/home';
import AboutSection from '@/components/sections/about';
import ServicesSection from '@/components/sections/services';
import CollectionsSection from '@/components/sections/collections';
import PricingSection from '@/components/sections/pricing';
import TestimonialsSection from '@/components/sections/testimonials';
import PartnersSection from '@/components/sections/partners';
import EventsSection from '@/components/sections/events';
import FaqSection from '@/components/sections/faq';
import CareersSection from '@/components/sections/careers';
import ContactSection from '@/components/sections/contact';
import StatsSection from '@/components/sections/stats';

export default function Home() {
  return (
    <>
      <HomeSection />
      <StatsSection />
      <AboutSection />
      <ServicesSection />
      <CollectionsSection />
      <PricingSection />
      <TestimonialsSection />
      <PartnersSection />
      <EventsSection />
      <FaqSection />
      <CareersSection />
      <ContactSection />
    </>
  );
}
