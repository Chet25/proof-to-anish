import HeroSlider from "./components/HeroSlider";
import LeadingProducts from "./components/LeadingProducts";
import AboutSection from "./components/AboutSection";
import StatsAndClients from "./components/StatsAndClients";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <HeroSlider />
      <LeadingProducts />
      <AboutSection />
      <StatsAndClients />
    </main>
  );
}
