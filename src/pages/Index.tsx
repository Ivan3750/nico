import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import OffersSection from "@/components/OffersSection";
import MenuSection from "@/components/MenuSection";
import WhySection from "@/components/WhySection";
import ReviewsSection from "@/components/ReviewsSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import LocationSection from "@/components/LocationSection";
import OrderSection from "@/components/OrderSection";
import FooterSection from "@/components/FooterSection";

const Index = () => {
  return (
    <>
      <Navbar />
      <HeroSection />
      <WhySection />
{/*       <OffersSection />
 */}      <MenuSection />
      <HowItWorksSection />
      <ReviewsSection />
      <LocationSection />
{/*       <OrderSection />
 */}      <FooterSection />
    </>
  );
};

export default Index;
