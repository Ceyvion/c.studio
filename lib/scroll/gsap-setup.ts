import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

let configured = false;

export function ensureGsap() {
  if (configured) return { gsap, ScrollTrigger };

  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
  configured = true;

  return { gsap, ScrollTrigger };
}

