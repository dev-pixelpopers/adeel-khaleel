"use client";
import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import ReclaimLifeSection from "./ReclaimLifeSection";

gsap.registerPlugin(ScrollTrigger);

interface ServiceItem {
  id: string;
  title: string;
  description: string;
  image: string;
  /** Turns this phrase of the description into a link */
  link?: { text: string; href: string };
}

function ServiceDescription({ description, link }: ServiceItem) {
  if (!link) return description;
  const [before, after] = description.split(link.text);
  return (
    <>
      {before}
      <a href={link.href} className="text-[#8E6C36] underline underline-offset-4 hover:no-underline">
        {link.text}
      </a>
      {after}
    </>
  );
}

const servicesData: ServiceItem[] = [
  {
    id: "01",
    title: "EXPERTISE IN SPINE AND MUSCULOSKELETAL CARE",
    description: "Over a decade of experience as an orthopedic spine surgeon, providing individualized surgical and non-surgical care.",
    image: "/muscolusskeletal.jpeg",
  },
  {
    id: "02",
    title: "MINIMALLY INVASIVE SPINE SURGERY",
    description: "As a minimally invasive spine surgeon, Dr. Khaleel uses techniques designed to reduce tissue disruption and support recovery.",
    image: "/minimally-invasive-surgery.jpeg",
    link: { text: "minimally invasive spine surgeon", href: "/surgery" },
  },
  {
    id: "03",
    title: "COMPLEX SPINAL DEFORMITY CORRECTIONS",
    description: "Individualized surgical approaches to address complex spinal deformities, restore alignment and improve spinal function.",
    image: "/complex-deformity.png",
  },
  {
    id: "04",
    title: "NON-OPERATIVE SPINE CARE",
    description: "Personalized musculoskeletal pain treatment through targeted physical therapy and interventional pain management to support mobility and function.",
    image: "/non-operative-spinecare.jpeg",
    link: { text: "musculoskeletal pain treatment", href: "/services" },
  },
];

export default function Services() {
  const outerContainerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const numbersWrapperRef = useRef<HTMLDivElement>(null);
  const titlesWrapperRef = useRef<HTMLDivElement>(null);
  const descriptionsWrapperRef = useRef<HTMLDivElement>(null);
  const imagesRef = useRef<(HTMLDivElement | null)[]>([]);
  const reclaimWrapperRef = useRef<HTMLDivElement>(null);


  useGSAP(
    () => {
      if (
        !outerContainerRef.current ||
        !numbersWrapperRef.current ||
        !titlesWrapperRef.current ||
        !descriptionsWrapperRef.current
      )
        return;

      // Set initial peek position for ReclaimLifeSection (top header peeking up from bottom)
      if (reclaimWrapperRef.current) {
        gsap.set(reclaimWrapperRef.current, {
          y: "calc(100vh - 140px)",
        });
      }

      // Initial hidden states for ReclaimLifeSection elements (so they start invisible/blurred)
      // const reclaimHeading = outerContainerRef.current.querySelector(".reclaim-heading");
      // const reclaimText = outerContainerRef.current.querySelector(".reclaim-text");
      // const reclaimButton = outerContainerRef.current.querySelector(".reclaim-button");

      // if (reclaimHeading) {
      //   gsap.set(reclaimHeading, { xPercent: 20, opacity: 0, filter: "blur(12px)" });
      // }
      // if (reclaimText) {
      //   gsap.set(reclaimText, { xPercent: -20, opacity: 0, filter: "blur(12px)" });
      // }
      // if (reclaimButton) {
      //   gsap.set(reclaimButton, { xPercent: -20, opacity: 0, filter: "blur(8px)" });
      // }

      // Initial hidden states for ReclaimLifeSection elements (so they start invisible/blurred)
      // const reclaimHeading = outerContainerRef.current.querySelector(".reclaim-heading");
      // const reclaimText = outerContainerRef.current.querySelector(".reclaim-text");
      // const reclaimButton = outerContainerRef.current.querySelector(".reclaim-button");

      // if (reclaimHeading) {
      //   gsap.set(reclaimHeading, { xPercent: 20, opacity: 0, filter: "blur(12px)" });
      // }
      // if (reclaimText) {
      //   gsap.set(reclaimText, { xPercent: -20, opacity: 0, filter: "blur(12px)" });
      // }
      // if (reclaimButton) {
      //   gsap.set(reclaimButton, { xPercent: -20, opacity: 0, filter: "blur(8px)" });
      // }

      // Initial states for images: image 0 clipped from left-to-right, rest positioned offscreen right
      imagesRef.current.forEach((img, i) => {
        if (!img) return;
        if (i === 0) {
          gsap.set(img, {
            opacity: 1,
            clipPath: "inset(0% 0% 0% 100%)",
            xPercent: 0,
            rotate: 7,
            zIndex: 10,
          });
        } else {
          gsap.set(img, {
            opacity: 0,
            xPercent: 100,
            rotate: 7,
            zIndex: 10 + i,
          });
        }
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: outerContainerRef.current,
          start: "top top",
          end: `bottom bottom`,
          scrub: 1.5,
        },
      });

      // 0. First image reveals from left to right via clipPath
      if (imagesRef.current[0]) {
        tl.to(
          imagesRef.current[0],
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 0.5,
            ease: "power2.out",
          },
          0
        );
      }

      // Animate through each service step (card 01 -> 02 -> 03 -> 04)
      for (let i = 1; i < servicesData.length; i++) {
        // Slide numbers horizontally
        tl.to(
          numbersWrapperRef.current,
          {
            xPercent: -100 * i,
            duration: 0.8,
            ease: "power2.inOut",
          }
        )
          // Slide titles vertically
          .to(
            titlesWrapperRef.current,
            {
              yPercent: -100 * i,
              duration: 0.8,
              ease: "power2.inOut",
            },
            "<"
          )
          // Slide descriptions vertically
          .to(
            descriptionsWrapperRef.current,
            {
              yPercent: -100 * i,
              duration: 0.8,
              ease: "power2.inOut",
            },
            "<"
          );

        // Previous image goes behind with opacity 0
        if (imagesRef.current[i - 1]) {
          tl.to(
            imagesRef.current[i - 1],
            {
              opacity: 0,
              scale: 0.4,
              duration: 0.8,
              ease: "power2.inOut",
            },
            "<"
          );
        }

        // Next image transitions in from right to left
        if (imagesRef.current[i]) {
          tl.fromTo(
            imagesRef.current[i],
            {
              xPercent: 100,
              opacity: 0,
            },
            {
              xPercent: 0,
              opacity: 1,
              duration: 0.8,
              ease: "power2.inOut",
            },
            "<"
          );
        }

        // Hold each service card in view so the user can read the content comfortably
        tl.to({}, { duration: 0.8 });
      }
      tl.to({}, { duration: 1 });
      // 1. After all service cards finish, slide ReclaimLifeSection overlay up to cover the viewport
      // if (reclaimWrapperRef.current) {
      //   tl.to(
      //     reclaimWrapperRef.current,
      //     {
      //       y: "0vh",
      //       duration: 1.2,
      //       ease: "power2.inOut",
      //     }
      //   );
      // }

      // 2. Animate ReclaimLifeSection heading, text, and button into view as the section is revealed
      // if (reclaimHeading && reclaimText && reclaimButton) {
      //   tl.to(
      //     reclaimHeading,
      //     {
      //       delay: 5,
      //       xPercent: 0,
      //       opacity: 1,
      //       duration: 1.0,
      //       ease: "power3.out",
      //     },
      //     "-=0.4"
      //   )
      //     .to(
      //       reclaimText,
      //       {
      //         xPercent: 0,
      //         opacity: 1,
      //         duration: 1.0,
      //         ease: "power3.out",
      //       },
      //       "<"
      //     ).to(
      //       reclaimHeading,
      //       {
      //         filter: "blur(0px)",
      //         delay: 1,
      //         duration: 1.0,
      //         ease: "power3.out",
      //       },
      //     )
      //   // .to(
      //   //   reclaimButton,
      //   //   {
      //   //     xPercent: 0,
      //   //     opacity: 1,
      //   //     filter: "blur(0px)",
      //   //     duration: 1.0,
      //   //     ease: "power3.out",
      //   //   },
      //   //   "<"
      //   // );
      // }

      // // 2. Animate ReclaimLifeSection heading, text, and button into view as the section is revealed
      // if (reclaimHeading && reclaimText && reclaimButton) {
      //   tl.to(
      //     reclaimHeading,
      //     {
      //       xPercent: 0,
      //       opacity: 1,
      //       duration: 1.0,
      //       ease: "power3.out",
      //     },
      //     "-=0.4"
      //   )
      //     .to(
      //       reclaimText,
      //       {
      //         xPercent: 0,
      //         opacity: 1,
      //         duration: 1.0,
      //         ease: "power3.out",
      //       },
      //       "<"
      //     )
      //   // .to(
      //   //   reclaimButton,
      //   //   {
      //   //     xPercent: 0,
      //   //     opacity: 1,
      //   //     filter: "blur(0px)",
      //   //     duration: 1.0,
      //   //     ease: "power3.out",
      //   //   },
      //   //   "<"
      //   // );
      // }
    },
    { scope: outerContainerRef }
  );

  return (
    <div ref={outerContainerRef} data-services-track className="relative w-full h-[490vh] min-[500px]:h-[600vh] sm:h-[1330vh] xl:h-[840vh] fluid:h-[840vh]">
      <div className="sticky top-25 max-sm:top-[76px] 2xs:max-sm:top-[86px] xs:max-sm:top-[91px] md:top-0 lg:top-10 xl:top-0 fluid:top-0 z-10 w-full min-h-dvh overflow-hidden">
        <section
          ref={sectionRef}
          className="relative w-full h-full bg-white sm:pt-30 md:pt-35 lg:pt-10 fluid:pt-[calc(2.5rem+max(0px,100dvh-59.0625rem)*0.65)] flex items-end flex-col"
        >
          <div
            className="relative w-full mx-auto flex flex-row gap-6 pl-5 pr-5 pt-5 md:gap-10 md:pl-10 md:pr-10 lg:gap-16 lg:pl-16 lg:pr-10 xl:gap-24 2xl:pl-[140px] xl:pr-0 fluid:gap-24 fluid:pl-[8.75rem] fluid:pr-0">
            <div className="absolute bottom-0 h-[80%] left-0 w-full" style={{
              background:
                "linear-gradient(-90deg,rgba(84, 84, 84, 0.2) 0%, rgba(219, 236, 239, 0) 77.88%)",
            }}>
            </div>
            <div className="relative w-full flex flex-col lg:flex-row items-center justify-between mb-[150px] max-sm:mb-0 fluid:mb-[9.375rem]">
              <div className="w-full lg:w-1/2 flex flex-col justify-center max-lg:items-center max-lg:text-center pr-0 lg:pr-8 z-10">
                {/* Numbers horizontal track */}
                <div className="overflow-hidden w-[140px] sm:w-[160px] md:w-[180px] min-[900px]:w-[250px] lg:w-[200px] xl:w-[250px] 3xl:w-[210px] fluid:w-[13.125rem] mt-[4%]">
                  <div ref={numbersWrapperRef} className="flex flex-row w-full h-full">
                    {servicesData.map((item, index) => (
                      <div key={index} className="w-full h-full shrink-0">
                        <span
                          className="text-[75px] 2xs:text-[90px] xs:text-[100px] sm:text-[120px] md:text-[140px] min-[900px]:text-[170px] lg:text-[120px] xl:text-[200px] fluid:text-[12.5rem] font-Adorage text-[#54545420] leading-none shrink-0 w-full block max-lg:text-center lg:pr-[100px] fluid:pr-[6.25rem] pr-5 max-lg:pr-0"
                        >
                          {item.id}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Titles vertical track: slides share one grid cell, so the track fits the longest slide; bottom-aligned to keep the gap to the description constant */}
                <div className="overflow-hidden grid w-full">
                  <div ref={titlesWrapperRef} className="grid w-full">
                    {servicesData.map((item, index) => (
                      <div key={index} className="col-start-1 row-start-1 flex items-end max-lg:justify-center" style={{ transform: `translateY(${index * 100}%)` }}>
                        <h3 className="text-2xl 2xs:text-[28px] xs:text-[32px] sm:text-[38px] md:text-[44px] min-[900px]:text-[50px] lg:text-[40px] xl:text-[clamp(40px,7.2vh,60px)] fluid:text-[3.75rem] font-Adorage uppercase text-[#545454] leading-tight text-balance">
                          {item.title}
                        </h3>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Descriptions vertical track: sized to the longest slide, top-aligned under the title */}
                <div className="overflow-hidden grid w-full mt-3 md:mt-4 xl:mt-6 fluid:mt-6">
                  <div ref={descriptionsWrapperRef} className="grid w-full">
                    {servicesData.map((item, index) => (
                      <div key={index} className="col-start-1 row-start-1 flex items-start max-lg:justify-center" style={{ transform: `translateY(${index * 100}%)` }}>
                        <p className="text-sm 2xs:text-base xs:text-lg sm:text-xl md:text-2xl min-[900px]:text-3xl lg:text-[24px] xl:text-[clamp(18px,min(1.9vw,3.7vh),35px)] fluid:text-[2.1875rem] text-[#545454] font-Matangi-Regular leading-relaxed pt-2" >
                          <ServiceDescription {...item} />
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right side Images stack */}
              <div className="w-full lg:w-1/2 grid grid-cols-1 grid-rows-1 relative z-10 items-center justify-items-center -mb-[7%]">
                {servicesData.map((item, index) => (
                  <div
                    key={index}
                    ref={(el) => {
                      if (el) imagesRef.current[index] = el;
                    }}
                    className="col-start-1 row-start-1 relative w-full h-full flex items-center justify-center"
                  >
                    <div className="relative rotate-3 flex">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="object-cover w-[280px] h-[320px] max-sm:h-[clamp(190px,calc(100dvh-460px),320px)] max-sm:w-auto max-sm:aspect-[7/8] sm:w-[340px] sm:h-[400px] md:w-[420px] md:h-[500px] min-[900px]:w-[450px] min-[900px]:h-[620px] lg:w-[420px] lg:h-[520px] xl:w-[700px] xl:h-[750px] fluid:w-[43.75rem] fluid:h-[46.875rem] mt-10 max-sm:mt-6 lg:mt-[100px] fluid:mt-[6.25rem]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </section>
        <div className="relative w-full">
          <ReclaimLifeSection />
        </div>
      </div>

    </div>
  );
}


