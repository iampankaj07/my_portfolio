import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

interface PageTransitionProps {
    children: React.ReactNode;
}

export const PageTransition: React.FC<PageTransitionProps> = ({ children }) => {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!containerRef.current) return;
        
        const prefersReduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReduce) {
            containerRef.current.style.opacity = '1';
            containerRef.current.style.transform = 'none';
            return;
        }

        // Set initial state
        gsap.set(containerRef.current, { opacity: 0, y: 15 });

        // Animate in: 400-600ms page transitions (using 500ms / 0.5s), power3.out ease
        const tween = gsap.to(containerRef.current, {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: 'power3.out',
            clearProps: 'transform' // clean up transform after animation to avoid conflicts with static positioning
        });

        return () => {
            tween.kill();
        };
    }, []);

    return (
        <div ref={containerRef} className="w-full min-h-screen">
            {children}
        </div>
    );
};

export default PageTransition;
