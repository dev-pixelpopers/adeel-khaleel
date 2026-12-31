"use client";
import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

interface MediaTextSectionProps {
  title: string;
  image: string;
  imageAlt: string;
  paragraphs: string[];
  listIntro?: string;
  list?: string[];
  closing?: string;
  /** Puts the image on the right instead of the left */
  reversed?: boolean;
}

export default function MediaTextSection({
  title,
  image,
  imageAlt,
  paragraphs,
  listIntro,
  list,
  closing,
  reversed = false,
}: MediaTextSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const scrollTrigger = { trigger: sectionRef.current, start: "top 75%" };
      gsap.from(imageRef.current, {
        opacity: 0,
        xPercent: reversed ? 8 : -8,
        duration: 1,
        ease: "power3.out",
        scrollTrigger,
      });
      gsap.from(textRef.current, {
        opacity: 0,
        xPercent: reversed ? -8 : 8,
        duration: 1,
        ease: "power3.out",
        scrollTrigger,
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative z-0 w-full bg-white py-14 md:py-20 px-6 md:px-12 select-none overflow-x-hidden"
    >
      <div
        className={`max-w-[1200px] mx-auto flex flex-col ${
          reversed ? "xl:flex-row-reverse" : "xl:flex-row"
        } items-center gap-10 xl:gap-16`}
      >
        <div ref={imageRef} className="w-full max-w-[720px] xl:max-w-none xl:w-1/2">
          <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-[#EBE3C8]">
            <img
              src={image}
              alt={imageAlt}
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
        </div>

        <div ref={textRef} className="w-full xl:w-1/2 max-xl:text-center">
          <h2 className="text-[#545454] font-Adorage uppercase text-[30px] sm:text-[38px] md:text-[44px] leading-[1.1] tracking-tight">
            {title}
          </h2>
          <div className="mt-5 space-y-4 text-[#555555] font-Matangi-Regular text-base sm:text-lg leading-relaxed">
            {paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
            {listIntro && <p className="font-Matangi-Bold">{listIntro}</p>}
            {list && (
              <ul className="space-y-3 max-xl:inline-block max-xl:text-left">
                {list.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <svg
                      className="w-5 h-5 mt-1 shrink-0 text-[#8E6C36]"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >
                      <path
                        d="M5 13l4 4L19 7"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
            {closing && <p>{closing}</p>}
          </div>
        </div>
      </div>
    </section>
  );
}
