"use client";
import React, { useMemo, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { fpx, MEDIA } from "./fluid";

gsap.registerPlugin(ScrollTrigger);

// Testimonial copy from the client's content document. No reviewer names or
// photos: add real patients' first names/initials here (with their consent)
// if they become available.
const testimonials = [
  {
    id: 1,
    title: "Compassionate and Attentive Care",
    text: "Dr. Khaleel took the time to listen to my concerns, explain my condition and discuss the available treatment options. I felt heard and supported throughout the process.",
  },
  {
    id: 2,
    title: "Clear and Thorough Communication",
    text: "I appreciated how clearly Dr. Khaleel explained my diagnosis. His thoughtful approach helped me better understand my condition and feel confident about the next steps.",
  },
  {
    id: 3,
    title: "A Personalized Approach to Treatment",
    text: "What stood out was the attention given to my individual needs. Every treatment option was explained carefully, without making me feel rushed into a decision.",
  },
  {
    id: 4,
    title: "Confidence Throughout the Surgical Journey",
    text: "From the initial consultation to postoperative appointments, Dr. Khaleel and his team made sure I understood what to expect at every stage of my care.",
  },
  {
    id: 5,
    title: "Support Beyond Treatment",
    text: "The attention and guidance throughout my recovery made a meaningful difference in my experience. I appreciated the team's responsiveness, professionalism and commitment to patient care.",
  },
];

export default function TestimonialsSection() {
  const outerContainerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const cardsTrackRef = useRef<HTMLDivElement>(null);

  // Compute dynamic positions: keep first 4 fixed, space subsequent cards by >double card height (800px)
  const cardStyles = useMemo(() => {
    const initialPositions: React.CSSProperties[] = [
      { top: "3.25rem", left: "40.5%" },
      { top: "23.125rem", right: "5%" },
      { top: "30.625rem", left: "1%" },
      { top: "46.875rem", left: "35%" },
    ];

    const xVariations: React.CSSProperties[] = [
      { right: "8%" },
      { left: "4%" },
      { left: "45%" },
      { left: "18%" },
      { right: "5%" },
      { left: "10%" },
    ];

    return testimonials.map((_, i) => {
      if (i < 4) return initialPositions[i];

      // Cards after the first four: 800px apart, starting at 1100px (1920 design).
      // In rem (1rem = 16px at 1920) so the layout scales with the screen.
      const topValue = 1100 + (i - 4) * 800;
      return {
        top: `${topValue / 16}rem`,
        ...xVariations[(i - 4) % xVariations.length],
      };
    });
  }, []);

  useGSAP(
    () => {
      if (!outerContainerRef.current || !cardsTrackRef.current) return;

      const track = cardsTrackRef.current;
      const scrollTrigger = {
        trigger: outerContainerRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 1.5,
        invalidateOnRefresh: true,
      };
      const mm = gsap.matchMedia();

      // Desktop: scattered cards stream UP until the lowest card has left the
      // top, measured from the real card positions (so it fits any number of
      // testimonials).
      mm.add(MEDIA.desktop, () => {
        const lowestCardBottom = () =>
          Math.max(
            0,
            ...Array.from(track.children).map(
              (c) => (c as HTMLElement).offsetTop + (c as HTMLElement).offsetHeight
            )
          );
        gsap.timeline({ scrollTrigger }).to(track, {
          y: () => -(lowestCardBottom() + fpx(40)),
          ease: "none",
        });
      });

      // Phones & tablets: the cards are one column. Start it just below the
      // screen and move it by its real height, so the last card leaves the
      // top exactly when the section's scroll ends.
      mm.add(MEDIA.belowDesktop, () => {
        const area = () => track.parentElement?.clientHeight ?? window.innerHeight;
        gsap.timeline({ scrollTrigger }).fromTo(
          track,
          { y: () => area() },
          { y: () => -track.offsetHeight, ease: "none" }
        );
      });
    },
    { scope: outerContainerRef }
  );

  return (
    <div ref={outerContainerRef} className="relative w-full h-[350vh] xs:h-[350vh] min-[500px]:h-[350vh] sm:h-[350vh] md:h-[360vh] lg:h-[340vh] xl:h-[340vh] fluid:h-[340vh]">
      <section
        ref={sectionRef}
        className="sticky top-0 w-full h-dvh bg-white py-20 overflow-hidden select-none"
      >
        <div className="max-w-[1600px] fluid:max-w-[100rem] mx-auto h-full relative flex flex-col justify-center items-center md:px-5 lg:px-0">
          {/* Background Heading */}
          <div className="w-full text-center flex  items-center justify-center text-[#4A4A4A] font-Adorage uppercase z-0 pointer-events-none ">
            <h2 className="text-[50px] xs:text-[70px] sm:text-[120px] md:text-[150px] lg:text-[180px] xl:text-[230px] fluid:text-[14.375rem] lg:leading-[300px] fluid:leading-[18.75rem] font-normal">
              WHAT THEY ARE SAYING
            </h2>
          </div>

          {/* Dynamically Positioned Testimonial Cards Stream */}
          <div ref={cardsTrackRef} className=" absolute inset-0 z-10 max-[1280px]:flex flex-col gap-y-10 justify-center items-center max-[1280px]:h-max fluid:block fluid:h-auto" >
            {testimonials.map((item, index) => (
              <div
                key={item.id}
                className="xl:absolute fluid:absolute h-[270px] w-[300px] 2xs:h-[280px] 2xs:w-[340px] md:w-[500px] md:h-[380px] lg:h-[350px] xl:w-[320px] xl:h-[270px] fluid:w-[max(20rem,293px)] fluid:h-auto fluid:min-h-[16.875rem] fluid:gap-[1rem] flex flex-col justify-between p-6 rounded-2xl shadow-sm border border-[#EBE3C8]"
                style={{
                  ...cardStyles[index],
                  background:
                    "linear-gradient(180deg, #e9d9a6 0%, rgba(255, 255, 255) 101.88%)",
                }}
              >
                <div >
                <p className="text-[#404040] font-Matangi-Regular text-[14px] xl:text-[12px] md:text-xl fluid:text-[max(0.75rem,11px)] leading-relaxed ">
                  {item.text}
                </p>
              </div>

              <div>

                <div className="flex items-center gap-3">
                  <div aria-hidden="true" className="w-10 h-10 shrink-0 rounded-full border border-[#DCD3B2] bg-white/60 flex items-center justify-center text-[#8E6C36]">
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                      <path d="M9.5 6C6.5 6 4 8.6 4 11.8V18h6v-6H6.7c.2-2 1.4-3.4 2.8-3.4V6zm10 0c-3 0-5.5 2.6-5.5 5.8V18h6v-6h-3.3c.2-2 1.4-3.4 2.8-3.4V6z" />
                    </svg>
                  </div>
                  <h4 className="text-[#000] font-Matangi-Bold text-[12px] md:text-base fluid:text-[max(0.75rem,11px)] leading-tight">
                    {item.title}
                  </h4>
                </div>

                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}





