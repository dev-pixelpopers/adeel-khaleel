"use client";
import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const conditions = [
  {
    title: "Neck & Back Pain",
    description:
      "Persistent neck and back pain can affect mobility, sleep and everyday activities. As a neck pain specialist serving Dallas, TX, Dr. Khaleel evaluates the underlying causes of discomfort and develops treatment plans based on the patient's diagnosis and functional needs.",
    image: "/NECK.png",
  },
  {
    title: "Scoliosis",
    description:
      "Scoliosis involves an abnormal curvature of the spine that may affect posture, alignment and physical function. Dr. Khaleel provides scoliosis treatment in Frisco, evaluating the severity and progression of spinal curvature to determine appropriate management options.",
    image: "/SCOLIOSIS.png",
    href: "/scoliosis",
  },
  {
    title: "Sports Injuries",
    description:
      "Sports-related spinal injuries require careful assessment to identify affected structures and determine the extent of injury. Treatment focuses on managing symptoms, supporting rehabilitation and helping patients return to physical activity when medically appropriate.",
    image: "/SPORTS.png",
    href: "/sports-injury",
  },
  {
    title: "Spine Trauma",
    description:
      "Spinal fractures and traumatic injuries require specialized evaluation to assess spinal stability and potential nerve involvement. Dr. Khaleel provides spine trauma care for patients across DFW, with treatment recommendations based on injury severity and individual medical needs.",
    image: "/SPINE.png",
    href: "/spine-trauma",
  },
  {
    title: "Herniated Disc",
    description:
      "A herniated disc can cause localized pain, radiating discomfort, numbness or muscle weakness. Dr. Khaleel provides herniated disc treatment in Frisco, TX, with surgical and non-surgical options determined by the location and severity of the condition.",
    image: "/service-1.png",
    href: "/herniated-disc",
  },
];

export default function ServicesConditionsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(
    () => {
      gsap.set(headingRef.current, { opacity: 0, yPercent: 20 });
      gsap.to(headingRef.current, {
        opacity: 1,
        yPercent: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 78%" },
      });

      gsap.set(cardsRef.current, { opacity: 0, y: 40 });
      gsap.to(cardsRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 65%" },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="w-full bg-white py-20 md:py-28 px-6 md:px-12 select-none"
    >
      <div ref={headingRef} className="text-center">
        <span className="text-[#8E6C36] font-Matangi-Bold uppercase tracking-[0.3em] text-sm">
          Conditions We Treat
        </span>
        <h2 className="max-w-[820px] mx-auto mt-4 text-[#545454] font-Adorage uppercase text-[34px] sm:text-[46px] md:text-[54px] leading-[1.05] tracking-tight">
          Specialized Care for Neck and Spine Conditions
        </h2>
        <p className="max-w-[1280px] mx-auto mt-5 text-[#555555] font-Matangi-Regular text-lg sm:text-xl leading-relaxed">
          As a specialist in back problems and spinal conditions, Dr. Khaleel provides comprehensive evaluation and treatment for patients experiencing acute pain, chronic discomfort, spinal injuries and structural abnormalities. His approach focuses on identifying the underlying cause of symptoms and determining appropriate surgical or non-surgical treatment options. Explore the conditions we treat and the specialized care available to support your spinal health.
        </p>
      </div>

      <div className="mt-16 max-w-[1300px] mx-auto grid grid-cols-1 sm:grid-cols-2 2xl:grid-cols-3 gap-6 md:gap-8">
        {conditions.map((item, index) => (
          <div
            key={item.title}
            ref={(el) => {
              cardsRef.current[index] = el;
            }}
            className={`group relative rounded-2xl overflow-hidden border border-[#EBE3C8] flex flex-col items-start transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_45px_-15px_rgba(142,108,54,0.35)] ${index === conditions.length - 1 &&
              conditions.length % 3 === 2
              ? "sm:col-span-2 lg:col-span-1"
              : ""
              }`}
            style={{ background: "#FFFFFF" }}
          >
            <div className="relative w-full h-[220px] overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/0 to-transparent" />
            </div>

            <div className="p-8">
              <h3 className="text-[#545454] font-Adorage uppercase text-[24px] sm:text-[26px] leading-tight">
                {item.title}
              </h3>
              <p className="mt-3 text-[#555] font-Matangi-Regular text-lg leading-relaxed">
                {item.description}
              </p>

              {item.href && (
                <a
                  href={item.href}
                  aria-label={`Learn more about ${item.title}`}
                  className="mt-5 inline-block text-[#8E6C36] font-Matangi-Bold text-base hover:underline after:absolute after:inset-0"
                >
                  Learn More
                </a>
              )}

              <div className="mt-6 w-10 h-[3px] bg-[#8E6C36] rounded-full transition-all duration-500 group-hover:w-16" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
