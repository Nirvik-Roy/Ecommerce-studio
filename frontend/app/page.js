import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import MarqueeBanner from "./components/MarqueeBanner/MarqueeBanner";
import CategorySection from "./components/CategorySection/CategorySection";
import FeaturedProducts from "./components/FeaturedProducts/FeaturedProducts";
import EditorialSection from "./components/EditorialSection/EditorialSection";
import BrandCollab from "./components/BrandCollab/BrandCollab";
import SaleSection from "./components/SaleSection/SaleSection";
import TestimonialSection from "./components/TestimonialSection/TestimonialSection";
import NewsletterSection from "./components/NewsletterSection/NewsletterSection";
import Footer from "./components/Footer/Footer";
import FloatingThemeButton from "./components/FloatingThemeButton/FloatingThemeButton";
export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <MarqueeBanner />
      <CategorySection />
      <FeaturedProducts />
      <EditorialSection />
      <BrandCollab />
      <SaleSection />
      <TestimonialSection />
      <NewsletterSection />
      <Footer />
      <FloatingThemeButton />
    </>
  );
}
