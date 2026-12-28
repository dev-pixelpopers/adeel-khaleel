import Header from "../compounts/Header";
import Footer from "../compounts/Footer";
import InnerPageBanner from "../compounts/InnerPageBanner";
import FAQSection from "../compounts/FAQSection";
import ContactCTASection from "../compounts/ContactCTASection";

const surgeryFaqs = [
  {
    question: "When Will My Surgery Be Scheduled?",
    answer:
      "Your surgery date will be coordinated with Dr. Khaleel's team based on your treatment plan, medical clearance and surgical facility availability.",
  },
  {
    question: "What Time Will My Surgery Take Place?",
    answer:
      "Your surgical team will confirm your procedure time and required arrival time before surgery. Follow the check-in instructions provided by the surgical facility.",
  },
  {
    question: "Where Will My Spine Surgery Be Performed?",
    answer:
      "Your surgical location will depend on the recommended procedure and your individual medical requirements. Our team will provide the facility details and admission instructions before your surgery.",
  },
  {
    question: "When Will My Preoperative Testing Be Scheduled?",
    answer:
      "Preoperative testing is typically scheduled one to two weeks before surgery. Depending on your medical history, testing may include bloodwork, an EKG or additional imaging.",
  },
  {
    question: "Will I Need Medical Clearance From My Primary Care Physician or Cardiologist?",
    answer:
      "Medical clearance may be required depending on your health history, existing medical conditions and planned procedure. Our team will advise you on any necessary evaluations before surgery.",
  },
  {
    question: "What Medications Can I Take Before Spine Surgery?",
    answer:
      "Your surgical team will provide individualized medication instructions. Inform them about all prescription medications, over-the-counter medicines and supplements you take. Do not discontinue or adjust medications without medical guidance.",
  },
];

export default function FAQPage() {
  return (
    <>
      <Header />
      <InnerPageBanner
        eyebrow="Support"
        title="Spine Surgery FAQs"
        description="Find answers to common questions about spine surgery, including surgical preparation, medical evaluations, medication guidelines and what to expect throughout your treatment and recovery."
      />
      <FAQSection
        variant="light"
        title="Spine Surgery Questions and Answers"
        items={surgeryFaqs}
      />
      <ContactCTASection />
      <Footer />
    </>
  );
}
