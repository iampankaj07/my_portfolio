import React from 'react';
import { useCountUp } from '../hooks/animationHooks';

const data = [
    { id: 'projects', label: 'Projects', value: 48 },
    { id: 'clients', label: 'Clients', value: 22 },
    { id: 'years', label: 'Years Experience', value: 5 },
    { id: 'downloads', label: 'App Downloads', value: 120000 },
];

const CounterItem: React.FC<{ id: string; label: string; value: number }> = ({ id, label, value }) => {
    const ref = React.useRef<HTMLDivElement | null>(null);
    useCountUp(ref, value, { duration: 1.2 });
    return (
        <div className="p-6 bg-slate-900 rounded-xl border border-slate-700 shadow-sm">
            <div className="text-4xl font-bold text-cyan-400" ref={ref}>0</div>
            <div className="text-sm text-slate-300 mt-2">{label}</div>
        </div>
    );
};

export default function Counters() {
    return (
        <section id="counters" className="py-12 bg-slate-800 text-white">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto text-center">
                    {data.map((d) => (
                        <CounterItem key={d.id} id={d.id} label={d.label} value={d.value} />
                    ))}
                </div>
            </div>
        </section>
    );
}
