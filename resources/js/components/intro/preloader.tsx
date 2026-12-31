import { useEffect, useState } from 'react';

// Supaya intro tidak terulang saat pindah halaman lewat Inertia
let hasPlayed = false;

export default function Preloader() {
    const [visible, setVisible] = useState(() => !hasPlayed);

    useEffect(() => {
        hasPlayed = true;
    }, []);

    if (!visible) return null;

    return (
        <div
            aria-hidden="true"
            className="preloader fixed inset-0 z-[100] place-items-center bg-[#ede3d4] text-[#8c3b3b]"
            onAnimationEnd={(e) => e.target === e.currentTarget && setVisible(false)}
        >
            <div className="preloader-stamp grid size-44 place-content-center rounded-full border-2 border-current text-center font-['DM_Mono',monospace] tracking-widest outline-1 -outline-offset-8 outline-current">
                <p className="text-[10px]">CLASS POST</p>
                <p className="font-['Bodoni_Moda',serif] text-3xl font-semibold tracking-normal">XI-A</p>
                <p className="text-[10px]">AIR MAIL</p>
            </div>
            <span className="absolute inset-x-0 bottom-0 h-3 bg-[repeating-linear-gradient(135deg,#9a4a45_0_10px,#ede3d4_10px_17px,#4c7080_17px_27px,#ede3d4_27px_34px)]" />
        </div>
    );
}
