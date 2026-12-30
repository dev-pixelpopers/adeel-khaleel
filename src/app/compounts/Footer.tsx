"use client";
import React, { useState } from "react";

export default function Footer() {

    return (
        <footer className="fluid-chrome w-full bg-[url('/footer-bg.png')] bg-cover bg-center bg-no-repeat text-white pt-16 pb-6 px-6 sm:px-12 lg:px-20 relative isolate select-none [text-shadow:0_1px_3px_rgba(0,0,0,0.45)]">
            {/* Soft dark overlay: the background image still shows, but the
                light areas no longer wash out the white text. Sits behind the
                content (-z-10 inside the isolated footer). */}
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-black/45 via-black/35 to-black/50 pointer-events-none" />

            <div className="max-w-[1680px] chrome:max-w-[calc(var(--fu)*105)] mx-auto grid grid-rows-1 lg:grid-cols-12 gap-10 lg:gap-0 border-b border-white/10 3xs:pb-12 lg:pb-0 xl:pb-12 chrome:pb-12">

                <div className="lg:col-span-3 lg:pr-8 flex flex-col justify-start">
                    <h3 className="font-Adorage text-[28px] sm:text-4xl min-[900px]:text-5xl lg:text-4xl mb-6">
                        Menu
                    </h3>
                    <ul className="space-y-7 font-Matangi-Bold text-sm sm:text-xl min-[900px]:text-2xl lg:text-lg xl:text-xl chrome:text-xl text-white/90">
                        <li><a href="/meet-the-team" className="hover:text-white transition-colors">Meet the Team</a></li>
                        <li><a href="/procedures" className="hover:text-white transition-colors">Procedures</a></li>
                        <li><a href="/pre-operation" className="hover:text-white transition-colors">Pre Operation</a></li>
                        <li><a href="/post-operation" className="hover:text-white transition-colors">Post Operation</a></li>
                        <li><a href="/traveling-for-surgery" className="hover:text-white transition-colors">Traveling for Surgery</a></li>
                        <li><a href="/our-process" className="hover:text-white transition-colors">Our Process</a></li>
                        <li><a href="/services" className="hover:text-white transition-colors">Services</a></li>
                        <li><a href="/faq" className="hover:text-white transition-colors">FAQ's</a></li>
                        <li><a href="/contact" className="hover:text-white transition-colors">Online Appointments</a></li>
                    </ul>
                </div>

                <div className="lg:col-span-4 lg:px-10 lg:border-l border-white/20 flex flex-col space-y-10 lg:space-y-20">


                    <div>
                        <h3 className="font-Adorage text-[28px] sm:text-4xl min-[900px]:text-5xl lg:text-4xl mb-6">
                            Social Media
                        </h3>
                        <ul className="space-y-7 font-Matangi-Bold text-base sm:text-xl min-[900px]:text-2xl lg:text-lg xl:text-xl chrome:text-xl text-white/90">
                            <li><a href="https://www.linkedin.com/in/mohammed-adeel-khaleel-1a6b81153" className="hover:text-white transition-colors">Linked In</a></li>
                            <li><a href="https://www.instagram.com/spinedrkhaleel/" className="hover:text-white transition-colors">Instagram</a></li>
                        </ul>
                    </div>


                    <div>
                        <h3 className="font-Adorage text-[28px] sm:text-4xl min-[900px]:text-5xl lg:text-4xl mb-4">
                            Contact
                        </h3>
                        <div className="space-y-7 font-Matangi-Bold text-sm sm:text-xl min-[900px]:text-2xl lg:text-lg xl:text-xl chrome:text-xl text-white/90">
                            <p>
                                Phone :{" "}
                                <a href="tel:+14699357775" className="hover:text-white transition-colors">
                                    (469) 935 7775
                                </a>
                            </p>
                            <p>
                                Address :{" "}
                                <a
                                    href="https://www.google.com/maps/search/?api=1&query=9559+Dallas+Pkwy+Frisco+TX+75033"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:text-white transition-colors"
                                >
                                    9559 Dallas Pkwy, Frisco, TX 75033
                                </a>
                            </p>
                        </div>
                    </div>

                </div>

                <div className="lg:col-span-5 lg:pl-10 lg:border-l border-white/20 flex flex-col space-y-3">


                    <div>
                        <h3 className="font-Adorage text-[28px] sm:text-4xl min-[900px]:text-5xl lg:text-4xl mb-4">
                            Stay Connected
                        </h3>
                        <p className="font-Matangi-Regular text-sm sm:text-lg min-[900px]:text-xl lg:text-base xl:text-lg chrome:text-lg leading-relaxed text-white/85 max-w-[91%]">
                            Dr. Mohammed Adeel Khaleel provides comprehensive spine care in Frisco, TX, combining clinical expertise, advanced treatment approaches and personalized attention to help patients make informed decisions about their spinal health and overall well-being.
                        </p>
                    </div>

                    <div className="w-full lg:max-w-[91%] mt-25 mb-18">
                        <form className="relative border-b border-white/40 pb-2 flex items-center justify-between">
                            <input
                                type="email"
                                required
                                placeholder="Subscribe email list"
                                className="bg-transparent text-white placeholder-white/90 font-Matangi-Regular text-base md:text-lg min-[900px]:text-xl lg:text-lg outline-none w-full pr-12"
                            />
                            <button
                                type="submit"
                                className="w-10 h-10 bg-[#AD974E] transition-colors flex items-center justify-center shrink-0 ml-2"
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    strokeWidth={2}
                                    stroke="currentColor"
                                    className="w-8 h-8 text-white"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                                </svg>
                            </button>
                        </form>
                        <p className="text-sm md:text-lg lg:text-lg text-center lg:text-end juntify-end text-white mt-8 font-Matangi-Regular">
                            By subscribing you agree to the Privacy Policy
                        </p>
                    </div>


                    <div className="flex flex-wrap items-center gap-3 pt-2 max-[1024px]:justify-center lg:hidden xl:flex chrome:flex chrome:justify-start">
                        <div className="rounded flex items-center justify-center h-14">
                            <img src="/footer-logo (5).png" alt="American Academy of Orthopaedic Surgeons" className="w-full h-full object-cover" />
                        </div>

                        <div className="rounded flex items-center justify-center h-14">
                            <img src="/footer-logo (2).png" alt="NASS" className="w-full h-full object-cover" />
                        </div>

                        <div className="rounded flex items-center justify-center h-14">
                            <img src="/footer-logo (3).png" alt="North American Spine Society" className="w-full h-full object-cover" />
                        </div>

                        <div className="rounded flex items-center justify-center h-14">
                            <img src="/footer-logo (4).png" alt="AAOS" className="w-full h-full object-cover" />
                        </div>

                        <div className="rounded flex items-center justify-center h-14">
                            <img src="/footer-logo (1).png" alt="Apex Orthopedics" className="w h-full object-cover" />
                        </div>
                    </div>

                </div>

            </div>

            <div className="hidden h-[10vh] items-center justify-between lg:flex xl:hidden chrome:hidden w-full ">
                <div className="rounded flex items-center justify-center h-14">
                    <img src="/footer-logo (5).png" alt="American Academy of Orthopaedic Surgeons" className="w-full h-full object-cover" />
                </div>
                <div className="rounded flex items-center justify-center h-14">
                    <img src="/footer-logo (2).png" alt="NASS" className="w-full h-full object-cover" />
                </div>
                <div className="rounded flex items-center justify-center h-14">
                    <img src="/footer-logo (3).png" alt="North American Spine Society" className="w-full h-full object-cover" />
                </div>
                <div className="rounded flex items-center justify-center h-14">
                    <img src="/footer-logo (4).png" alt="AAOS" className="w-full h-full object-cover" />
                </div>
                <div className="rounded flex items-center justify-center h-14">
                    <img src="/footer-logo (1).png" alt="Apex Orthopedics" className="w h-full object-cover" />
                </div>
            </div>

            <div className="max-w-[1440px] chrome:max-w-[calc(var(--fu)*90)] mx-auto pt-6 text-center">
                <p className="text-[12px] md:text-xl font-Matangi-Regular text-white/80">
                    © 2026, Mohammed Adeel Khaleel, MD. All Rights Reserved.
                </p>
            </div>

        </footer>
    );
}
