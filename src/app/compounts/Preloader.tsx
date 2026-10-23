"use client";

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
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
// (the preloader's own video is excluded)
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
    if (video.closest("[data-preloader]")) return;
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
  const videoRef = useRef<HTMLVideoElement>(null);
  const skipButtonRef = useRef<HTMLButtonElement>(null);
  const exitingRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  const [assetsReady, setAssetsReady] = useState(false);
  const [videoEnded, setVideoEnded] = useState(false);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  // Fade out preloader overlay to seamlessly reveal the page (runs once)
  const exit = useCallback(() => {
    if (exitingRef.current) return;
    exitingRef.current = true;

    gsap.to(preloaderRef.current, {
      opacity: 0,
      pointerEvents: "none",
      duration: 1.0,
      ease: "power3.inOut",
      onComplete: () => onCompleteRef.current?.(),
    });
  }, []);

  // 1. Lock page scroll while the preloader is visible
  useEffect(() => {
    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = "hidden";

    return () => {
      html.style.overflow = prevOverflow;
      ScrollTrigger.refresh();
    };
  }, []);

  // 2. Track real asset loading (with a timeout fallback)
  useEffect(() => {
    let cancelled = false;
    const timeout = new Promise((resolve) => setTimeout(resolve, MAX_WAIT_MS));

    Promise.race([waitForAssets(), timeout]).then(() => {
      if (!cancelled) setAssetsReady(true);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  // 3. Start the video. Muted is set on the element directly so autoplay is allowed;
  // if playback is blocked or fails, treat it as ended so the preloader can still exit
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.play().catch(() => setVideoEnded(true));
  }, []);

  // 4. Video finished - leave once the site's assets are ready too
  useEffect(() => {
    if (videoEnded && assetsReady) exit();
  }, [videoEnded, assetsReady, exit]);

  // 5. Reveal the skip button once everything has loaded
  useEffect(() => {
    if (!assetsReady || !skipButtonRef.current) return;

    const tween = gsap.fromTo(
      skipButtonRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }
    );

    return () => {
      tween.kill();
    };
  }, [assetsReady]);

  return (
    <div
      ref={preloaderRef}
      data-preloader
      className="fixed inset-0 z-[9999] select-none overflow-hidden bg-black"
    >
      <video
        ref={videoRef}
        src="/videos/banner-video.mp4"
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        muted
        playsInline
        preload="auto"
        onEnded={() => setVideoEnded(true)}
        onError={() => setVideoEnded(true)}
      />

      {assetsReady && (
        <button
          ref={skipButtonRef}
          type="button"
          onClick={exit}
          className="absolute bottom-8 right-8 sm:bottom-12 sm:right-12 z-10 px-8 py-3.5 rounded-full bg-[#8E6C36] border-2 border-white/90 text-white font-Matangi-Bold text-base sm:text-lg tracking-wide shadow-md cursor-pointer opacity-0 transition-[scale] duration-300 hover:scale-105"
        >
          SKIP
        </button>
      )}
    </div>
  );
}
