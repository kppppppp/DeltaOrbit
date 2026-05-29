/**
 * DeltaOrbit — Animation Presets
 * Shared GSAP + Framer Motion animation utilities
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/* ─── Framer Motion Variants ─── */

export const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] }
  }
};

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.6, ease: 'easeOut' }
  }
};

export const fadeLeft = {
  hidden: { opacity: 0, x: -50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] }
  }
};

export const fadeRight = {
  hidden: { opacity: 0, x: 50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] }
  }
};

export const scaleUp = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] }
  }
};

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 }
  }
};

export const staggerFast = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.07, delayChildren: 0.05 }
  }
};

export const pullQuoteReveal = {
  hidden: { opacity: 0, y: 30, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] }
  }
};

export const lineDrawRight = {
  hidden: { scaleX: 0, originX: 0 },
  visible: {
    scaleX: 1,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }
  }
};

/* Page-level transitions */
export const pageVariants = {
  initial: { opacity: 0, y: 18 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] }
  },
  exit: {
    opacity: 0,
    y: -14,
    transition: { duration: 0.28, ease: [0.16, 1, 0.3, 1] }
  }
};

/* ─── GSAP Scroll Reveal Helper ─── */

/**
 * Attach a GSAP ScrollTrigger fade-up reveal to a list of elements.
 * Returns cleanup function.
 */
export function gsapScrollReveal(elements, options = {}) {
  const {
    y = 50,
    duration = 0.9,
    stagger = 0.12,
    start = 'top 85%',
    ease = 'power3.out',
    delay = 0
  } = options;

  const targets = Array.isArray(elements)
    ? elements.filter(Boolean)
    : elements ? [elements] : [];

  if (targets.length === 0) return () => {};

  const anim = gsap.fromTo(
    targets,
    { opacity: 0, y },
    {
      opacity: 1,
      y: 0,
      duration,
      stagger,
      ease,
      delay,
      scrollTrigger: {
        trigger: targets[0],
        start,
        once: true
      }
    }
  );

  return () => {
    anim.kill();
    ScrollTrigger.getAll().forEach(t => t.kill());
  };
}

/**
 * GSAP parallax on scroll — moves element slower than scroll speed.
 */
export function gsapParallax(element, { speed = 0.4, start = 'top bottom', end = 'bottom top' } = {}) {
  if (!element) return () => {};

  const anim = gsap.to(element, {
    yPercent: speed * -100,
    ease: 'none',
    scrollTrigger: {
      trigger: element,
      start,
      end,
      scrub: true
    }
  });

  return () => anim.kill();
}

/**
 * Word-by-word staggered reveal using GSAP.
 * Wraps each word in a span, then animates.
 */
export function gsapWordReveal(element, options = {}) {
  if (!element) return () => {};
  const { duration = 0.8, stagger = 0.06, delay = 0, ease = 'power4.out' } = options;

  const text = element.textContent;
  const words = text.split(' ');
  element.innerHTML = words
    .map(w => `<span class="gsap-word" style="display:inline-block;overflow:hidden"><span class="gsap-word-inner" style="display:inline-block">${w}</span></span>`)
    .join(' ');

  const spans = element.querySelectorAll('.gsap-word-inner');

  gsap.set(spans, { y: '110%', opacity: 0 });

  const anim = gsap.to(spans, {
    y: '0%',
    opacity: 1,
    duration,
    stagger,
    delay,
    ease,
    scrollTrigger: {
      trigger: element,
      start: 'top 88%',
      once: true
    }
  });

  return () => anim.kill();
}
