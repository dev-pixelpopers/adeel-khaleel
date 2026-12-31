"use client";
import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger)

// standalone: used on inner pages (e.g. Surgery) where the home banner isn't driving the animation
export default function AdvancedSpineSurgery({ standalone = false }: { standalone?: boolean }) {

    const outerRef = useRef<HTMLElement>(null);
    const sectionRef = useRef<HTMLDivElement>(null);
    const headingRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLParagraphElement>(null);

    useGSAP(() => {
        const isMobile = window.innerWidth < 768;
        gsap.set(sectionRef.current, { overflowY: "hidden" })
        gsap.set(headingRef.current, {
            x: 100,
            opacity: 0
        }
        );
        gsap.set(textRef.current, {
            x: -100,
            opacity: 0
        }
        );

        const tl = gsap.timeline({
            scrollTrigger: standalone
                ? {
                    trigger: outerRef.current,
                    start: "top 80%",
                    toggleActions: "play none none none",
                    // markers: true
                }
                : {
                    trigger: sectionRef.current,
                    start: isMobile ? "bottom 30%" : "+=300",
                    end: isMobile ? "bottom bottom" : "bottom 40%",
                    toggleActions: "play none none reverse",
                    // markers: true
                }
        });

        tl.to(headingRef.current, {
            x: 0,
            opacity: 1,
            duration: 1,
        }).to(textRef.current, {
            x: 0,
            opacity: 1,
            duration: 1,
        }, "<")

        tl.to(sectionRef.current, { overflowY: "auto" })

    });

    return (
        <section ref={outerRef} className="relative z-0 min-h-screen py-16 w-full flex items-center justify-center overflow-hidden">
            <div ref={sectionRef} className="relative top-0 z-10 w-full text-center advanced-spine-section">
                <div className="mx-auto flex flex-col items-center justify-center overflow-x-hidden sm:px-8 md:px-10 lg:px-20">
                    <div ref={headingRef} className="flex flex-col items-center justify-center text-[#545454] font-Adorage uppercase tracking-tight advanced-spine-heading"
                        style={{
                            opacity: 0
                        }}
                    >
                        <h2 className="text-[55px] 3xs:text-[60px] xs:text-[70px] min-[500px]:text-[80px] sm:text-[90px] md:text-[120px] min-[900px]:text-[130px] lg:text-[10.4vw] min-[1440px]:text-[min(250px,calc(20.8vw-150px))] font-normal leading-[1]">
                            ADVANCED
                        </h2>
                        {/* One line on every screen: the line is ~14x as wide as its font size, so the
                            size is the available width / 14.6 (minus the side padding at each
                            breakpoint), capped at the 120px design size. */}
                        <h3 className="whitespace-nowrap text-[min(120px,calc((100vw-2rem)/14.6))] sm:text-[min(120px,calc((100vw-4rem)/14.6))] md:text-[min(120px,calc((100vw-5rem)/14.6))] lg:text-[5vw] min-[1440px]:text-[min(120px,calc(10vw-72px))] font-normal leading-none">
                            Techniques in Spine Surgery
                        </h3>
                    </div>
                    <p ref={textRef} className=" max-w-[280px] 3xs:max-w-[350px] xs:max-w-[350px] min-[500px]:max-w-[480px] sm:max-w-[600px] md:max-w-[700px] min-[900px]:max-w-[800px] lg:max-w-[850px] xl:max-w-[89%] mt-8 md:mt-10 text-base 2xs:text-lg xs:text-xl sm:text-[24px] lg:text-[20px] min-[1440px]:text-[clamp(22px,calc(2vw-7px),32px)] text-[#555555] font-Matangi-Bold font-normal leading-relaxed advanced-spine-paragraph"
                        style={{
                            opacity: 0
                        }}
                    >
                        Spine surgery requires a thorough understanding of spinal anatomy, the underlying condition and each patient's functional needs. Dr. Khaleel's surgical approach focuses on addressing the source of symptoms while preserving surrounding healthy tissue wherever possible. Techniques such as endoscopic spine surgery use small incisions and specialized visualization to access affected areas of the spine. Surgical recommendations are based on clinical findings, diagnostic imaging and individual treatment goals.
                    </p>
                </div>
            </div>
        </section>
    );
}
