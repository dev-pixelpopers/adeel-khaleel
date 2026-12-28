"use client";
import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

interface InfoCardGridProps {
  items: { title: string; description: string }[];
}

// Two-column grid of gold gradient text cards
export default function InfoCardGrid({ items }: InfoCardGridProps) {
  const gridRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from(".info-card", {
        opacity: 0,
        yPercent: 15,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: gridRef.current, start: "top 82%" },
      });
    },
    { scope: gridRef }
  );

  return (
    <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {items.map((item) => (
        <div
          key={item.title}
          className="info-card rounded-2xl border border-[#EBE3C8] p-7"
          style={{
            background:
              "linear-gradient(180deg, #f6efd9 0%, rgba(255,255,255,1) 101.88%)",
          }}
        >
          <h3 className="text-[#545454] font-Adorage uppercase text-[22px] sm:text-[24px] leading-snug">
            {item.title}
          </h3>
          <p className="mt-3 text-[#555555] font-Matangi-Regular text-base leading-relaxed">
            {item.description}
          </p>
        </div>
      ))}
    </div>
  );
}
