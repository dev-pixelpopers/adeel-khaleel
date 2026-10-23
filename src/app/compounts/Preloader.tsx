"use client";

import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Safety cap so a slow / broken asset can never keep the preloader up forever
const MAX_WAIT_MS = 10000;

interface PreloaderContextValue {
  isComplete: boolean;
}

const PreloaderContext = createContext<PreloaderContextValue>({ isComplete: false });

// Lets any component (e.g. Banner) wait for the preloader to finish before animating
export function usePreloader() {
  return useContext(PreloaderContext);
}

export function PreloaderProvider({ children }: { children: React.ReactNode }) {
  const [isComplete, setIsComplete] = useState(false);

  return (
    <PreloaderContext.Provider value={{ isComplete }}>
      {!isComplete && <Preloader onComplete={() => setIsComplete(true)} />}
      {children}
    </PreloaderContext.Provider>
  );
}

// Resolves once an element/event fires, or immediately if it already has
function waitForEvent(target: EventTarget, events: string[]) {
  return new Promise<void>((resolve) => {
    const done = () => {
      events.forEach((e) => target.removeEventListener(e, done));
      resolve();
    };
    events.forEach((e) => target.addEventListener(e, done, { once: true }));
  });
}

// Collects everything the page needs before it is shown: window load, fonts,
// <img> tags, CSS background images and videos currently in the DOM
function waitForAssets() {
  const tasks: Promise<unknown>[] = [];

  if (document.readyState !== "complete") {
    tasks.push(waitForEvent(window, ["load"]));
  }

  if (document.fonts) {
    tasks.push(document.fonts.ready);
  }

  // Lazy images only load when scrolled into view, so waiting on them would hang
  document.querySelectorAll("img").forEach((img) => {
    if (img.complete || img.loading === "lazy") return;
    tasks.push(waitForEvent(img, ["load", "error"]));
  });

  const bgUrls = new Set<string>();
  document.querySelectorAll<HTMLElement>("body *").forEach((el) => {
    const bg = getComputedStyle(el).backgroundImage;
    if (!bg || bg === "none") return;
    for (const match of bg.matchAll(/url\(["']?(.*?)["']?\)/g)) {
      bgUrls.add(match[1]);
    }
  });
  bgUrls.forEach((src) => {
    const img = new Image();
    img.src = src;
    if (!img.complete) tasks.push(waitForEvent(img, ["load", "error"]));
  });

  document.querySelectorAll("video").forEach((video) => {
    if (video.preload === "none" || video.readyState >= 3) return;
    tasks.push(waitForEvent(video, ["canplay", "error"]));
  });

  return Promise.all(tasks);
}

interface PreloaderProps {
  onComplete?: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const preloaderRef = useRef<HTMLDivElement>(null);
  const logoWrapperRef = useRef<HTMLDivElement>(null);
  const yellowFillRef = useRef<HTMLDivElement>(null);
  const loadingTextRef = useRef<HTMLDivElement>(null);
  const assetsReadyRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  const [dotCount, setDotCount] = useState(1);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  // 1. Blinking dots logic (. -> .. -> ...)
  useEffect(() => {
    const dotInterval = setInterval(() => {
      setDotCount((prev) => (prev % 3) + 1);
    }, 450);

    return () => clearInterval(dotInterval);
  }, []);

  // 2. Lock page scroll while the preloader is visible
  useEffect(() => {
    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = "hidden";

    return () => {
      html.style.overflow = prevOverflow;
      ScrollTrigger.refresh();
    };
  }, []);

  // 3. Track real asset loading (with a timeout fallback)
  useEffect(() => {
    let cancelled = false;
    const timeout = new Promise((resolve) => setTimeout(resolve, MAX_WAIT_MS));

    Promise.race([waitForAssets(), timeout]).then(() => {
      if (!cancelled) assetsReadyRef.current = true;
    });

    return () => {
      cancelled = true;
    };
  }, []);

  // 4. GSAP Animations: Yellow (#50C878) fills bottom-to-top on a loop until assets are loaded,
  // then the last fill holds and the overlay fades out
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Pulse opacity for the loading text indicator
      gsap.to(loadingTextRef.current, {
        opacity: 0.3,
        duration: 1.0,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      const exit = () => {
        // Fade out preloader overlay to seamlessly reveal the page
        gsap.to(preloaderRef.current, {
          opacity: 0,
          pointerEvents: "none",
          duration: 1.0,
          delay: 0.3,
          ease: "power3.inOut",
          onComplete: () => onCompleteRef.current?.(),
        });
      };

      const loop = gsap.timeline({ repeat: -1 });

      loop
        .set(yellowFillRef.current, {
          clipPath: "inset(100% 0% 0% 0%)",
          opacity: 1,
        })
        .to(yellowFillRef.current, {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.75,
          ease: "power2.out",
        })
        // Logo is fully filled here - if everything has loaded, stop and exit
        .call(() => {
          if (assetsReadyRef.current) {
            loop.pause();
            exit();
          }
        })
        // Otherwise quick fade-out reset before the next cycle
        .to(
          yellowFillRef.current,
          {
            opacity: 0,
            duration: 0.25,
            ease: "power1.inOut",
          },
          "+=0.15"
        );
    }, preloaderRef);

    return () => ctx.revert();
  }, []);

  const dots = ".".repeat(dotCount);

  const maskStyle: React.CSSProperties = {
    WebkitMaskImage: "url('/logo-stripped.png')",
    maskImage: "url('/logo-stripped.png')",
    WebkitMaskSize: "contain",
    maskSize: "contain",
    WebkitMaskRepeat: "no-repeat",
    maskRepeat: "no-repeat",
    WebkitMaskPosition: "center",
    maskPosition: "center",
  };

  return (
    <div
      ref={preloaderRef}
      className="fixed inset-0 z-[9999] flex items-center justify-center select-none overflow-hidden"
      style={{ backgroundColor: "#002329" }}
    >
      {/* Center Logo Container */}
      <div
        ref={logoWrapperRef}
        className="relative w-[300px] sm:w-[500px] md:w-[620px] h-[130px] sm:h-[300px] flex items-center justify-center z-10"
      >
        {/* Base Logo (White) */}
        <div
          className="absolute inset-0 w-full h-full"
          style={{
            ...maskStyle,
            backgroundColor: "#ffffff",
          }}
        />

        {/* Fill Layer (Fills bottom-to-top over white) */}
        <div
          ref={yellowFillRef}
          className="absolute inset-0 w-full h-full"
          style={{
            ...maskStyle,
            backgroundColor: "#50C878",
          }}
        />
      </div>

      {/* Bottom Left Loading Indicator */}
      <div
        ref={loadingTextRef}
        className="absolute bottom-8 left-8 sm:bottom-12 sm:left-12 z-10 flex items-center gap-1 font-Adorage uppercase text-white text-2xl sm:text-3xl md:text-4xl tracking-widest drop-shadow-md"
      >
        <span>LOADING</span>
        <span className="w-12 text-left font-mono">{dots}</span>
      </div>
    </div>
  );
}
