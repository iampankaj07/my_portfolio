import { RefObject, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const DEFAULT_DURATION = 1.0;
const DEFAULT_EASE = 'power3.out';

export function useFadeUp(ref: RefObject<HTMLElement>, opts: { delay?: number; duration?: number; stagger?: number } = {}) {
    useEffect(() => {
        if (!ref.current) return;
        const prefersReduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReduce) {
            ref.current.style.opacity = '1';
            ref.current.style.transform = 'none';
            return;
        }

        const ctx = gsap.context(() => {
            gsap.fromTo(
                ref.current,
                { autoAlpha: 0, y: 80, filter: 'blur(8px)', scale: 0.98 },
                {
                    autoAlpha: 1,
                    y: 0,
                    filter: 'blur(0px)',
                    scale: 1,
                    duration: opts.duration ?? DEFAULT_DURATION,
                    ease: DEFAULT_EASE,
                    delay: opts.delay ?? 0,
                    stagger: opts.stagger ?? 0.08,
                    scrollTrigger: {
                        trigger: ref.current,
                        start: 'top 85%',
                        toggleActions: 'play none none none',
                    },
                }
            );
        }, ref.current);

        return () => ctx.revert();
    }, [ref, opts.delay, opts.duration, opts.stagger]);
}

export function useStagger(containerRef: RefObject<HTMLElement>, selector = '.stagger', opts: { duration?: number; ease?: string } = {}) {
    useEffect(() => {
        if (!containerRef.current) return;
        const prefersReduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReduce) return;

        const items = containerRef.current.querySelectorAll(selector);
        if (!items.length) return;

        const ctx = gsap.context(() => {
            gsap.fromTo(
                items,
                { autoAlpha: 0, y: 40, scale: 0.96 },
                { autoAlpha: 1, y: 0, scale: 1, duration: opts.duration ?? 0.9, ease: opts.ease ?? DEFAULT_EASE, stagger: 0.1, scrollTrigger: { trigger: containerRef.current, start: 'top 85%', toggleActions: 'play none none none' } }
            );
        }, containerRef.current);

        return () => ctx.revert();
    }, [containerRef, selector, opts.duration, opts.ease]);
}

export function useParallax(ref: RefObject<HTMLElement>, intensity = 12) {
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const prefersReduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReduce) return;

        function onMove(e: MouseEvent) {
            const rect = el.getBoundingClientRect();
            const x = (e.clientX - rect.left - rect.width / 2) / rect.width;
            const y = (e.clientY - rect.top - rect.height / 2) / rect.height;
            gsap.to(el, { x: x * intensity, y: y * intensity, rotationY: x * 3, rotationX: -y * 3, ease: 'power3.out', duration: 0.8 });
        }

        function onLeave() {
            gsap.to(el, { x: 0, y: 0, rotationY: 0, rotationX: 0, ease: 'power3.out', duration: 0.8 });
        }

        window.addEventListener('mousemove', onMove);
        el.addEventListener('mouseleave', onLeave);

        return () => {
            window.removeEventListener('mousemove', onMove);
            el.removeEventListener('mouseleave', onLeave);
        };
    }, [ref, intensity]);
}

export function useCountUp(ref: RefObject<HTMLElement>, target: number, opts: { duration?: number } = {}) {
    useEffect(() => {
        if (!ref.current) return;
        const prefersReduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReduce) {
            ref.current.textContent = String(target);
            return;
        }

        const ctx = gsap.context(() => {
            const obj = { val: 0 };
            gsap.to(obj, { val: target, duration: opts.duration ?? 1.2, ease: 'power1.out', onUpdate: () => { ref.current!.textContent = String(Math.floor(obj.val)); }, scrollTrigger: { trigger: ref.current, start: 'top 90%', toggleActions: 'play none none none' } });
        }, ref.current);

        return () => ctx.revert();
    }, [ref, target, opts.duration]);
}

// Named exports only - no default export
