import Header from "../compounts/Header";
import Footer from "../compounts/Footer";
import InnerPageBanner from "../compounts/InnerPageBanner";
import TravelingForSurgerySection from "../compounts/TravelingForSurgerySection";
import ContactCTASection from "../compounts/ContactCTASection";

export default function TravelingForSurgeryPage() {
  return (
    <>
      <Header />
      <InnerPageBanner
        eyebrow="Coming From Out Of Town"
        title="Traveling for Spine Surgery in Frisco, TX"
        description="Plan your visit with confidence, from arranging transportation and accommodations to preparing for your consultation, surgical procedure and recovery away from home."
      />
      <TravelingForSurgerySection />
      <ContactCTASection />
      <Footer />
    </>
  );
}
