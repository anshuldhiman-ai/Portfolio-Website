'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Canonical Lenis + GSAP ScrollTrigger synchronization.
 * Drives Lenis strictly from gsap.ticker (seconds -> ms) with lagSmoothing(0)
 * so ScrollTrigger pins and scrubbed 3D camera transforms stay 100% locked at 60fps.
 */
export function useSmoothScroll(enabled: boolean = true) {
  useEffect(() => {
    if (!enabled) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    // 1. Update ScrollTrigger on every Lenis scroll event
    lenis.on('scroll', ScrollTrigger.update);

    // 2. Drive Lenis from GSAP's ticker (GSAP passes seconds, Lenis expects ms)
    const update = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(update);

    // 3. Disable GSAP catch-up lag smoothing to prevent scroll jitter
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(update);
      lenis.destroy();
    };
  }, [enabled]);
}
