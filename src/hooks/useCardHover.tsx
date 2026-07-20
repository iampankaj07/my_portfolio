import { RefObject, useEffect } from 'react';
import { gsap } from 'gsap';

export function useCardHover(ref: RefObject<HTMLElement>, opts: { intensity?: number; light?: boolean } = {}) {
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const intensity = opts.intensity ?? 12;
        const prefersReduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReduce) return;

        let lightEl: HTMLElement | null = null;
        if (opts.light) {
            lightEl = document.createElement('div');
            lightEl.className = 'card-light pointer-events-none absolute rounded-full mix-blend-screen';
            el.appendChild(lightEl);
        }

        function onMove(e: MouseEvent) {
            const rect = el.getBoundingClientRect();
            const x = (e.clientX - rect.left - rect.width / 2) / rect.width;
            const y = (e.clientY - rect.top - rect.height / 2) / rect.height;
            const rotateX = (-y * intensity) / 2;
            const rotateY = (x * intensity) / 2;
            gsap.to(el, { rotationX: rotateX, rotationY: rotateY, x: x * intensity, y: y * intensity * 0.4, scale: 1.02, ease: 'power3.out', duration: 0.5, transformPerspective: 800, transformOrigin: 'center' });
            if (lightEl) gsap.to(lightEl, { x: (x + 0.5) * rect.width, y: (y + 0.5) * rect.height, opacity: 0.9, duration: 0.3, ease: 'power3.out' });
        }

        function onEnter() {
            gsap.to(el, { scale: 1.02, boxShadow: '0 20px 50px rgba(2,6,23,0.5)', duration: 0.35, ease: 'power3.out' });
            if (lightEl) gsap.to(lightEl, { opacity: 0.9, duration: 0.35 });
        }

        function onLeave() {
            gsap.to(el, { rotationX: 0, rotationY: 0, x: 0, y: 0, scale: 1, boxShadow: '0 6px 20px rgba(2,6,23,0.3)', duration: 0.6, ease: 'power3.out' });
            if (lightEl) gsap.to(lightEl, { opacity: 0, duration: 0.6 });
        }

        el.addEventListener('mousemove', onMove);
        el.addEventListener('mouseenter', onEnter);
        el.addEventListener('mouseleave', onLeave);

        return () => {
            el.removeEventListener('mousemove', onMove);
            el.removeEventListener('mouseenter', onEnter);
            el.removeEventListener('mouseleave', onLeave);
            if (lightEl && el.contains(lightEl)) el.removeChild(lightEl);
        };
    }, [ref, opts.intensity, opts.light]);
}

export default useCardHover;
