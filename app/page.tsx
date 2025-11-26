import HeroSlider from "./components/HeroSlider";
import LeadingProducts from "./components/LeadingProducts";
import AboutSection from "./components/AboutSection";
import StatsAndClients from "./components/StatsAndClients";
import Testimonials from "./components/Testimonials";
import ServiceTabs from "./components/ServiceTabs";
import BlogSection from "./components/BlogSection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <HeroSlider />
      <LeadingProducts />
      <AboutSection />
      <StatsAndClients />
      <Testimonials />
      <ServiceTabs />
      <BlogSection />
      <Footer />
    </main>
  );
}
