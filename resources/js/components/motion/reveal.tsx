import { useEffect, useRef, useState, type ReactNode } from 'react';

export default function Reveal({ children }: { children: ReactNode }) {
    const ref = useRef<HTMLDivElement>(null);
    const [shown, setShown] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setShown(true);
                    observer.disconnect(); // cukup sekali
                }
            },
            { rootMargin: '0px 0px -80px 0px' },
        );
        observer.observe(ref.current!);

        return () => observer.disconnect();
    }, []);

    return (
        // Latar di div luar supaya tidak ada kilatan putih saat konten masih transparan
        <div ref={ref} className="bg-[#ddd3ca]">
            <div
                className={`transition-[opacity,translate] duration-700 ease-out motion-reduce:transition-none ${
                    shown ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100'
                }`}
            >
                {children}
            </div>
        </div>
    );
}
