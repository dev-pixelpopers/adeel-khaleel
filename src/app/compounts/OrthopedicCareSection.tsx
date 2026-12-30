"use client";
import React, { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { fpx } from "./fluid";

gsap.registerPlugin(ScrollTrigger);

const conditionsData = [
    {
        id: 1,
        title: "NECK & BACK PAIN",
        description:
            "Personalized care for acute and chronic neck and back pain, focused on identifying underlying causes, relieving discomfort and improving everyday mobility.",
        image: "/neck-n-back.jpeg",
    },
    {
        id: 2,
        title: "SCOLIOSIS",
        description:
            "Specialized evaluation and treatment for abnormal spinal curvature, focused on managing symptoms, improving spinal alignment and supporting long-term physical function.",
        image: "/SCOLIOSIS.png",
    },
    {
        id: 3,
        title: "SPORTS INJURY",
        description:
            "Targeted treatment for sports-related spinal injuries, focused on restoring mobility, addressing underlying damage and supporting a safe return to physical activity.",
        image: "/SPORTS.png",
    },
    {
        id: 4,
        title: "SPINE TRAUMA",
        description:
            "Comprehensive care for traumatic spinal injuries and fractures, focused on restoring spinal stability, protecting neurological function and supporting long-term physical recovery.",
        image: "/SPINE.png",
    },
    {
        id: 5,
        title: "HERNIATED DISC",
        description:
            "Personalized treatment for herniated discs, focused on relieving nerve compression, reducing associated pain, restoring mobility and supporting long-term spinal health.",
        // Same photo the Herniated Disc page uses
        image: "/service-1.png",
    },
];

export default function OrthopedicCareSection() {
    const [activeId, setActiveId] = useState<number | null>(null);

    const sectionRef = useRef<HTMLElement>(null);
    const headingRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLParagraphElement>(null);

    useGSAP(
        () => {
            gsap.set(headingRef.current, {
                xPercent: 20,
                opacity: 0,
            });

            gsap.set(textRef.current, {
                xPercent: -20,
                opacity: 0,
            });

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 65%",
                    // 350px of the 1920 design, scaled to the current screen
                    end: () => `+=${fpx(500)}`,
                    invalidateOnRefresh: true,
                    scrub: 1.5,
                },
            });

            tl.to(headingRef.current, {
                xPercent: 0,
                opacity: 1,
                duration: 1,
                ease: "power3.out",
            }).to(
                textRef.current,
                {
                    xPercent: 0,
                    opacity: 1,
                    duration: 1,
                    ease: "power3.out",
                },
                "<"
            );
        },
        { scope: sectionRef }
    );

    return (
        <section ref={sectionRef} className="w-full bg-white py-20 min-[900px]:py-30 px-6 md:px-12 select-none overflow-x-hidden">

            <div className="w-full text-center md:mb-55 flex flex-col items-center justify-center">
                <div ref={headingRef} className="flex flex-col items-center justify-center text-[#545454] font-Adorage uppercase tracking-tight">
                    <h2 className="text-2xl 2xs:text-[28px] xs:text-[32px] min-[500px]:text-[42px] sm:text-[45px] md:text-[60px] min-[900px]:text-[77px] lg:text-[82px] fluid:text-[5.125rem] font-normal leading-[0.95]">
                        Specialized Orthopedic Care for
                    </h2>
                    <h3 className="text-2xl 2xs:text-[28px] xs:text-[32px] min-[500px]:text-[42px] sm:text-[45px] md:text-[60px] min-[900px]:text-[77px] lg:text-[82px] fluid:text-[5.125rem] font-normal xs:leading-[1] mt-2">
                        Neck and Spine Conditions
                    </h3>
                </div>

                <p ref={textRef} className="md:max-w-[600px] min-[900px]:max-w-[770px] lg:max-w-[800px] xl:max-w-[1000px] fluid:max-w-[62.5rem] my-8 md:mt-7 text-sm 2xs:text-base xs:text-lg sm:text-[20px] md:text-[25px] fluid:text-[1.5625rem] text-[#555555] font-Matangi-Bold font-normal leading-relaxed md:leading-[45px] fluid:leading-[2.8125rem]">
                    From persistent neck and back pain to herniated discs, spinal injuries and complex deformities, Dr. Khaleel provides specialized care for a range of spinal conditions. His approach emphasizes accurate diagnosis, appropriate treatment selection and long-term spinal health. Explore the conditions we treat below.
                </p>
            </div>


            <div className="mx-auto flex flex-col lg:flex-row gap-8 h-full rounded-[8px] lg:h-[720px] fluid:h-[45rem] w-full justify-center min-[500px]:px-10 sm:px-0">
                {conditionsData.map((card) => {
                    const isOpen = activeId === card.id;

                    return (
                        <div
                            key={card.id}
                            onClick={() => setActiveId(isOpen ? null : card.id)}
                            className={`relative cursor-pointer overflow-hidden h-full transition-all duration-500 lg:duration-900 ease-in-out flex flex-col justify-end rounded-lg lg:rounded-none  ${isOpen
                                ? "h-[35vh] 3xs:h-[42vh] 2xs:h-[50vh] md:h-[70vh] lg:h-full lg:w-[680px] fluid:w-[42.5rem] w-full "
                                : "h-[7vh] 3xs:h-[12vh] 2xs:h-[18vh] md:h-[30vh] lg:h-full lg:w-[240px] fluid:w-[15rem] w-full lg:hover:opacity-95"
                                }`}
                        >
                            <img
                                src={card.image}
                                alt={card.title}
                                className="absolute inset-0 w-full h-full bg-amber-50 object-cover lg:object-left  rounded-lg lg:rounded-none"
                            />
                            <div className="absolute inset-0 lg:bg-gradient-to-r from-white/95 via-white/0 to-transparent pointer-events-none" />
                            <div
                                className={`relative z-10 text-left transition-all duration-400  ${isOpen ? " translate-y-[0%] pt-[20px] lg:pt-0" : "translate-y-[75%] 2xs:translate-y-[70%] md:translate-y-[60%] lg:translate-y-[0%] pt-[4px] lg:pt-0"} lg:transition-all lg:duration-900 ease-in-out lg:pt-[30px] fluid:pt-[1.875rem] max-h-[200px] fluid:max-h-[12.5rem] md:pl-[32px] lg:px-[10px] fluid:px-[0.625rem]`}
                            >
                                <div className={`absolute z-0 top-0 left-0 w-full h-full bg-white/50 backdrop-blur-md duration-900 ${isOpen ? "lg:delay-600 lg:translate-y-[0%]" : "lg:translate-y-[100%]"}`}>

                                </div>
                                <h4
                                    className={`relative font-Adorage uppercase text-[#8E6C36] whitespace-nowrap lg:transition-transform lg:duration-900 lg:ease-in origin-left pb-2 lg:pb-0 ml-[10px] xs:ml-[20px] sm:ml-[32px] fluid:ml-[2rem] ${isOpen
                                        ? "text-xl 2xs:text-2xl xs:text-[28px] md:text-[57px] fluid:text-[3.5625rem] leading-tight lg:rotate-0"
                                        : "text-xl 2xs:text-2xl xs:text-[28px] md:text-[57px] fluid:text-[3.5625rem] lg:-rotate-90"
                                        }`}
                                >
                                    {card.title}
                                </h4>
                                <div className={`relative overflow-hidden w-full pl-[10px] xs:pl-[20px] sm:pl-[32px] fluid:pl-[2rem] mb-[10px] lg:mb-[30px] fluid:mb-[1.875rem] ${isOpen ? "lg:duration-900 lg:delay-900 lg:opacity-100" : "lg:duration-300 lg:opacity-0"}`} >
                                    <p className="text-gray-600 font-Matangi-Regular text-sm xs:text-base md:text-[19px] fluid:text-[1.1875rem] leading-relaxed max-w-2xl">
                                        {card.description}
                                    </p>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

        </section>
    );
}
