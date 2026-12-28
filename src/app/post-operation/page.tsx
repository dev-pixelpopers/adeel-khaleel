import Header from "../compounts/Header";
import Footer from "../compounts/Footer";
import InnerPageBanner from "../compounts/InnerPageBanner";
import PostOperationSection from "../compounts/PostOperationSection";
import ContactCTASection from "../compounts/ContactCTASection";

export default function PostOperationPage() {
  return (
    <>
      <Header />
      <InnerPageBanner
        eyebrow="On The Road To Recovery"
        title="Spine Surgery Recovery"
        description="Navigate your recovery after spine surgery with personalized guidance on wound care, pain management, physical activity and returning to your daily routine safely."
      />
      <PostOperationSection />
      <ContactCTASection />
      <Footer />
    </>
  );
}
