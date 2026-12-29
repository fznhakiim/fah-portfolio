import type { Metadata } from "next";
import Character from "@/components/Character";
import { Light, Rise } from "@/components/Letters";
import Shell, { Header, PageTitle, gutter, order } from "@/components/Shell";
import { toolkit } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "About",
  description: "Kenalan dengan Fauzan Ashril Hakiim, software engineer.",
  alternates: { canonical: "/about" },
};

const approach = [
  ["Mulai dari kebutuhan", "Sebelum menulis kode, saya cari tahu dulu siapa yang akan memakai dan apa masalahnya. Di DELISA, itu berarti duduk bareng Product Owner dan perwakilan dinas kesehatan."],
  ["Gambar dulu, baru bangun", "Alur dan tampilan saya buat di Figma sampai bisa dicoba. Mengubah gambar jauh lebih murah daripada mengubah aplikasi yang sudah jadi."],
  ["Tulis supaya bisa dilanjutkan", "Dokumentasi yang rapi bikin orang lain bisa meneruskan pekerjaan tanpa menebak-nebak. Struktur kodenya juga saya pisah supaya gampang diubah."],
  ["Uji bersama pemakainya", "Aplikasi baru selesai kalau orang yang memakainya bilang cocok. Karena itu pengujian bersama pengguna masuk rencana sejak awal."],
];

export default function About() {
  return (
    <Shell next={{ name: "Home", href: "/" }}>
      <section data-blue data-reveal="view" className={`zone-blue relative flex flex-col justify-center overflow-hidden bg-bg pt-32 lg:min-h-svh lg:pt-28 ${gutter}`}>
        <Header />
        <div className="relative z-10 lg:ml-[46%]">
          <PageTitle eyebrow="Tentang saya">Fauzan Hakiim</PageTitle>
          <p className="fade mt-6 max-w-xl text-xl md:text-2xl leading-snug" style={order(4)}>
            Software engineer yang juga merancang tampilan, melatih model AI, dan memimpin tim.
          </p>
        </div>
        <Character flip reveal="scroll" className="relative mx-auto mt-10 h-[46svh] lg:absolute! lg:bottom-0 lg:left-[3%] lg:mt-0 lg:h-[min(84svh,50vw)]" />
      </section>

      <section className={`py-24 md:py-44 ${gutter}`}>
        <h2 className="text-sm uppercase tracking-[0.12em] text-accent">Versi singkatnya</h2>
        <Light className="mt-6 max-w-[23em] text-[clamp(1.75rem,3.9vw,4.1rem)] font-medium leading-[1.15] tracking-[-0.022em]">
          Di satu proyek saya menulis *kode,* di proyek lain saya melatih *model AI* atau memimpin *tim.* Karena sering pindah peran, saya terbiasa menjembatani kode, desain, dan orang yang akan memakainya.
        </Light>
      </section>

      <section className={`grid gap-x-16 gap-y-10 border-t border-line py-20 md:py-36 lg:grid-cols-[2fr_3fr] ${gutter}`}>
        <h2 data-reveal="view" className="self-start font-display text-[clamp(2.38rem,4.76vw,5.1rem)] leading-none lg:sticky lg:top-[14svh]"><Rise>Cara saya kerja</Rise></h2>
        <div className="grid gap-16 md:gap-24">
          {approach.map(([title, text]) => (
            <div key={title}>
              <h3 className="text-xl font-semibold text-accent">{title}</h3>
              <Light className="mt-3 text-[clamp(1.4rem,2.3vw,2.25rem)] font-medium leading-[1.3] tracking-[-0.012em]">{text}</Light>
            </div>
          ))}
        </div>
      </section>

      <section data-reveal="view" className={`pb-28 md:pb-44 ${gutter}`}>
        <h2 className="font-display text-[clamp(2.38rem,5.44vw,5.78rem)] leading-none"><Rise>Toolkit</Rise></h2>
        <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-line pt-8 md:grid-cols-3">
          {toolkit.map(({ title, items }, i) => (
            <div key={title} className="fade" style={order(i * 2)}>
              <h3 className="text-mute">{title}</h3>
              <ul className="mt-3 text-lg md:text-2xl leading-[1.7]">{items.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>
    </Shell>
  );
}
