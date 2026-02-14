import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

// Initialize GSAP
gsap.registerPlugin(ScrollTrigger);

// Initialize Lenis Smooth Scroll
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  orientation: 'vertical',
  gestureOrientation: 'vertical',
  smoothWheel: true,
  wheelMultiplier: 1,
  smoothTouch: false,
  touchMultiplier: 2,
  infinite: false,
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

// Hero Animations
const heroTl = gsap.timeline({
  defaults: { ease: 'power4.out', duration: 1.5 }
});

heroTl
  .from('.hero-title', {
    y: 100,
    opacity: 0,
    stagger: 0.2,
  })
  .from('.hero-subtitle', {
    y: 50,
    opacity: 0,
  }, "-=1")
  .from('.hero-subtitle', {
    scale: 0.95,
  }, "-=1.5")
  .from('header', {
    y: -100,
    opacity: 0,
  }, "-=1.2");

// Feature Cards Animation
gsap.from('.feature-card', {
  scrollTrigger: {
    trigger: '#services',
    start: 'top 80%',
  },
  y: 60,
  opacity: 0,
  stagger: 0.2,
  duration: 1,
  ease: 'power3.out',
});

// Pipeline Animation
gsap.to('.pipeline-animation', {
  scrollTrigger: {
    trigger: '.pipeline-animation',
    start: 'top bottom',
    end: 'bottom top',
    scrub: 1,
  },
  xPercent: -20,
});

// Magnetic Buttons (Subtle Effect)
const buttons = document.querySelectorAll('.btn-premium');
buttons.forEach(btn => {
  btn.addEventListener('mousemove', (e) => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    gsap.to(btn, {
      x: x * 0.2,
      y: y * 0.2,
      scale: 1.05,
      duration: 0.3,
      ease: 'power3.out'
    });
  });
  
  btn.addEventListener('mouseleave', () => {
    gsap.to(btn, {
      x: 0,
      y: 0,
      scale: 1,
      duration: 0.5,
      ease: 'elastic.out(1, 0.3)'
    });
  });
});

// Image Reveal Effects
gsap.utils.toArray('.glass').forEach((card) => {
  gsap.from(card, {
    scrollTrigger: {
      trigger: card,
      start: 'top 90%',
    },
    opacity: 0,
    scale: 0.95,
    duration: 1.5,
    ease: 'power2.out',
  });
});

console.log('Waxon Website Loaded Successfully');
