"use client";
import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const processSteps = [
  {
    id: "01",
    title: "Consultation",
    description:
      "A comprehensive assessment of your symptoms, medical history and diagnostic imaging to determine whether surgical intervention is appropriate for your condition.",
  },
  {
    id: "02",
    title: "Pre-Operation",
    description:
      "Preoperative testing, medical clearance when required and individualized preparation instructions to help you prepare for your scheduled procedure.",
  },
  {
    id: "03",
    title: "Surgery Day",
    description:
      "Your surgical team reviews the planned procedure, addresses your questions and provides care according to your individual surgical and medical requirements.",
  },
  {
    id: "04",
    title: "Post-Operation",
    description:
      "Structured follow-up care, recovery guidance and rehabilitation recommendations based on your procedure, healing progress and functional needs.",
  },
];

export default function SurgicalProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const cards = gridRef.current?.querySelectorAll(".process-card");
      if (cards && cards.length) {
        gsap.set(cards, { opacity: 0, yPercent: 15 });
        gsap.to(cards, {
          opacity: 1,
          yPercent: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: { trigger: gridRef.current, start: "top 82%" },
        });
      }
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="w-full py-20 px-6 md:px-12 select-none z-0"
      style={{
        background: "linear-gradient(180deg, #ffffff 0%, #f9f5e9 100%)",
      }}
    >
      <div className="max-w-[1200px] mx-auto">
        <h2 className="text-[#545454] font-Adorage uppercase text-[32px] sm:text-[48px] md:text-[58px] font-normal text-center leading-tight tracking-tight mb-14">
          What to Expect Throughout Your Surgical Journey
        </h2>

        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 min-[1025px]:grid-cols-4 gap-6"
        >
          {processSteps.map((step) => (
            <div
              key={step.id}
              className="process-card relative bg-white rounded-2xl border border-[#EBE3C8] p-6 shadow-sm"
            >
              <span className="text-[#8E6C36]/20 font-Adorage text-[64px] leading-none">
                {step.id}
              </span>
              <h3 className="text-[#333] font-Matangi-Bold text-xl mt-2">
                {step.title}
              </h3>
              <p className="mt-3 text-[#555555] font-Matangi-Regular text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
