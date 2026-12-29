"use client";
import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Scroll position at which `el` (inside the Services sticky block) reaches
// `viewportFraction` of the viewport height (1 = bottom edge, 0 = top edge).
// Falls back to a normal "top <fraction>%" trigger elsewhere.
function revealScrollY(el: HTMLElement | null, viewportFraction = 0.85): number | string {
  const track = el?.closest<HTMLElement>("[data-services-track]");
  const sticky = track?.firstElementChild as HTMLElement | null;
  if (!el || !track || !sticky) return `top ${Math.round(viewportFraction * 100)}%`;

  const trackTop = track.getBoundingClientRect().top + window.scrollY;
  const stickyTop = parseFloat(getComputedStyle(sticky).top) || 0;
  // Scroll position where the sticky block stops sticking and starts moving up
  const stickyEnd = trackTop + track.offsetHeight - sticky.offsetHeight - stickyTop;
  const offsetInSticky = el.getBoundingClientRect().top - sticky.getBoundingClientRect().top;

  return Math.max(0, stickyEnd + stickyTop + offsetInSticky - window.innerHeight * viewportFraction);
}

export default function ReclaimLifeSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const buttonRef = useRef<HTMLDivElement>(null);
  const reclaimRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!containerRef.current) return;

      gsap.set(headingRef.current, {
        xPercent: 20,
        opacity: 0,
        filter: "blur(12px)",
      });

      gsap.set(textRef.current, {
        xPercent: -20,
        opacity: 0,
        filter: "blur(12px)",
      });

      gsap.set(buttonRef.current, {
        yPercent: 30,
        opacity: 0,
        filter: "blur(8px)",
      });

      // Tied to scroll (scrub) instead of playing on a timer: the reveal moves
      // with the page, so it is always complete by the time the heading has
      // risen to 35% of the screen, however fast someone scrolls, and it
      // reverses smoothly when scrolling back up.
      const tl = gsap.timeline({
        defaults: { ease: "power2.out" },
        scrollTrigger: {
          trigger: sectionRef.current,
          // This section sits inside the Services sticky block, so its layout
          // position doesn't match where it appears on screen. These work out
          // the real scroll positions from the actual sizes, on every screen.
          start: () => revealScrollY(sectionRef.current, 1),
          end: () => revealScrollY(sectionRef.current, 0.35),
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });

      // Heading and text slide in and fade up
      tl.to(headingRef.current, { xPercent: 0, opacity: 1, duration: 0.6 }, 0)
        .to(textRef.current, { xPercent: 0, opacity: 1, duration: 0.6 }, 0)
        // ...and come into focus while they settle
        .to([headingRef.current, textRef.current], { filter: "blur(0px)", duration: 0.5 }, 0.35)
        // Button rises in last
        .to(buttonRef.current, { yPercent: 0, opacity: 1, filter: "blur(0px)", duration: 0.5 }, 0.5);
    },
    { scope: containerRef }
  );

  return (
    <>
      <div ref={containerRef} className="relative w-full ">
        <section
          className="relative w-full min-h-[50vh] sm:min-h-[80vh] lg:min-h-[100vh] xl:min-h-dvh fluid:min-h-dvh bg-cover bg-center bg-no-repeat flex items-center justify-center py-16 px-5 sm:py-20 sm:px-8 md:px-12 text-center select-none overflow-hidden xl:min-h-dvh  mt-[-7%]"
          style={{ backgroundImage: "url('/reclaimlife-bg.png')" }}
        >
          <div ref={sectionRef} className="relative top-0 mx-auto flex flex-col items-center justify-center z-10 pt-[20px] sm:pt-[100px] md:pt-[130px] lg:pt-[130px] xl:pt-[200px] fluid:pt-[12.5rem]">
            <h2
              ref={headingRef}
              className="text-white font-Adorage uppercase text-2xl 2xs:text-[28px] xs:text-[32px] sm:text-[46px] md:text-[56px] min-[900px]:text-[75px] lg:text-[70px] xl:text-[90px] 2xl:text-[110px] fluid:text-[6.875rem] max-w-[360px] sm:max-w-[600px] md:max-w-[800px] lg:max-w-[1100px] xl:max-w-[1400px] 2xl:max-w-[1600px] fluid:max-w-[100rem] font-normal leading-[1.05] drop-shadow-[0_4px_0px_#00000066]"
            >
              Take the Next Step Toward <br className="hidden sm:block" /> Better Spine Health
            </h2>

            <p
              ref={textRef}
              className=" mt-5 sm:mt-6 md:mt-8 text-white/95 font-Matangi-Medium font-normal leading-relaxed text-sm 2xs:text-base sm:text-lg md:text-2xl min-[900px]:text-3xl lg:text-2xl xl:text-3xl 2xl:text-3xl 3xl:text-[40px] fluid:text-[2.5rem] max-w-[350px] sm:max-w-[600px] md:max-w-[850px] lg:max-w-[1100px] xl:max-w-[1300px] fluid:max-w-[81.25rem]"
            >
              Looking for a spine surgeon near me? Consult with Dr. Khaleel to understand your condition, explore treatment options and make informed decisions about your spine health.
            </p>

            <div ref={buttonRef} className=" mt-7 sm:mt-9 md:mt-12 lg:mt-18">
              <a href="/contact" rel="noopener noreferrer">
                <button className=" px-6 py-3 sm:px-8 sm:py-3.5 md:px-10 md:py-4 lg:px-15 lg:py-5 rounded-full bg-[#8C6D3B] border-2 border-white/90 text-white font-sans font-medium tracking-wide text-sm sm:text-base md:text-xl min-[900px]:text-2xl lg:text-xl shadow-lg cursor-pointer">
                  Schedule Your Consultation
                </button>
              </a>
            </div>
          </div>
        </section>
      </div>
      <div ref={reclaimRef}>

      </div>
    </>
  );
}
