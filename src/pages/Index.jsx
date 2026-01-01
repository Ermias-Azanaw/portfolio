import Navigation from "../Components/Navigation";
import HeroSection from "../Components/HeroSection";
import AboutSection from "../Components/AboutSection";
import PortfolioSection from "../Components/PortofolioSection";
import ServicesSection from "../Components/ServicesSection";
import ClientsSection from "../Components/ClientsSection";
import ContactSection from "../Components/ContactSection";
import Footer from "../Components/Footer";

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <PortfolioSection />
      <ServicesSection />
      <ClientsSection />
      <ContactSection />
      <Footer />
    </main>
  );
};

export default Index;
