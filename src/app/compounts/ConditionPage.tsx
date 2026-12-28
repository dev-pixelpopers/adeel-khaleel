import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import InnerPageBanner from "./InnerPageBanner";
import MediaTextSection from "./MediaTextSection";
import InfoCardGrid from "./InfoCardGrid";
import ContactCTASection from "./ContactCTASection";

interface Card {
  title: string;
  description: string;
}

export interface ConditionContent {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  understanding: {
    title: string;
    text: string;
    listIntro: string;
    list: string[];
    closing: string;
  };
  symptoms: { title: string; items: Card[] };
  evaluation: { title: string; paragraphs: string[] };
  treatment: { title: string; intro: string; items: Card[] };
  consult: { title: string; text: string; note: string; urgent?: boolean };
  cta: { title: string; description: string };
}

const headingClass =
  "text-[#8E6C36] font-Adorage uppercase text-[30px] sm:text-[42px] md:text-[50px] leading-tight text-center text-balance";
const textClass =
  "text-[#555555] font-Matangi-Regular text-base sm:text-lg leading-relaxed";

// Shared layout for the individual condition pages (Scoliosis, Herniated Disc, ...)
export default function ConditionPage({ content }: { content: ConditionContent }) {
  const { understanding, symptoms, evaluation, treatment, consult, cta } = content;

  return (
    <>
      <Header />
      <InnerPageBanner
        eyebrow={content.eyebrow}
        title={content.title}
        description={content.description}
        ctaLabel="Schedule Your Consultation"
      />

      <MediaTextSection
        title={understanding.title}
        image={content.image}
        imageAlt={content.imageAlt}
        paragraphs={[understanding.text]}
        listIntro={understanding.listIntro}
        list={understanding.list}
        closing={understanding.closing}
      />

      <section className="w-full bg-white py-14 md:py-20 px-6 md:px-12 select-none">
        <div className="max-w-[1100px] mx-auto">
          <h2 className={`${headingClass} mb-12`}>{symptoms.title}</h2>
          <InfoCardGrid items={symptoms.items} />
        </div>
      </section>

      <section
        className="w-full py-14 md:py-20 px-6 md:px-12 select-none"
        style={{ background: "linear-gradient(180deg, #ffffff 0%, #f9f5e9 100%)" }}
      >
        <div className="max-w-[900px] mx-auto text-center">
          <h2 className={headingClass}>{evaluation.title}</h2>
          <div className={`mt-6 space-y-4 ${textClass}`}>
            {evaluation.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full bg-white py-14 md:py-20 px-6 md:px-12 select-none">
        <div className="max-w-[1100px] mx-auto">
          <h2 className={headingClass}>{treatment.title}</h2>
          <p className={`mt-5 mb-12 max-w-3xl mx-auto text-center ${textClass}`}>
            {treatment.intro}
          </p>
          <InfoCardGrid items={treatment.items} />
        </div>
      </section>

      <section className="w-full bg-white pb-16 md:pb-24 px-6 md:px-12 select-none">
        <div className="max-w-[900px] mx-auto text-center">
          <h2 className={headingClass}>{consult.title}</h2>
          <p className={`mt-6 ${textClass}`}>{consult.text}</p>
          {consult.urgent ? (
            <p className="mt-8 rounded-2xl border border-[#8E6C36] bg-[#f6efd9] p-6 text-[#545454] font-Matangi-Bold text-base sm:text-lg leading-relaxed">
              {consult.note}
            </p>
          ) : (
            <p className={`mt-4 ${textClass}`}>{consult.note}</p>
          )}
        </div>
      </section>

      <ContactCTASection
        title={cta.title}
        description={cta.description}
        buttonLabel="Book Your Appointment"
      />
      <Footer />
    </>
  );
}
