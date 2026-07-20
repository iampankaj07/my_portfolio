import React, { useRef, ReactNode } from 'react';
import { useCardHover } from '../../hooks/useCardHover';
import { useFadeUp } from '../../hooks/animationHooks';

export const AnimatedCard: React.FC<{ children: ReactNode; className?: string; index?: number }> = ({ children, className = '', index = 0 }) => {
    const ref = useRef<HTMLDivElement | null>(null);
    useCardHover(ref, { intensity: 14, light: true });
    useFadeUp(ref, { delay: index * 0.08, duration: 0.9 });

    return (
        <div ref={ref} className={`animated-card relative bg-slate-800 rounded-xl border border-slate-700 overflow-hidden transition-all will-change-transform ${className}`} style={{ transitionDelay: `${index * 60}ms` }}>
            {children}
        </div>
    );
};

export default AnimatedCard;
