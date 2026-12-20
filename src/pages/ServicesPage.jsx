import Navbar from "../components/Navbar";
import ServicesHero from "../components/ServicesHero";
import { DOCUMENT_TITLES, useDocumentTitle } from "../useDocumentTitle";
import RideSection from "../components/RideSection";
import DeliverySection from "../components/DeliverySection";
import SupportSection from "../components/SupportSection";
import CTASection from "../components/CTASection";
import Footer from "../components/Footer";

export default function ServicesPage() {
  useDocumentTitle(DOCUMENT_TITLES.services);

  return (
    <div className="min-h-screen bg-brand-bg">
      <Navbar />
      <main id="main-content">
      <ServicesHero />
      <RideSection />
      <DeliverySection />
      <SupportSection />
      <CTASection variant="services" />
      </main>
      <Footer variant="home" />
    </div>
  );
}
