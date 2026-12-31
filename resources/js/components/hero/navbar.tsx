import { useEffect, useState } from 'react';

const linkClass =
    'whitespace-nowrap border-b pb-1 uppercase transition-colors hover:text-[#8c3b3b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8c3b3b]';

const sections = ['structure', 'members', 'memories'];

// Supaya animasi tidak terulang saat komponen dipasang ulang
let hasPlayed = false;

export default function Navbar() {
    const [playIntro] = useState(() => !hasPlayed);
    const [active, setActive] = useState(''); // '' = Home

    useEffect(() => {
        hasPlayed = true;
    }, []);

    // Section aktif = section terakhir yang sudah melewati 40% tinggi layar
    useEffect(() => {
        const onScroll = () => {
            const line = window.innerHeight * 0.4;
            const passed = sections.filter((id) => {
                const el = document.getElementById(id);
                return el !== null && el.getBoundingClientRect().top <= line;
            });
            setActive(passed.at(-1) ?? '');
        };

        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);

        return () => {
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
        };
    }, []);

    const link = (id: string, label: string) => (
        <a
            href={`#${id}`}
            aria-current={active === id ? 'location' : undefined}
            className={`${linkClass} ${active === id ? 'border-[#8c3b3b] text-[#8c3b3b]' : 'border-transparent'}`}
        >
            {label}
        </a>
    );

    return (
        <div
            className={`sticky top-0 z-50 bg-[#ddd3ca] px-4 font-['DM_Mono',monospace] text-[#2a1c15] md:px-10 ${playIntro ? 'nav-intro' : ''}`}
        >
            <header className="relative grid grid-cols-2 items-center gap-y-2 py-2 text-[10px] tracking-wider md:h-16 md:grid-cols-[1fr_auto_1fr] md:text-[11px] md:tracking-widest">
                <a
                    href="#"
                    className="nav-card col-span-2 flex items-center gap-2 justify-self-center border border-[#2a1c15]/50 px-2.5 py-1 md:order-2 md:col-span-1"
                >
                    <svg
                        viewBox="0 0 24 24"
                        className="h-5 w-5 text-[#8c3b3b]"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        aria-hidden="true"
                    >
                        <path d="M3 3h18v11c0 4-5 6-9 8-4-2-9-4-9-8V3Z" />
                        <path d="M7 10c2-1 4 0 5 1 1-1 3-2 5-1v5c-2-1-4 0-5 1-1-1-3-2-5-1v-5ZM12 11v5M12 5v3M10.5 6.5h3" />
                    </svg>
                    <span className="border-l border-[#2a1c15]/20 pl-2">
                        <span className="block font-['Bodoni_Moda',serif] text-sm leading-tight font-semibold tracking-normal">
                            Class XI-A
                        </span>
                        <span className="block text-[8px] tracking-[0.25em] text-[#8c3b3b]">CLASS JOURNAL</span>
                    </span>
                </a>

                <nav className="nav-left hidden md:flex gap-3 md:order-1 md:gap-8">
                    {link('', 'Home')}
                    {link('structure', 'Class Structure')}
                </nav>

                <nav className="nav-right hidden md:flex items-center gap-3 justify-self-end md:order-3 md:gap-8">
                    {link('members', 'Members')}
                    {link('memories', 'Memories')}
                </nav>

                <span aria-hidden="true" className="nav-line absolute inset-x-0 bottom-0 h-px bg-[#2a1c15]/20" />
            </header>
        </div>
    );
}
