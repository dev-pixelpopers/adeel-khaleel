"use client";
import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import InnerPageBanner from "./InnerPageBanner";

gsap.registerPlugin(ScrollTrigger);

const credentials = [
  "Board-Certified Orthopedic Spine Surgeon",
  "Fellowship-Trained in Minimally Invasive Spine Surgery",
  "Member of the American Academy of Orthopaedic Surgeons (AAOS)",
  "Member of the North American Spine Society (NASS)",
  "Over 10 Years of Experience Serving Dallas–Fort Worth",
];

const teamMembers = [
  {
    name: "Sarah Whitfield, PA-C",
    role: "Physician Assistant",
    bio: "Assists with surgical planning and post-operative care, supporting patients throughout their surgical treatment and recovery.",
    image: "/adeel-image.png",
  },
  {
    name: "Karen Ilford, NP",
    role: "Nurse Practitioner",
    bio: "Supports preoperative evaluations and ongoing non-surgical spine care, helping patients manage their conditions throughout treatment.",
    image: "/adeel-image.png",
  },
  {
    name: "Maria Dosett",
    role: "Patient Care Coordinator",
    bio: "Coordinates appointments, insurance-related matters and surgical arrangements, helping patients navigate the administrative aspects of their care.",
    image: "/adeel-image.png",
  },
];

const affiliations = [
  { src: "/footer-logo (5).png", alt: "American Academy of Orthopaedic Surgeons" },
  { src: "/footer-logo (2).png", alt: "NASS" },
  { src: "/footer-logo (3).png", alt: "North American Spine Society" },
  { src: "/footer-logo (4).png", alt: "AAOS" },
];

export default function MeetTheTeamSection() {
  const pageRef = useRef<HTMLDivElement>(null);
  const spotlightImageRef = useRef<HTMLDivElement>(null);
  const spotlightTextRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.set(spotlightImageRef.current, { opacity: 0, xPercent: -8 });
      gsap.set(spotlightTextRef.current, { opacity: 0, xPercent: 8 });

      gsap.to(spotlightImageRef.current, {
        opacity: 1,
        xPercent: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: spotlightImageRef.current, start: "top 80%" },
      });
      gsap.to(spotlightTextRef.current, {
        opacity: 1,
        xPercent: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: spotlightTextRef.current, start: "top 80%" },
      });

      const cards = gridRef.current?.querySelectorAll(".team-card");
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
    { scope: pageRef }
  );

  return (
    <div ref={pageRef} className="w-full bg-white select-none">
      <InnerPageBanner
        eyebrow="Our Team"
        title="Meet Mohammed Adeel Khaleel, MD & His Team"
        description="A dedicated team of healthcare professionals working together to provide specialized spine and orthopedic care, with personalized guidance from your initial consultation through treatment and recovery."
      />

      {/* Doctor spotlight */}
      <section className="w-full px-6 md:px-12 py-20 overflow-x-clip">
        <div className="max-w-[1200px] mx-auto flex flex-col xl:flex-row items-center gap-10 xl:gap-16">
          <div
            ref={spotlightImageRef}
            className="w-full xl:w-2/5 flex justify-center"
          >
            <div
              className="relative w-full max-w-[340px] aspect-[3/4] rounded-[16px] overflow-hidden"
              style={{
                background:
                  "linear-gradient(180deg, #e9d9a6 0%, rgba(255,255,255,1) 101.88%)",
              }}
            >
              <img
                src="/adeel-image.png"
                alt="Dr. Mohammed Adeel Khaleel"
                className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[95%] object-contain object-bottom"
              />
            </div>
          </div>

          <div ref={spotlightTextRef} className="w-full xl:w-3/5 max-xl:text-center">
            <h2 className="text-[#545454] font-Adorage uppercase text-[30px] sm:text-[38px] leading-tight">
              Meet Dr. Adeel Khaleel
            </h2>
            <p className="mt-1 text-[#8E6C36] font-Matangi-Bold uppercase tracking-wide text-sm sm:text-base">
              Spine Surgery Specialist
            </p>

            <p className="mt-5 text-[#555555] font-Matangi-Regular text-base leading-relaxed">
              With over a decade of experience serving the Dallas–Fort Worth community, Dr. Adeel Khaleel specializes in minimally invasive spine surgery and complex spinal deformity correction. His clinical approach combines detailed diagnostic evaluation, surgical precision and individualized treatment planning, helping patients make informed decisions about their spinal health and long-term recovery.
            </p>

            <h3 className="mt-8 text-[#545454] font-Adorage uppercase text-[22px] sm:text-[26px] leading-tight">
              Spine Surgeon Credentials
            </h3>
            <ul className="mt-4 space-y-3 max-xl:inline-block max-xl:text-left">
              {credentials.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <svg
                    className="w-5 h-5 mt-0.5 shrink-0 text-[#8E6C36]"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M5 13l4 4L19 7"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="text-[#555555] font-Matangi-Regular text-[15px] sm:text-base">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center max-xl:justify-center gap-4">
              {affiliations.map((logo) => (
                <div key={logo.alt} className="h-10 flex items-center">
                  <img
                    src={logo.src}
                    alt={logo.alt}
                    className="h-full w-auto object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Supporting team grid */}
      <section className="w-full px-6 md:px-12 pb-24">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="text-[#545454] font-Adorage uppercase text-[26px] sm:text-[32px] text-center">
            Meet Your Supporting Care Team
          </h2>
          <p className="mt-4 mb-10 max-w-2xl mx-auto text-center text-[#555555] font-Matangi-Regular text-base leading-relaxed">
            Working alongside Dr. Adeel Khaleel, our dedicated care team provides clinical support, patient education and care coordination throughout your treatment and recovery.
          </p>

          <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {teamMembers.map((member) => (
              <div
                key={member.name}
                className="team-card rounded-2xl border border-[#EBE3C8] overflow-hidden flex flex-col items-center text-center shadow-sm"
                style={{
                  background:
                    "linear-gradient(180deg, #f6efd9 0%, rgba(255,255,255,1) 101.88%)",
                }}
              >
                <div className="w-full h-72 sm:h-80 bg-white border-b border-[#DCD3B2] overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-[#333] font-Matangi-Bold text-lg">
                    {member.name}
                  </h3>
                  <p className="text-[#8E6C36] font-Matangi-Bold text-sm uppercase tracking-wide mt-1">
                    {member.role}
                  </p>
                  <p className="mt-3 text-[#555555] font-Matangi-Regular text-sm leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
