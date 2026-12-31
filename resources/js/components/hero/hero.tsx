import { useEffect, useState } from 'react';

const airmail =
    'repeating-linear-gradient(135deg,#9a4a45 0 10px,#ede3d4 10px 17px,#4c7080 17px 27px,#ede3d4 27px 34px)';

export default function Hero({ image }: { image: string }) {
    // false = awal (foto 2), true = selesai (foto 1)
    const [done, setDone] = useState(false);
    const [missing, setMissing] = useState(false);

    useEffect(() => {
        // Tunggu intro selesai dulu (intro tidak tampil kalau reduced motion)
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const timer = setTimeout(() => setDone(true), reduced ? 1200 : 2700);
        return () => clearTimeout(timer);
    }, []);

    const motion =
        'duration-[1400ms] ease-[cubic-bezier(0.76,0,0.24,1)] motion-reduce:transition-none';

    return (
        <main
            className="mt-4 border border-[#8c3b3b]/60 p-2 shadow-lg"
            style={{ background: airmail }}
        >
            <section className="relative overflow-hidden border-2 border-[#ede3d4] bg-[#5a4330] text-[#ede3d4] [container-type:inline-size]">
                {/* Foto tampil utuh sesuai rasio aslinya */}
                {missing ? (
                    <div className="aspect-[16/10] w-full bg-[linear-gradient(160deg,#8a7250,#4a3524)] md:max-h-[75svh]" />
                ) : (
                    <img
                        src={image}
                        alt="Foto kelas XI-A"
                        onError={() => setMissing(true)}
                        className="block h-auto w-full md:h-[75svh] md:object-cover"
                    />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#24140f] via-[#24140f]/25 via-35% to-transparent" />
                <div className="absolute top-5 left-5 hidden md:block border border-[#ede3d4]/60 bg-[#263640] px-4 py-1.5 text-center font-['DM_Mono',monospace] tracking-widest">
                    <p className="text-[11px]">PAR AVION</p>
                    <p className="text-[8px]">AIR MAIL</p>
                </div>

                <div className="absolute top-5 right-5 hidden md:grid h-16 w-16 place-content-center rounded-full border border-[#ede3d4]/70 text-center font-['DM_Mono',monospace] outline-1 -outline-offset-4 outline-[#ede3d4]/40">
                    <p className="text-[8px]">CLASS POST</p>
                    <p className="mx-auto my-1 h-px w-8 bg-[#ede3d4]/50" />
                    <p className="text-[9px]">NO. 01</p>
                </div>

                <h1
                    aria-label="Study to Achieve"
                    className={`absolute right-[2.8%] left-[2.8%] flex -translate-y-1/2 justify-center font-['Bodoni_Moda',serif] leading-none font-semibold whitespace-nowrap transition-[top,font-size] ${motion} ${
                        done ? 'top-[82%] text-[8.6cqw] md:top-[77%]' : 'top-1/2 text-[8cqw]'
                    }`}
                >
                    <span aria-hidden="true">STUDY</span>
                    {/* Spacer ini melebar sehingga kedua kata terdorong ke tepi */}
                    <span
                        aria-hidden="true"
                        className={`basis-[0.4em] transition-[flex-grow] ${motion} ${done ? 'grow' : 'grow-0'}`}
                    />
                    <span aria-hidden="true">TO ACHIEVE</span>
                </h1>

                <div className="absolute inset-x-[2.8%] bottom-4 hidden grid-cols-2 gap-6 border-t border-[#ede3d4]/35 pt-3 text-[clamp(10px,1.05cqw,16px)] leading-snug md:grid">                    <div className="text-left">
                        <p className="mb-1.5 font-['DM_Mono',monospace] text-[0.75em] tracking-widest opacity-80">
                            01 / FROM OUR CLASS
                        </p>
                        <p className="max-w-[24em]">
                            We’re XI-A. Here’s what we’re learning, who we’re becoming, and what we’ll miss.
                        </p>
                    </div>
                    <div className="text-right">
                        <p className="mb-1.5 font-['DM_Mono',monospace] text-[0.75em] tracking-widest opacity-80">
                            02 / FOR THE ROAD
                        </p>
                        <p className="ml-auto max-w-[24em]">
                            A little record of the days we’ll talk about long after the last bell rings.
                        </p>
                    </div>
                </div>
            </section>
        </main>
    );
}