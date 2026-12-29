import Hero from '../components/hero/hero';
import Navbar from '../components/hero/navbar';

export default function Welcome() {
    return (
        <>
            <link
                rel="stylesheet"
                href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400;0,6..96,600;1,6..96,400&family=DM+Mono&family=Inter:wght@400;500&display=swap"
            />

            <div className="flex min-h-svh flex-col bg-[#ddd3ca] px-4 font-['Inter',sans-serif] text-[#2a1c15] md:h-svh md:min-h-[640px] md:px-10">
                <Navbar />

                <Hero image="/images/hero.jpg" />

                <footer className="grid grid-cols-2 items-center gap-2 py-5 font-['DM_Mono',monospace] text-[11px] tracking-widest md:grid-cols-3">
                    <p>
                        <span className="text-[#8c3b3b]">001</span>
                        <span className="mx-3 opacity-30">|</span>
                        THE CLASS POST
                    </p>
                    <p className="order-last col-span-2 text-center font-['Bodoni_Moda',serif] text-sm tracking-normal italic md:order-none md:col-span-1">
                        A postcard from our school days.
                    </p>
                    <p className="text-right">SENT WITH CARE</p>
                </footer>
            </div>
        </>
    );
}