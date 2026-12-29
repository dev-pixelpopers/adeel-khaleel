// Helpers for the fluid desktop layout (see the "Fluid desktop scaling" block in globals.css).

// Current scale of the layout: 1 at the 1920px design width. It follows the
// root font-size, so on pages without fluid scaling (and below 1024px) it is 1.
export const fluidScale = () =>
  typeof window === "undefined"
    ? 1
    : parseFloat(getComputedStyle(document.documentElement).fontSize) / 16 || 1;

// Converts a pixel value taken from the 1920px design into the current size.
// Use it inside GSAP function values ({ x: () => fpx(100) }) together with
// invalidateOnRefresh, so the value is measured again after a resize.
export const fpx = (px: number) => px * fluidScale();

// Shared breakpoints for gsap.matchMedia(), matching Tailwind's md / lg.
export const MEDIA = {
  mobile: "(max-width: 767px)",
  tablet: "(min-width: 768px) and (max-width: 1023px)",
  desktop: "(min-width: 1024px)",
  belowDesktop: "(max-width: 1023px)",
} as const;
