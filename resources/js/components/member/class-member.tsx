// Ganti dengan data asli. Taruh foto di public/images/members/
const members = [
    { name: 'Nama Anggota 1', birthday: '12 Mar', photo: '/images/members/01.jpg' },
    { name: 'Nama Anggota 2', birthday: '5 Jul', photo: '/images/members/02.jpg' },
    { name: 'Nama Anggota 3', birthday: '21 Sep', photo: '/images/members/03.jpg' },
    { name: 'Nama Anggota 4', birthday: '30 Nov', photo: '/images/members/04.jpg' },
    { name: 'Nama Anggota 5', birthday: '8 Jan', photo: '/images/members/05.jpg' },
    { name: 'Nama Anggota 6', birthday: '14 Feb', photo: '/images/members/06.jpg' },
    { name: 'Nama Anggota 7', birthday: '19 Apr', photo: '/images/members/07.jpg' },
    { name: 'Nama Anggota 8', birthday: '25 Mei', photo: '/images/members/08.jpg' },
    { name: 'Nama Anggota 9', birthday: '3 Jun', photo: '/images/members/09.jpg' },
    { name: 'Nama Anggota 10', birthday: '17 Jul', photo: '/images/members/10.jpg' },
    { name: 'Nama Anggota 11', birthday: '9 Agu', photo: '/images/members/11.jpg' },
    { name: 'Nama Anggota 12', birthday: '22 Sep', photo: '/images/members/12.jpg' },
    { name: 'Nama Anggota 13', birthday: '6 Okt', photo: '/images/members/13.jpg' },
    { name: 'Nama Anggota 14', birthday: '11 Nov', photo: '/images/members/14.jpg' },
    { name: 'Nama Anggota 15', birthday: '28 Des', photo: '/images/members/15.jpg' },
    { name: 'Nama Anggota 16', birthday: '2 Mar', photo: '/images/members/16.jpg' },
    { name: 'Nama Anggota 17', birthday: '20 Agu', photo: '/images/members/17.jpg' },
];

// Kemiringan dan warna paku diulang bergantian
const tilts = ['-rotate-3', 'rotate-2', '-rotate-1', 'rotate-3', '-rotate-2'];
const pins = ['#8c3b3b', '#4c7080', '#b0843f'];

export default function ClassMember() {
    return (
        <section
            id="members"
            className="section-space bg-[#ddd3ca] font-['Inter',sans-serif] text-[#2a1c15]"    
        >
            <header className="border-b border-[#2a1c15]/20 pb-4 text-center">
                <h2 className="font-['Bodoni_Moda',serif] text-4xl font-semibold md:text-6xl">Class Member</h2>
                <p className="mt-2 font-['Bodoni_Moda',serif] text-sm italic">Wajah-wajah yang akan kita rindukan.</p>
            </header>

            {/* Papan mading */}
            <ul
                className="mt-10 flex flex-wrap justify-center gap-x-4 gap-y-8 border border-[#8c3b3b]/60 bg-[#b99a78] px-3 py-10 shadow-[inset_0_2px_14px_rgba(36,20,15,0.3)] md:gap-x-8 md:gap-y-12 md:px-8"
                style={{
                    backgroundImage:
                        'radial-gradient(rgba(74,53,36,0.28) 1px, transparent 1.5px), radial-gradient(rgba(237,227,212,0.3) 1px, transparent 1.5px)',
                    backgroundSize: '11px 13px, 17px 19px',
                }}
            >
                {members.map((member, i) => (
                        <li
                            key={member.photo}
                            className={`relative w-[calc(50%-0.5rem)] max-w-[160px] origin-top bg-[#fbf8f2] p-1.5 shadow-[0_10px_18px_-6px_rgba(36,20,15,0.55)] transition-all duration-300 hover:z-10 hover:-translate-y-2 hover:scale-105 hover:rotate-0 hover:shadow-[0_18px_28px_-8px_rgba(36,20,15,0.65)] motion-safe:hover:animate-sway motion-reduce:transition-none sm:w-[140px] md:w-[160px] md:p-2 ${tilts[i % tilts.length]}`}
                        >
                        {/* Thumbtack */}
                        <span
                            aria-hidden="true"
                            className="absolute -top-2.5 left-1/2 h-5 w-5 -translate-x-1/2 rounded-full shadow-[2px_4px_4px_rgba(36,20,15,0.45)]"
                            style={{
                                background: `radial-gradient(circle at 35% 30%, #fff9 0 12%, ${pins[i % pins.length]} 35%, #24140f 130%)`,
                            }}
                        />

                        {/* Warna gradien tampil kalau foto belum ada */}
                        <div className="relative aspect-[4/5] overflow-hidden">
                            <div
                                role="img"
                                aria-label={`Foto ${member.name}`}
                                className="absolute inset-0 bg-cover bg-center"
                                style={{ backgroundImage: `url(${member.photo}), linear-gradient(160deg,#8a7250,#4a3524)` }}
                            />

                            {/* Overlay nama dan tanggal lahir */}
                            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#24140f] via-[#24140f]/60 to-transparent px-2 pt-8 pb-1.5 text-center text-[#ede3d4]">
                                <p className="truncate font-['Bodoni_Moda',serif] text-xs font-semibold md:text-sm">
                                    {member.name}
                                </p>
                                <p className="-rotate-3 font-['Caveat',cursive] text-base leading-tight md:text-lg">
                                    {member.birthday}
                                </p>
                            </div>
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    );
}
