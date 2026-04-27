import Lenis from "@studio-freight/lenis";

const lenis = new Lenis({
  duration: 1.1,
  smoothWheel: true,
  syncTouch: false,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
});

let rafId = null;

const raf = (time) => {
  lenis.raf(time);
  rafId = requestAnimationFrame(raf);
};

if (typeof window !== "undefined" && rafId === null) {
  rafId = requestAnimationFrame(raf);
}

export default lenis;
