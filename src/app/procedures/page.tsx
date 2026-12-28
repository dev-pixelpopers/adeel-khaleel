import Header from "../compounts/Header";
import Footer from "../compounts/Footer";
import InnerPageBanner from "../compounts/InnerPageBanner";
import ProceduresSection from "../compounts/ProceduresSection";
import ContactCTASection from "../compounts/ContactCTASection";

export default function ProceduresPage() {
  return (
    <>
      <Header />
      <InnerPageBanner
        eyebrow="How We Treat"
        title="Spinal Fusion Surgery & Specialized Spine Procedures"
        description="Explore surgical and non-surgical treatment options designed to address spinal conditions, relieve nerve compression, improve stability and support mobility through individualized clinical care."
      />
      <ProceduresSection />
      <ContactCTASection />
      <Footer />
    </>
  );
}
