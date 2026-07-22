import React, { useRef, ReactNode, forwardRef, useImperativeHandle } from 'react';
import { useCardHover } from '../../hooks/useCardHover';
import { useFadeUp } from '../../hooks/animationHooks';

export interface AnimatedCardProps {
    children: ReactNode;
    className?: string;
    index?: number;
}

export const AnimatedCard = forwardRef<HTMLDivElement, AnimatedCardProps>(
    ({ children, className = '', index = 0 }, forwardedRef) => {
        const localRef = useRef<HTMLDivElement | null>(null);
        
        useCardHover(localRef, { intensity: 8, light: true });
        useFadeUp(localRef, { delay: index * 0.08 });

        useImperativeHandle(forwardedRef, () => localRef.current!);

        return (
            <div ref={localRef} className={`animated-card relative bg-slate-800 rounded-xl border border-slate-700 overflow-hidden transition-all will-change-transform ${className}`}>
                {children}
            </div>
        );
    }
);

AnimatedCard.displayName = 'AnimatedCard';
export default AnimatedCard;
