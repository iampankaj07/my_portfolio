import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';

const testimonials = [
    { id: 1, text: 'Pankaj delivered our app on time with exceptional quality.', author: 'Alice — CEO' },
    { id: 2, text: 'Highly professional and great communication.', author: 'Bob — Product' },
    { id: 3, text: 'The performance gains were outstanding.', author: 'Cara — CTO' },
];

export default function Testimonials() {
    const wrap = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const el = wrap.current;
        if (!el) return;
        const prefersReduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReduce) return;

        const cards = el.querySelectorAll('.testimonial-card');
        gsap.to(cards, { y: -6, duration: 0.6, ease: 'power1.out', stagger: { each: 0.5, yoyo: true, repeat: -1 } });
    }, []);

    return (
        <section id="testimonials" className="py-16 bg-stone-900 text-white">
            <div className="container mx-auto px-6">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">What people say</h2>
                <div ref={wrap} className="flex gap-6 overflow-hidden justify-center items-start">
                    {testimonials.map((t) => (
                        <div key={t.id} className="testimonial-card bg-stone-800 p-6 rounded-xl shadow-lg w-80">
                            <p className="text-stone-300 mb-4">“{t.text}”</p>
                            <div className="text-sm font-semibold text-orange-400">{t.author}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
