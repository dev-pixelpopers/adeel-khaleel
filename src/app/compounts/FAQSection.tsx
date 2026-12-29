"use client";
import React, { useState } from "react";

const faqData = [
  {
    question: "How do I find a qualified spine surgery specialist near me?",
    answer:
      "When choosing a spine specialist, consider their medical qualifications, surgical experience, areas of specialization and approach to patient care. Dr. Khaleel provides surgical and non-surgical spine care for patients across Frisco, Dallas and the surrounding areas.",
  },
  {
    question: "When should I consult a spine specialist?",
    answer:
      "Persistent neck or back pain, radiating pain, numbness or reduced mobility may warrant a specialist evaluation. A consultation can help identify the underlying cause of your symptoms and determine appropriate treatment options.",
  },
  {
    question: "Do all spine conditions require surgery?",
    answer:
      "No. Many spinal conditions can be managed through non-surgical treatments, including physical therapy and pain management. Surgical intervention may be considered depending on the diagnosis, severity of symptoms and response to conservative treatment.",
  },
  {
    question: "What spinal conditions does Dr. Khaleel treat?",
    answer:
      "Dr. Khaleel treats a range of spinal conditions, including herniated discs, scoliosis, spinal deformities, spine trauma and neck and back pain. Treatment recommendations are based on each patient's clinical evaluation and individual needs.",
  },
  {
    question: "What are the benefits of minimally invasive spine surgery?",
    answer:
      "Minimally invasive techniques may offer benefits such as smaller incisions, reduced tissue disruption and shorter recovery periods compared with traditional open surgery. Suitability depends on the patient's condition, medical history and specific surgical requirements.",
  },
  {
    question: "What should I expect during my first spine consultation?",
    answer:
      "Your initial consultation typically involves a review of your medical history, symptoms, previous treatments and available diagnostic imaging. Dr. Khaleel will discuss your condition, potential treatment options and recommended next steps.",
  },
];

interface FAQSectionProps {
  variant?: "dark" | "light";
  title?: string;
  items?: { question: string; answer: string }[];
}

export default function FAQSection({
  variant = "dark",
  title = "Frequently Asked Questions About Spine Care",
  items = faqData,
}: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const isLight = variant === "light";

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };


  const gradientBorderStyle = {
    borderImage: isLight
      ? "linear-gradient(90deg, #8F7A3500 10%, #8E6C36 50%, #8F7A3500 100%) 1"
      : "linear-gradient(90deg, #8F7A3500 10%, #FFE9A1 50%, #8F7A3500 100%) 1",
  };

  return (
    <section
      className={`relative w-full min-h-[700px] fluid:min-h-[43.75rem] bg-cover bg-center bg-no-repeat py-18 px-10 md:px-16 lg:px-35 select-none flex flex-col items-center justify-center ${isLight ? "bg-white" : ""
        }`}
      style={isLight ? undefined : { backgroundImage: "url('/reclaimlife-bg.png')" }}
    >
      <div className="w-full mx-auto flex flex-col items-center">

        <h2
          className={`font-Adorage uppercase text-2xl 2xs:text-[28px] xs:text-[32px] sm:text-[45px] md:text-[60px] lg:text-[70px] xl:text-[82px] fluid:text-[5.125rem] font-normal tracking-wide text-center text-balance leading-tight mb-6 md:mb-12 ${isLight
              ? "text-[#545454]"
              : "text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.2)]"
            }`}
        >
          {title}
        </h2>

        <div className="w-full space-y-5">
          {items.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className="w-full transition-colors duration-200 border-b max-md:mb-4"
                style={gradientBorderStyle}
              >
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full flex items-center justify-between py-3 md:py-6 text-left focus:outline-none group cursor-pointer"
                >
                  <span
                    className={`font-Matangi-Medium text-sm 2xs:text-base xs:text-lg sm:text-xl md:text-[30px] lg:text-[36px] fluid:text-[2.25rem] font-normal tracking-wide pr-4 ${isLight ? "text-[#333]" : "text-white"
                      }`}
                  >
                    {faq.question}
                  </span>

                  <svg
                    className={`w-3 h-3 xs:w-5 xs:h-5 sm:w-8 sm:h-8 md:w-10 md:h-10 transition-transform duration-300 ease-in-out shrink-0 ${isLight ? "text-[#8E6C36]" : "text-white"} ${isOpen ? "rotate-180" : "rotate-0"
                      }`}
                    width="12" height="12" viewBox="0 0 36 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1.39258 1.43604L17.8926 17.436L34.3926 1.43604" stroke="currentColor" strokeWidth="4" />
                  </svg>

                </button>

                <div
                  className={`grid transition-all duration-300 ease-in-out ${isOpen
                      ? "grid-rows-[1fr] opacity-100 pb-6"
                      : "grid-rows-[0fr] opacity-0 pb-0"
                    }`}
                >
                  <div className="overflow-hidden">
                    <p
                      className={`font-Matangi-Regular text-sm 2xs:text-base md:text-xl lg:text-[28px] fluid:text-[1.75rem] font-light leading-relaxed pr-4 xs:pr-8 ${isLight ? "text-[#555555]" : "text-white/90"
                        }`}
                    >
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
