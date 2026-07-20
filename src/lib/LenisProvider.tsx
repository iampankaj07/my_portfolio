import React, { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

export const LenisProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    useEffect(() => {
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
        if (reduce.matches) return;

        const lenis = new Lenis({
            duration: 1.2,
            easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        });

        function raf(time: number) {
            lenis.raf(time);
            ScrollTrigger.update();
            requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);

        // Basic scrollerProxy so ScrollTrigger pins/positions correctly
        const scroller = document.scrollingElement || document.documentElement;
        ScrollTrigger.scrollerProxy(scroller as any, {
            scrollTop(value: number) {
                if (arguments.length) {
                    lenis.scrollTo(value);
                }
                return scroller.scrollTop;
            },
            getBoundingClientRect() {
                return { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight };
            },
            pinType: (scroller as HTMLElement).style.transform ? 'transform' : 'fixed',
        });

        return () => {
            lenis.destroy();
            ScrollTrigger.getAll().forEach((t) => t.kill());
        };
    }, []);

    return <>{children}</>;
};

export default LenisProvider;
