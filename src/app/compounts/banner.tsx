"use client";
import React, { useRef, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import AdvancedSpineSection from "./advancedspinesection";
import { usePreloader } from "./Preloader";

gsap.registerPlugin(ScrollTrigger);

export default function Banner() {
  const bannerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const leftTextRef = useRef<HTMLDivElement>(null);
  const rightTextRef = useRef<HTMLDivElement>(null);
  const mainBannerImage = useRef<HTMLDivElement>(null);
  const ellipseRef = useRef<HTMLImageElement>(null);
  const introTlRef = useRef<gsap.core.Timeline | null>(null);
  const { isComplete: isPreloaderComplete } = usePreloader();

  useGSAP(
    () => {
      if (!bannerRef.current || !headingRef.current) return;

      gsap.set(headingRef.current, {
        rotate: -21,
        scale: 1.5,
        opacity: 0,
      });

      gsap.set([leftTextRef.current, rightTextRef.current], {
        opacity: 0,
        xPercent: 21,
      });

      gsap.set(mainBannerImage.current, {
        clipPath: "inset(100% 0% 0% 0%)",
      });

      const headerEl = document.querySelector(".header");
      if (headerEl) {
        gsap.set(headerEl, { yPercent: -100, opacity: 0 });
      }

      const spineHeading = bannerRef.current.querySelector(".advanced-spine-heading");
      const spineParagraph = bannerRef.current.querySelector(".advanced-spine-paragraph");

      if (spineHeading) {
        gsap.set(spineHeading, { xPercent: 20, opacity: 0 });
      }
      if (spineParagraph) {
        gsap.set(spineParagraph, { xPercent: -20, opacity: 0 });
      }

      //  const tl = gsap.timeline({
      //   scrollTrigger: {
      //     trigger: bannerRef.current,
      //     start: "top top",
      //     end: "bottom bottom",
      //     scrub: 1.2,
      //   },
      // });

      const tl = gsap.timeline({ paused: true });

      tl.to(ellipseRef.current, {
        scale: 1,
        duration: 1.5,
        ease: "power3.out",
      },
        "+=0.6")
        .to(
          headingRef.current,
          {
            opacity: 1,
            rotate: 0,
            scale: 1,
            duration: 1,
            ease: "power3.out",
          },
          "<"
        )
        .to(
          leftTextRef.current,
          {
            opacity: 1,
            xPercent: 0,
            duration: 1,
            ease: "power3.out",
          },
          ">"
        )
        .to(
          rightTextRef.current,
          {
            opacity: 1,
            xPercent: 0,
            duration: 1,
            ease: "power3.out",
          },
          "<"
        )
        .to(
          mainBannerImage.current,
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.5,
            ease: "power3.out",
          },
          "<"
        )
        .to(
          headerEl,
          {
            opacity: 1,
            yPercent: 0,
            duration: 1,
            ease: "power2.out",
          },
          "<"
        )
      // Hold phase so user can read the completed hero banner before it slides up
      // .to({}, { duration: 1.5 })
      // // 6. Slide Banner section UP out of view to reveal AdvancedSpineSection
      // .to(
      //   sectionRef.current,
      //   {
      //     yPercent: -100,
      //     duration: 2,
      //     ease: "power2.inOut",
      //   }
      // )
      // // Hide Header simultaneously as Banner section slides UP out of view
      // .to(
      //   headerEl,
      //   {
      //     yPercent: -100,
      //     opacity: 0,
      //     duration: 1.5,
      //     ease: "power2.in",
      //   },
      //   "<"
      // );

      if (spineHeading && spineParagraph) {
        tl.to(
          spineHeading,
          {
            xPercent: 0,
            opacity: 1,
            duration: 1.2,
            ease: "power3.out",
          },
          "-=1.2"
        ).to(
          spineParagraph,
          {
            xPercent: 0,
            opacity: 1,
            duration: 1.2,
            ease: "power3.out",
          },
          "<"
        );
      }

      // const scrollTl = gsap.timeline({
      //   scrollTrigger: {
      //     trigger: bannerRef.current,
      //     start: "top top",
      //     end: "bottom bottom",
      //     scrub: 1.2,
      //   },
      // });

      // scrollTl
      // .to(
      //   headerEl,
      //   {
      //     opacity: 1,
      //     yPercent: 0,
      //     duration: 1,
      //     ease: "power2.out",
      //   }
      // )
      // .to(
      //   sectionRef.current,
      //   {
      //     yPercent: -100,
      //     duration: 3,
      //     ease: "power2.out",
      //   }
      // )
      // .to(
      //   headerEl,
      //   {
      //     yPercent: -100,
      //     opacity: 0,
      //     ease: "none",
      //   },
      //   "<"
      // );

      introTlRef.current = tl;
    },
    { scope: bannerRef }
  );

  // Only start the intro once the preloader has finished
  useGSAP(
    () => {
      if (!isPreloaderComplete || !bannerRef.current) return;

      ScrollTrigger.create({
        trigger: bannerRef.current,
        start: "top 99%",
        onEnter: () => {
          introTlRef.current?.play();
        },
      });
    },
    { dependencies: [isPreloaderComplete], scope: bannerRef }
  );

  return (
    /* Outer container defines the 200vh scroll track */
    <div ref={bannerRef} className="relative w-full">
      {/* Scroll track: the pinned AdvancedSpineSection (one screen) + the hero
          (pulled up over it) + one screen of spacer. Sizing it from the hero's
          real height keeps the section behind it still until the hero has fully
          left, even where the hero is taller than the screen (short phones). */}

      {/* SECTION 2 (REVEALED): Locked to top of viewport behind Section 1 */}
      <AdvancedSpineSection />

      {/* SECTION 1 (BANNER): Sits on top (z-10) and pulls up over Section 2 initially */}
      <section
        ref={sectionRef}
        className="relative z-10 w-full h-dvh max-lg:h-auto max-lg:min-h-dvh lg:h-dvh bg-cover bg-center bg-no-repeat overflow-hidden flex max-lg:flex-col items-end max-lg:items-center justify-center max-lg:justify-start max-lg:pt-[108px] md:max-lg:pt-[150px] min-[900px]:max-lg:pt-[185px] max-lg:pb-6 md:max-lg:pb-10 xl:px-[60px] 2xl:px-[120px] fluid:px-[7.5rem] -mt-[100vh] fluid:[--ex:max(0px,calc(100dvh-59.0625rem))] fluid:[--wx:max(0px,calc(364px-28rem))]"
        style={{ backgroundImage: "url('/banner-bg.jpg')" }}
      >
        <div className="absolute top-0 left-0 flex justify-center w-full">

          <img ref={ellipseRef}
            src="/banner-ellipse.png"
            alt="Ellipse"
            className="object-contain w-[50%] lg:w-auto fluid:w-[64.875rem] fluid:max-w-none lg:scale-50"
          />
        </div>

        <div className="relative w-full lg:min-h-[720px] fluid:min-h-[45rem] flex max-lg:flex-col max-lg:flex-1 items-center justify-center max-lg:justify-start">
          <div className="lg:absolute top-0 lg:inset-0 flex flex-col max-lg:items-center justify-start lg:justify-center z-0 lg:pt-2 lg:pl-0 xl:pt-[120px] max-[1300px]:px-5 max-[1024px]:w-full fluid:pt-[7.5rem] fluid:px-0 fluid:w-auto fluid:translate-y-[calc(var(--ex)*-0.75)] fluid:max-[1281px]:translate-y-[calc(var(--ex)*-0.5-1.425rem)]">
            <h1 ref={headingRef} className="text-white text-center text-[56px] 3xs:text-[60px] 2xs:text-[72px] xs:text-[78px] min-[500px]:text-[96px] sm:text-[110px] md:text-[140px] min-[900px]:text-[160px] max-lg:leading-[1] lg:text-[174px] xl:text-[200px] 2xl:text-[250px] 3xl:text-[300px] fluid:text-[18.75rem] font-Adorage font-normal lg:leading-[180px] fluid:leading-[11.25rem] lg:text-center drop-shadow-[0_4px_0px_#00000066]">
              Mohammed
            </h1>

            <div ref={leftTextRef} className="flex flex-col max-lg:flex-row max-lg:justify-center max-lg:gap-[0.35em] max-lg:tracking-[0.18em] text-white text-[19px] 2xs:text-[21px] xs:text-[23px] min-[500px]:text-[28px] sm:text-[32px] md:text-[40px] min-[900px]:text-[46px] lg:text-[70px] xl:text-[100px] 2xl:text-[120px] 3xl:text-[140px] fluid:text-[8.75rem] font-Matangi-Light leading-[0.95] mt-1 md:mt-3 lg:mt-4 fluid:max-[1281px]:mt-[calc(1rem+var(--ex)*0.5)] fluid:max-[1281px]:text-[7.25rem] xl:pl-1 fluid:pl-1 drop-shadow-[0_4px_0px_#00000066]">
              <span>ADEEL</span>
              <span>KHALEEL</span>
            </div>
          </div>

          <div ref={mainBannerImage} className="relative z-10 flex justify-center lg:justify-end w-full min-[1100px]:justify-center items-end h-full max-lg:flex-1 max-lg:min-h-[230px] md:max-lg:min-h-[300px] lg:ml-[-0%] max-lg:mt-3 md:max-lg:mt-5 lg:pt-[80%] xl:pt-[20%] fluid:pt-[20%] fluid:justify-center fluid:ml-0 fluid:translate-x-[calc(var(--wx)*-0.35)]">
            <img
              src="/adeel-image.png"
              alt="Dr. Mohammed Adeel Khaleel"
              className="max-lg:absolute max-lg:inset-x-0 max-lg:bottom-0 max-lg:h-full max-lg:w-full lg:h-[850px] xl:h-[600px]  min-[1900px]:h-[750px] fluid:h-[calc(46.875rem+var(--ex)*0.5)] object-contain object-bottom mix-blend-screen"
            />
          </div>

          <div ref={rightTextRef} className="max-lg:relative lg:absolute lg:right-0 xl:right-0 2xl:right-[20px] min-[1900px]:right-[50px] lg:bottom-20 2xl:bottom-20 3xl:bottom-50 fluid:left-[calc(50%+21.375rem-var(--wx)*0.35)] fluid:right-[max(0.5rem,calc(3.125rem-var(--wx)*0.65))] fluid:bottom-auto fluid:top-[calc(100%-30rem)] fluid:translate-y-[calc(var(--ex)*-1)] fluid:max-[1281px]:mt-[calc(var(--ex)*0.5-2.375rem)] z-20 max-lg:w-full max-lg:mx-auto max-lg:px-5 max-lg:pt-4 md:max-lg:pt-6 max-lg:text-center max-w-[480px] md:max-w-[620px] lg:max-w-xs 2xl:max-w-md fluid:max-w-none text-white space-y-2 md:space-y-3 lg:space-y-4 lg:pr-2">
            <h2 className="text-[16px] 2xs:text-[18px] xs:text-[19px] md:text-[26px] min-[900px]:text-[28px] lg:text-3xl fluid:text-3xl max-lg:leading-snug max-lg:tracking-wide fluid:max-w-[27.5rem] font-Matangi-Bold tracking-wider uppercase ">
              Orthopedic Spine Surgeon Serving Dallas & Fort Worth

            </h2>

            <p className="text-[13px] 2xs:text-[14px] md:text-[17px] lg:text-[16px] fluid:text-[max(1rem,13px)] block font-Matangi-Regular text-white/90 leading-relaxed tracking-wide">
              With over a decade of experience, Dr. Khaleel specializes in minimally invasive spine surgery and complex spinal deformity correction. His approach focuses on understanding each patient's condition and developing personalized treatment plans to support mobility, function and quality of life.
            </p>

            {/* Mobile/tablet only: the header hides its booking button below 1024px */}
            <a
              href="/contact"
              className="lg:hidden inline-block mt-2 md:mt-3 border-2 border-white bg-[#8E6C36]/90 text-white font-Matangi-Bold text-sm md:text-lg px-5 md:px-7 py-2.5 md:py-3 rounded-full shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_4px_16px_rgba(0,0,0,0.15)]"
            >
              Book Your Appointment
            </a>
          </div>
        </div>
      </section>

      {/* Scroll room for the pinned section; same unit as its h-screen */}
      <div aria-hidden="true" className="h-screen" />
    </div>
  );
}

