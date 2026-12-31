import { useState } from 'react';

// Replace with real data. Put the photos in public/images/memories/
const memories = [
    { title: 'First Day of School', date: 'July 2024', place: 'Classroom', story: 'New faces, shy hellos, and the start of everything.', photo: '/images/memories/01.jpg' },
    { title: 'Class Trip', date: 'December 2024', place: 'Somewhere far', story: 'A long ride, loud songs, and barely any sleep.', photo: '/images/memories/02.jpg' },
    { title: 'Sports Week', date: 'June 2025', place: 'School field', story: 'We did not always win, but we always cheered.', photo: '/images/memories/03.jpg' },
    { title: 'Ordinary Tuesday', date: 'October 2025', place: 'Back row', story: 'Nothing special happened, and we miss it anyway.', photo: '/images/memories/04.jpg' },
];

// Tilt of each layer under the top photo
const layers = [
    'rotate-1 group-hover:-translate-y-3 group-hover:rotate-0 group-hover:scale-[1.03]',
    'rotate-[-4deg] group-hover:-translate-x-6 group-hover:rotate-[-9deg]',
    'rotate-[5deg] group-hover:translate-x-6 group-hover:rotate-[10deg]',
];

const buttonClass =
    'border border-[#2a1c15]/50 px-4 py-2 transition-colors hover:bg-[#2a1c15] hover:text-[#ede3d4] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8c3b3b]';

export default function Memories() {
    const [active, setActive] = useState(0);
    const total = memories.length;
    const current = memories[active];
    const go = (step: number) => setActive((i) => (i + step + total) % total);

    return (
        <section
            id="memories"
            className="section-space bg-[#ddd3ca] overflow-hidden font-['Inter',sans-serif] text-[#2a1c15]"
        >
            <div className="mx-auto max-w-[1200px]">
            <header className="flex items-end justify-between gap-4 border-b border-[#2a1c15]/20 pb-4">
                <div>
                    <h2 className="font-['Bodoni_Moda',serif] text-4xl font-semibold md:text-6xl">MEMORIES</h2>
                    <p className="mt-2 max-w-md font-['Bodoni_Moda',serif] text-sm italic">
                        Little moments from our school days, kept so we never forget them.
                    </p>
                </div>

                {/* Ornaments */}
                <div aria-hidden="true" className="hidden items-center gap-5 text-[#8c3b3b] sm:flex">
                    <span className="-rotate-6 font-['Caveat',cursive] text-2xl">remember this?</span>
                    <svg viewBox="0 0 160 64" className="h-16 w-40" fill="none" stroke="currentColor" strokeWidth="1.5">
                        {/* sparkle, postmark, and wavy cancel lines */}
                        <path d="M14 14c1 9 3 11 12 12-9 1-11 3-12 12-1-9-3-11-12-12 9-1 11-3 12-12Z" />
                        <circle cx="66" cy="32" r="27" />
                        <circle cx="66" cy="32" r="21" strokeDasharray="3 3" />
                        <path d="M66 42s-11-6-11-13c0-7 9-8 11-2 2-6 11-5 11 2 0 7-11 13-11 13Z" />
                        <path d="M98 22q8-6 16 0t16 0 16 0M98 32q8-6 16 0t16 0 16 0M98 42q8-6 16 0t16 0 16 0" />
                    </svg>
                </div>
            </header>

            <div className="mt-8 grid items-center gap-8 md:mt-12 md:gap-12 md:grid-cols-[1.3fr_1fr]">
                {/* Photo pile on a wooden table */}
                <div className="relative flex justify-center border border-[#8c6f55]/30 bg-[#ede3d4] bg-[linear-gradient(rgba(76,112,128,0.14)_1px,transparent_1px),linear-gradient(90deg,rgba(76,112,128,0.14)_1px,transparent_1px)] bg-[size:24px_24px] px-10 py-12 shadow-md md:px-14">
                    <button
                        type="button"
                        onClick={() => go(1)}
                        aria-label="Show next photo"
                        className="group relative aspect-[5/4] w-full max-w-[460px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#8c3b3b]"
                    >
                        {memories.map((memory, i) => {
                            const depth = (i - active + total) % total; // 0 = top of the pile
                            return (
                                <span
                                    key={memory.photo}
                                    className={`absolute inset-0 bg-[#fbf8f2] p-2 pb-8 shadow-[0_10px_20px_-6px_rgba(36,20,15,0.5)] transition-all duration-500 ease-out motion-reduce:transition-none md:p-3 md:pb-10 ${
                                        layers[depth] ?? 'opacity-0'
                                    }`}
                                    style={{ zIndex: total - depth }}
                                >
                                    <span
                                        className="block h-full w-full bg-cover bg-center"
                                        style={{ backgroundImage: `url(${memory.photo}), linear-gradient(160deg,#8a7250,#4a3524)` }}
                                    />
                                </span>
                            );
                        })}
                    </button>
                </div>

                {/* Details of the moment */}
                <div>
                    <div aria-live="polite" className="min-h-[220px]">
                        <p className="font-['DM_Mono',monospace] text-[11px] tracking-widest text-[#8c3b3b]">
                            {String(active + 1).padStart(3, '0')} / {String(total).padStart(3, '0')}
                        </p>
                        <h3 className="mt-2 font-['Bodoni_Moda',serif] text-3xl font-semibold md:text-4xl">{current.title}</h3>
                        <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 border-y border-[#2a1c15]/20 py-3 text-sm">
                            <dt className="opacity-60">Date</dt>
                            <dd>{current.date}</dd>
                            <dt className="opacity-60">Place</dt>
                            <dd>{current.place}</dd>
                        </dl>
                        <p className="mt-4 font-['Caveat',cursive] text-2xl leading-snug">{current.story}</p>
                    </div>

                    <div className="mt-6 flex gap-3 font-['DM_Mono',monospace] text-[11px] tracking-widest">
                        <button type="button" onClick={() => go(-1)} className={buttonClass}>← PREVIOUS</button>
                        <button type="button" onClick={() => go(1)} className={buttonClass}>NEXT →</button>
                    </div>
                </div>
            </div>
            </div>
        </section>
    );
}
