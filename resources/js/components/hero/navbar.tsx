import { Link } from '@inertiajs/react';

const linkClass =
    'border-b pb-1 transition-colors hover:text-[#8c3b3b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8c3b3b]';

export default function Navbar() {
    return (
        <header className="grid grid-cols-2 items-center gap-y-3 border-b border-[#2a1c15]/20 py-4 text-sm md:grid-cols-[1fr_auto_1fr]">
            <Link
                href="/"
                className="col-span-2 flex items-center gap-3 justify-self-center border border-[#2a1c15]/50 px-3 py-1.5 md:order-2 md:col-span-1"
            >
                <svg
                    viewBox="0 0 24 24"
                    className="h-6 w-6 text-[#8c3b3b]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    aria-hidden="true"
                >
                    <path d="M3 3h18v11c0 4-5 6-9 8-4-2-9-4-9-8V3Z" />
                    <path d="M7 10c2-1 4 0 5 1 1-1 3-2 5-1v5c-2-1-4 0-5 1-1-1-3-2-5-1v-5ZM12 11v5M12 5v3M10.5 6.5h3" />
                </svg>
                <span className="border-l border-[#2a1c15]/20 pl-3">
                    <span className="block font-['Bodoni_Moda',serif] text-lg leading-tight font-semibold">
                        Class XII-A
                    </span>
                    <span className="block font-['DM_Mono',monospace] text-[9px] tracking-[0.25em] text-[#8c3b3b]">
                        CLASS JOURNAL
                    </span>
                </span>
            </Link>

            <nav className="flex gap-6 md:order-1 md:gap-10">
                <Link href="/" className={`${linkClass} border-[#8c3b3b] text-[#8c3b3b]`}>
                    Home
                </Link>
                <Link href="#" className={`${linkClass} border-transparent`}>
                    Structure
                </Link>
            </nav>

            <nav className="flex items-center gap-4 justify-self-end md:order-3 md:gap-6">
                <Link href="#" className={`${linkClass} border-transparent`}>
                    Memories
                </Link>
                <span className="h-4 w-px bg-[#2a1c15]/20" />
                <Link href="/login" className={`${linkClass} border-transparent`}>
                    Login <sup className="text-[#8c3b3b]">↗</sup>
                </Link>
            </nav>
        </header>
    );
}