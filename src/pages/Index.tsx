import Layout from "@/components/layout/Layout";
import HeroSection from "@/components/home/HeroSection";
import MissionSection from "@/components/home/MissionSection";
import AudienceSection from "@/components/home/AudienceSection";
import FeaturedBookSection from "@/components/home/FeaturedBookSection";
import UpcomingBooksSection from "@/components/home/UpcomingBooksSection";
import FreeResourcesSection from "@/components/home/FreeResourcesSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <MissionSection />
      <AudienceSection />
      <FeaturedBookSection />
      <UpcomingBooksSection />
      <FreeResourcesSection />
      <TestimonialsSection />
    </Layout>
  );
};

export default Index;
