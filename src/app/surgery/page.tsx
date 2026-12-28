import Header from "../compounts/Header";
import Footer from "../compounts/Footer";
import InnerPageBanner from "../compounts/InnerPageBanner";
import AdvancedSpineSurgery from "../compounts/advancedspinesurgery";
import SurgicalApproachPage from "../compounts/SurgicalApproachSurgerySection";
import MediaTextSection from "../compounts/MediaTextSection";
import SurgicalProcessSection from "../compounts/SurgicalProcessSection";
import SurgeryTrustSection from "../compounts/SurgeryTrustSection";
import ContactCTASection from "../compounts/ContactCTASection";

export default function SurgeryPage() {
  return (
    <>
      <Header />
      <InnerPageBanner
        eyebrow="Surgical Care"
        title="Minimally Invasive Spine Surgeon"
        description="Specialized surgical care for complex spinal conditions, using precise, minimally invasive techniques where appropriate to reduce tissue disruption, preserve spinal function and support recovery."
      />
      <AdvancedSpineSurgery standalone />
      <SurgicalApproachPage />
      <MediaTextSection
        title="Understanding Spine Endoscopy"
        image="/spine-endoscopy.jpg"
        imageAlt="Illustration of an endoscope reaching a spinal disc through a small tube"
        paragraphs={[
          "Spine endoscopy is a minimally invasive surgical technique that uses a small camera and specialized instruments to visualize and access affected areas of the spine. This approach may allow surgeons to address certain spinal conditions while limiting disruption to surrounding muscles and soft tissues.",
          "Depending on the diagnosis, endoscopic techniques may be considered for conditions such as herniated discs and certain forms of spinal stenosis. Patient suitability is determined through a detailed clinical assessment, diagnostic imaging and a review of previous treatments. The objective is to address the underlying spinal condition while preserving healthy anatomical structures wherever possible.",
        ]}
      />
      <MediaTextSection
        reversed
        title="Microscopic Spine Surgery"
        image="/microscopic-spine-surgery.jpg"
        imageAlt="Surgeons operating with a surgical microscope"
        paragraphs={[
          "Microscopic spine surgery uses an operating microscope to provide enhanced illumination and magnification of delicate spinal structures. This allows surgeons to work with greater visual precision when operating near nerves and surrounding tissues.",
          "The technique may be used in selected spinal decompression procedures to address nerve compression associated with conditions such as herniated discs or spinal stenosis. The choice between microscopic, endoscopic and other surgical approaches depends on the location and complexity of the condition, the patient's medical history and the intended surgical objectives. Each approach has specific indications, benefits and limitations that should be discussed during consultation.",
        ]}
      />
      <SurgicalProcessSection />
      <SurgeryTrustSection />
      <ContactCTASection />
      <Footer />
    </>
  );
}
