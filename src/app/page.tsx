import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Character from "@/components/Character";
import { Light, Rise, Roll } from "@/components/Letters";
import Projects from "@/components/Projects";
import { tools } from "@/components/TechWall";
import Shell, { Header, external, gutter, order } from "@/components/Shell";
import { work } from "@/data/portfolio";

export const metadata: Metadata = { alternates: { canonical: "/" } };

// Counted from what the site shows, so the numbers always match it.
const stats = [
  { label: "proyek pilihan", value: work.length },
  { label: "teknologi dipakai", value: tools.length },
  { label: "tahun aktif", value: 3 },
];

// Two rows of screenshots that drift in opposite directions.
const rows = [
  ["sport-3.png", "signbuddy-2.jpeg", "tereliye-3.png", "signbuddy-1.jpeg"],
  ["spk-gym-1.jpg", "sport-2.png", "signbuddy-3.jpeg", "tereliye-2.png"],
];

const cta = "inline-block font-display text-lg md:text-[1.36rem] leading-none text-accent";

const name = "absolute inset-x-0 text-center text-[min(22vw,38svh)] leading-none tracking-[-0.045em] [font-stretch:125%]";

/** A poster: the name fills the screen, with the character standing between its two words. */
function Hero() {
  return (
    <section data-blue className="zone-blue sticky top-0 h-svh overflow-hidden bg-bg">
      <Header />
      <div data-reveal="view">
        <h1 className="font-display">
          <span className={`${name} top-[13svh]`}><Rise>Fauzan</Rise></span>{" "}
          <span className={`${name} pointer-events-none bottom-[3svh] z-[2]`}><Rise from={6}>Hakiim</Rise></span>
        </h1>
        <a href="https://instagram.com/fznhakiim" aria-label="Instagram @fznhakiim" {...external} className={`fade absolute z-[2] right-0 top-[31svh] md:top-[49.5svh] text-lg md:text-[clamp(0.85rem,min(1.55vw,2.9svh),1.7rem)] font-semibold leading-snug ${gutter}`} style={order(6)}>
          <Roll>@fznhakiim</Roll>
        </a>
      </div>
      <Character reveal="hover" className="absolute! z-[1] bottom-0 left-1/2 -translate-x-1/2 h-[56svh] md:h-[min(78svh,62vw)]" />
    </section>
  );
}

export default function Home() {
  return (
    <Shell hero={<Hero />} next={{ name: "Work", href: "/work" }}>
      <section className={`pt-32 md:pt-52 pb-28 md:pb-44 ${gutter}`}>
        <p className="mb-6 text-lg md:text-xl font-semibold text-accent">Software engineer dan project manager</p>
        <Light className="max-w-[21em] text-[clamp(1.85rem,4.4vw,4.75rem)] font-medium leading-[1.13] tracking-[-0.025em]">
          Saya Fauzan. Saya merancang, membangun, dan memimpin proyek *web* dan *AI,* dari sistem *skrining kesehatan* sampai kamera yang membaca *bahasa isyarat.*
        </Light>
        <Link href="/about" className={`mt-10 py-2 ${cta}`}><Roll>Kenalan lebih jauh →</Roll></Link>
      </section>

      <div className="overflow-hidden pt-10 pb-20 md:pb-32">
        <div aria-hidden="true">
          <div className="-mx-[2vw] -rotate-2 bg-glow py-3 md:py-5 text-paper">
            <div data-move="title" className="flex w-max whitespace-nowrap font-display text-[clamp(2.5rem,6vw,6.5rem)] leading-[1.15] will-change-transform">
              {[0, 1, 2, 3].map((i) => <span key={i}>Web, AI, dan desain mobile <span className="px-[0.35em]">/</span></span>)}
            </div>
          </div>
          <div className="mt-12 md:mt-20 grid gap-3 md:gap-5">
            {rows.map((row, r) => (
              <div key={r} data-move="row" className="flex w-max will-change-transform">
                {[...row, ...row].map((image, i) => (
                  <div key={i} className="shot relative mr-3 md:mr-5 w-[62vw] md:w-[34vw] aspect-[2/1] shrink-0 overflow-hidden bg-line">
                    <Image src={`/images/projects/${image}`} alt="" fill sizes="(max-width: 768px) 62vw, 34vw" className="object-cover object-top" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
        <p className="mt-12 text-center">
          <Link href="/work" className="inline-block rounded-full border border-line px-8 py-3.5 font-display text-lg md:text-[1.36rem] leading-none transition-colors hover:border-glow hover:bg-glow hover:text-paper"><Roll>Lihat semua karya →</Roll></Link>
        </p>
      </div>

      <Projects work={work} />

      <section className={`py-24 md:py-40 ${gutter}`}>
        <dl data-reveal="view" className="grid grid-cols-3 gap-4">
          {stats.map(({ label, value }, i) => (
            <div key={label} className="flex flex-col-reverse justify-end">
              <dt className="mt-2 text-sm leading-snug md:text-xl text-mute">{label}</dt>
              <dd className="font-display text-[clamp(3.06rem,9.52vw,10.2rem)] leading-[0.9]">
                <span className="sr-only">{value}</span>
                <span aria-hidden="true" className="flex h-[0.9em] overflow-hidden">
                  {[...String(value)].map((digit, d) => {
                    const to = Number(digit) + 10;
                    return (
                      <span key={d} className="reel" style={{ "--i": i * 2 + d, "--to": to } as CSSProperties}>
                        {Array.from({ length: to + 1 }, (_, n) => <span key={n} className="block">{n % 10}</span>)}
                      </span>
                    );
                  })}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </Shell>
  );
}
