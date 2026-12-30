"use client";
import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const processSteps = [
  {
    id: "01",
    title: "Initial Consultation",
    description:
      "We begin by understanding your symptoms, medical history, previous treatments and personal goals to establish a clear direction for your spine care.",
  },
  {
    id: "02",
    title: "Spine Diagnostic Evaluation",
    description:
      "A comprehensive clinical assessment, supported by appropriate imaging and diagnostic testing, helps identify the underlying cause of your symptoms and guide treatment decisions.",
  },
  {
    id: "03",
    title: "Personalized Spine Treatment Plan",
    description:
      "Your treatment plan is developed around your diagnosis, lifestyle and recovery goals, considering both surgical and non-surgical options based on your individual needs.",
  },
  {
    id: "04",
    title: "Preoperative Preparation",
    description:
      "If surgery is recommended, necessary medical evaluations, preoperative testing and detailed preparation instructions help you prepare for your scheduled procedure.",
  },
  {
    id: "05",
    title: "Surgery or Treatment",
    description:
      "Your recommended treatment is carried out according to your individualized care plan, with surgical procedures performed by Dr. Khaleel and his dedicated team.",
  },
  {
    id: "06",
    title: "Recovery & Rehabilitation",
    description:
      "A structured recovery plan, including physical therapy when appropriate, focuses on restoring mobility, improving physical function and supporting your gradual return to everyday activities.",
  },
];

interface Step {
  id: string;
  title: string;
  description: string;
}

function ProcessStepRow({ step, index }: { step: Step; index: number }) {
  const rowRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const circleRef = useRef<HTMLDivElement>(null);
  const isLeft = index % 2 === 0;

  useGSAP(
    () => {
      // Entrance transition: text slides in from its side and fades in
      gsap.set(textRef.current, {
        opacity: 0,
        xPercent: isLeft ? -12 : 12,
      });

      gsap.to(textRef.current, {
        opacity: 1,
        xPercent: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: rowRef.current,
          start: "top 78%",
          toggleActions: "play none none reverse",
        },
      });

      // Step number becomes prominent while its row is centered in view
      gsap.set(circleRef.current, { scale: 1 });
      gsap.to(circleRef.current, {
        scale: 1.3,
        backgroundColor: "#AD974E",
        boxShadow: "0 0 0 10px rgba(142,108,54,0.18)",
        duration: 0.45,
        ease: "power2.out",
        scrollTrigger: {
          trigger: rowRef.current,
          start: "top center",
          end: "bottom center",
          toggleActions: "play reverse play reverse",
        },
      });
    },
    { scope: rowRef }
  );

  return (
    <div
      ref={rowRef}
      className="grid grid-cols-[auto_1fr] md:grid-cols-[1fr_auto_1fr] items-start md:items-center gap-x-5 gap-y-4 md:gap-10 mb-12 md:mb-14 last:mb-0"
    >
      {/* Left column */}
      <div className={`order-2 md:order-1 ${isLeft ? "md:text-right" : "max-md:hidden"}`}>
        {isLeft && (
          <div ref={textRef}>
            <h3 className="text-[#545454] font-Adorage uppercase text-[22px] sm:text-[26px] leading-tight">
              {step.title}
            </h3>
            <p className="mt-3 text-[#555555] font-Matangi-Regular text-base leading-relaxed md:ml-auto md:max-w-md">
              {step.description}
            </p>
          </div>
        )}
      </div>

      {/* Center step marker */}
      <div className="order-1 md:order-2 flex justify-center max-md:pt-1">
        <div
          ref={circleRef}
          className="relative z-10 shrink-0 w-14 h-14 rounded-full bg-[#8E6C36] flex items-center justify-center shadow-md"
        >
          <span className="text-white font-Adorage text-lg">{step.id}</span>
        </div>
      </div>

      {/* Right column */}
      <div className={`order-3 md:order-3 ${isLeft ? "max-md:hidden" : ""}`}>
        {!isLeft && (
          <div ref={textRef}>
            <h3 className="text-[#545454] font-Adorage uppercase text-[22px] sm:text-[26px] leading-tight">
              {step.title}
            </h3>
            <p className="mt-3 text-[#555555] font-Matangi-Regular text-base leading-relaxed md:max-w-md">
              {step.description}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function OurProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const line = listRef.current?.querySelector(".process-line");
      if (line) {
        gsap.set(line, { scaleY: 0, transformOrigin: "top" });
        gsap.to(line, {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: listRef.current,
            start: "top 70%",
            end: "bottom 60%",
            scrub: 1,
          },
        });
      }
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="w-full bg-white py-20 px-6 md:px-12 select-none overflow-x-clip"
    >
      <div className="max-w-[1000px] mx-auto">
        <h2 className="text-[#8E6C36] font-Adorage uppercase text-[32px] sm:text-[44px] md:text-[50px] leading-tight text-center text-balance mb-14">
          Your Care Journey, Step by Step
        </h2>
        <div ref={listRef} className="relative">
          <div className="process-line absolute left-7 md:left-1/2 -translate-x-1/2 top-2 bottom-2 w-[2px] bg-[#EBE3C8]" />

          {processSteps.map((step, index) => (
            <ProcessStepRow key={step.id} step={step} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
