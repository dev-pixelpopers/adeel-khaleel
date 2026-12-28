import Header from "../compounts/Header";
import Footer from "../compounts/Footer";
import InnerPageBanner from "../compounts/InnerPageBanner";
import OurProcessSection from "../compounts/OurProcessSection";
import ContactCTASection from "../compounts/ContactCTASection";

export default function OurProcessPage() {
  return (
    <>
      <Header />
      <InnerPageBanner
        eyebrow="From Start To Recovery"
        title="Spine Consultation and Treatment Process"
        description="Understand each stage of your care, from your initial consultation and diagnostic assessment to individualized treatment, rehabilitation and ongoing recovery support."
      />
      <OurProcessSection />
      <ContactCTASection />
      <Footer />
    </>
  );
}
