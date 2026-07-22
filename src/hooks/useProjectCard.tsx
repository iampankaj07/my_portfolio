import { RefObject, useEffect } from 'react';
import { gsap } from 'gsap';

export function useProjectCard(ref: RefObject<HTMLElement>) {
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const prefersReduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReduce) return;

        const img = el.querySelector('img') as HTMLElement | null;
        const overlay = el.querySelector('.project-overlay') as HTMLElement | null;
        const chips = Array.from(el.querySelectorAll('.tech-chip')) as HTMLElement[];
        const cta = el.querySelector('.project-cta') as HTMLElement | null;
        const title = el.querySelector('.project-title') as HTMLElement | null;

        function onEnter() {
            if (img) gsap.to(img, { scale: 1.06, duration: 0.25, ease: 'power3.out' });
            if (overlay) gsap.to(overlay, { autoAlpha: 1, y: 0, duration: 0.25, ease: 'power3.out' });
            if (chips.length) gsap.fromTo(chips, { y: 4, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: 0.04, duration: 0.25, ease: 'power3.out' });
            if (cta) gsap.to(cta, { y: 0, autoAlpha: 1, duration: 0.25, ease: 'power3.out' });
            if (title) gsap.to(title, { y: -3, duration: 0.25, ease: 'power3.out' });
        }

        function onLeave() {
            if (img) gsap.to(img, { scale: 1, duration: 0.25, ease: 'power3.out' });
            if (overlay) gsap.to(overlay, { autoAlpha: 0, y: 4, duration: 0.25, ease: 'power3.out' });
            if (chips.length) gsap.to(chips, { y: 4, autoAlpha: 0, stagger: 0.02, duration: 0.2, ease: 'power3.out' });
            if (cta) gsap.to(cta, { y: 4, autoAlpha: 0, duration: 0.2, ease: 'power3.out' });
            if (title) gsap.to(title, { y: 0, duration: 0.25, ease: 'power3.out' });
        }

        el.addEventListener('mouseenter', onEnter);
        el.addEventListener('mouseleave', onLeave);
        el.addEventListener('focusin', onEnter);
        el.addEventListener('focusout', onLeave);

        return () => {
            el.removeEventListener('mouseenter', onEnter);
            el.removeEventListener('mouseleave', onLeave);
            el.removeEventListener('focusin', onEnter);
            el.removeEventListener('focusout', onLeave);
        };
    }, [ref]);
}

export default useProjectCard;
