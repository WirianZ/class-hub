const airmail =
    'repeating-linear-gradient(135deg,#9a4a45 0 10px,#ede3d4 10px 17px,#4c7080 17px 27px,#ede3d4 27px 34px)';

const links = [
    ['Structure', '#structure'],
    ['Members', '#members'],
    ['Memories', '#memories'],
];

const mono = "font-['DM_Mono',monospace] text-[11px] tracking-widest";

export default function Footer() {
    return (
        <footer className="bg-[#ddd3ca] px-4 pb-6 font-['Inter',sans-serif] text-[#2a1c15] md:px-10">
            <div className="border border-[#8c3b3b]/60 p-2 shadow-lg" style={{ background: airmail }}>
                <div className="bg-[#ede3d4] px-5 py-8 md:px-10">
                    <div className="grid gap-8 md:grid-cols-[1.4fr_1fr_auto] md:gap-12">
                        {/* Pesan */}
                        <div>
                            <p className="font-['Bodoni_Moda',serif] text-3xl font-semibold md:text-4xl">
                                Until we meet again.
                            </p>
                            <p className="mt-3 -rotate-2 font-['Caveat',cursive] text-2xl text-[#35566a]">
                                With care, from our classroom.
                            </p>
                        </div>

                        {/* Daftar isi, ditulis seperti baris alamat */}
                        <nav aria-label="Footer" className="md:border-l md:border-[#2a1c15]/20 md:pl-12">
                            <ul>
                                {links.map(([label, href]) => (
                                    <li key={href} className="border-b border-[#2a1c15]/20">
                                        <a
                                            href={href}
                                            className="block py-2 transition-colors hover:text-[#8c3b3b] focus-visible:outline-2 focus-visible:outline-[#8c3b3b]"
                                        >
                                            {label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </nav>

                        {/* Prangko */}
                        <div
                            aria-hidden="true"
                            className="grid h-28 w-24 rotate-3 place-content-center justify-self-start border-4 border-dotted border-[#8c6f55]/60 bg-[#f1e8d8] text-center text-[#8c3b3b] md:justify-self-end"
                        >
                            <p className="font-['Bodoni_Moda',serif] text-2xl font-semibold">XII-A</p>
                            <p className={mono}>POST</p>
                        </div>
                    </div>

                    <div className={`${mono} mt-8 flex flex-wrap justify-between gap-3 border-t border-[#2a1c15]/20 pt-4`}>
                        <p>THE CLASS POST</p>
                        <p>STUDY TO ACHIEVE</p>
                        <a href="#" className="hover:text-[#8c3b3b]">BACK TO TOP ↑</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}