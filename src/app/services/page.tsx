import InnerPageBanner from "../compounts/InnerPageBanner";
import ServicesConditionsSection from "../compounts/ServicesConditionsSection";
import ContactCTASection from "../compounts/ContactCTASection";

export default function ServicesPage() {
  return (
    <>
      <InnerPageBanner
        eyebrow="What We Offer"
        title="Spine Specialist in Frisco, TX"
        description="Dr. Khaleel provides comprehensive care for neck and back conditions, offering surgical and non-surgical approaches to musculoskeletal pain treatment based on individual clinical needs."
      />
      <ServicesConditionsSection />
      <ContactCTASection />
    </>
  );
}
