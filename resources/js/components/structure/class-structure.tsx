import type { CSSProperties } from 'react';

// Ganti nama dan foto di sini. x dan y adalah posisi di kanvas 1062 × 480
const members = [
    { name: 'Ms. Elena Reyes', role: 'Homeroom Teacher', photo: 'teacher', x: 0, y: 60, mobile: 'col-span-2' },
    { name: 'Maya Santos', role: 'Class President', photo: 'president', x: 178, y: 60, mobile: 'col-span-2' },
    { name: 'Julian Flores', role: 'Vice President', photo: 'vice', x: 357, y: 60, mobile: 'col-span-2' },
    { name: 'Leah Rivera', role: 'Treasurer', photo: 'treasurer-1', x: 645, y: 60, mobile: '' },
    { name: 'Noah Garcia', role: 'Treasurer', photo: 'treasurer-2', x: 855, y: 60, mobile: '' },
    { name: 'Sofia Cruz', role: 'Secretary', photo: 'secretary', x: 750, y: 289, mobile: 'col-span-2' },
];

// Lubang bergerigi di tepi prangko
const perforation =
    'linear-gradient(#000 0 0) content-box, radial-gradient(circle 4px,#0000 95%,#000) -6px -6px / 12px 12px';

const mono = "font-['DM_Mono',monospace] uppercase tracking-widest";

function Divider() {
    return (
        <div aria-hidden="true" className="flex items-center justify-center gap-3">
            <span className="h-px w-14 bg-[#8c6f55]/40" />
            <span className="size-1.5 rotate-45 bg-[#8c3b3b]/60" />
            <span className="h-px w-14 bg-[#8c6f55]/40" />
        </div>
    );
}

function Stamp({ member }: { member: (typeof members)[number] }) {
    const position = {
        '--x': `${(member.x / 1062) * 100}%`,
        '--y': `${(member.y / 480) * 100}%`,
    } as CSSProperties;

    return (
        <li
            style={position}
            className={`group w-40 justify-self-center drop-shadow-md md:absolute md:top-[var(--y)] md:left-[var(--x)] md:w-[13.56%] ${member.mobile}`}
        >
            {/* Terangkat */}
            <div className="transition-transform duration-300 group-hover:-translate-y-2 motion-reduce:transition-none">
                {/* Bergoyang */}
                <div className="origin-top motion-safe:group-hover:animate-sway">
                    <div className="aspect-[144/182] bg-[#f1e8d8] p-1.5" style={{ mask: perforation }}>
                        <div className="flex h-full flex-col border border-[#8c6f55]/40 p-[4%]">
                            <div
                                role="img"
                                aria-label={member.name}
                                className="relative flex-1 bg-cover bg-center sepia-[0.25]"
                                style={{
                                    backgroundImage: `url(/images/structure/${member.photo}.jpg), linear-gradient(160deg,#d9bc98,#a88663)`,
                                }}
                            >
                                <p className={`${mono} absolute inset-x-0 bottom-0 bg-[#2a1c15]/45 px-1 py-1 text-center text-[9px] leading-tight text-[#f1e8d8]/85 md:text-[0.85cqw]`}>
                                    {member.role}
                                </p>
                            </div>
                            <p className="pt-1.5 pb-0.5 text-center font-['Cormorant_Garamond',serif] text-base leading-tight font-semibold md:text-[1.65cqw]">
                                {member.name}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </li>
    );
}

export default function ClassStructure() {
    return (
        <section
            id="structure"
            className="section-space relative overflow-hidden text-[#2a1c15]"
            style={{
                backgroundImage:
                    'linear-gradient(#ddd3ca,transparent 15%,transparent 85%,#ddd3ca), radial-gradient(ellipse at 60% 45%,#f3e4cc,#ddd0bc 55%,#d3c4ae)',
            }}
        >
            <div className="absolute inset-x-0 top-6 md:top-10">
                <Divider />
            </div>

            <div className="relative mx-auto max-w-[1200px]">
                <header className="flex flex-col gap-6 border-b border-[#8c6f55]/40 pb-4 md:flex-row md:items-start md:justify-between">
                    <div>
                        <p className={`${mono} inline-block border border-[#4c7080] px-5 py-1 text-xs text-[#4c7080]`}>
                            Par Avion
                        </p>
                        <p className={`${mono} mt-3 text-[10px] text-[#8c3b3b]`}>Class Correspondence</p>
                        <p className="font-['Cormorant_Garamond',serif] text-2xl italic">The class register</p>
                    </div>

                    <div className="md:text-right">
                        <p className={`${mono} text-[11px] text-[#8c3b3b]`}>02 / The class register</p>
                        <h2 className="font-['Cormorant_Garamond',serif] text-5xl leading-none font-bold uppercase lg:text-7xl">
                            Class Structure
                        </h2>
                        <p className="mt-3 max-w-md font-['Cormorant_Garamond',serif] text-xl leading-snug italic md:ml-auto">
                            Meet the people who guide our class, keep us organized, and bring our plans to life.
                        </p>
                    </div>
                </header>

                <div className="relative mt-10 [container-type:inline-size] md:aspect-[1062/480]">
                    {/* Garis hierarki (desktop) */}
                    <svg
                        viewBox="0 0 1062 480"
                        className="absolute inset-0 hidden h-full w-full md:block"
                        aria-hidden="true"
                    >
                        <g fill="none" stroke="#8c6f55" strokeWidth="1.3">
                            <path d="M144 153H178 M322 153H357 M501 153H571" />
                            <path d="M571 153V25H927V60 M717 25V60" />
                            <path d="M571 153V265H822V289" />
                        </g>
                        <g fill="#8c6f55">
                            <circle cx="571" cy="153" r="3.5" />
                            <circle cx="571" cy="25" r="3" />
                            <circle cx="717" cy="25" r="3" />
                            <circle cx="571" cy="265" r="3" />
                        </g>
                    </svg>

                    {[
                        ['Faculty', 'left-0 top-[6%]'],
                        ['Leadership', 'left-[16.8%] top-[6%]'],
                        ['Treasury', 'left-[72%] top-0'],
                        ['Secretariat', 'left-[60%] top-[57%]'],
                    ].map(([label, place]) => (
                        <p key={label} className={`${mono} absolute hidden text-[0.9cqw] opacity-70 md:block ${place}`}>
                            {label}
                        </p>
                    ))}

                    <ul className="grid grid-cols-2 gap-x-3 gap-y-8 md:block">
                        {members.map((member) => (
                            <Stamp key={member.photo} member={member} />
                        ))}
                    </ul>

                    {/* Stempel pos dan catatan tangan */}
                    <div className="pointer-events-none absolute bottom-[4%] left-[2%] hidden w-[42%] items-center gap-[6%] md:flex">
                        <svg viewBox="0 0 220 100" className="w-1/2 text-[#8c3b3b] opacity-50" aria-hidden="true">
                            <g fill="none" stroke="currentColor" strokeWidth="1.5">
                                <circle cx="50" cy="50" r="46" />
                                <circle cx="50" cy="50" r="39" />
                                {[32, 42, 52, 62].map((y) => (
                                    <path key={y} d={`M92 ${y}q15-10 30 0t30 0t30 0t30 0`} />
                                ))}
                            </g>
                            <g fill="currentColor" textAnchor="middle" fontFamily="DM Mono, monospace">
                                <text x="50" y="35" fontSize="9">CLASS POST</text>
                                <text x="50" y="56" fontSize="16">No. 02</text>
                                <text x="50" y="72" fontSize="9">AIR MAIL</text>
                            </g>
                        </svg>
                        <p className="-rotate-6 font-['Caveat',cursive] text-[2.2cqw] leading-tight text-[#35566a]">
                            With care,
                            <br />
                            from our classroom.
                        </p>
                    </div>
                </div>
            </div>

            <div className="absolute inset-x-0 bottom-6 md:bottom-10">
                <Divider />
            </div>
        </section>
    );

}