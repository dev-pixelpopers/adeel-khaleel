import Header from "../compounts/Header";
import Footer from "../compounts/Footer";
import InnerPageBanner from "../compounts/InnerPageBanner";
import PreOperationSection from "../compounts/PreOperationSection";
import ContactCTASection from "../compounts/ContactCTASection";

export default function PreOperationPage() {
  return (
    <>
      <Header />
      <InnerPageBanner
        eyebrow="Getting Ready"
        title="Preoperative Preparation for Spine Surgery"
        description="Understand the essential steps before your surgery, from medical evaluations and preoperative instructions to practical preparations for your procedure and recovery."
      />
      <PreOperationSection />
      <ContactCTASection />
      <Footer />
    </>
  );
}
