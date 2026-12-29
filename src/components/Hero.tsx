import type { CSSProperties } from "react";
import { stats } from "@/data/portfolio";
import MagneticLink from "@/components/MagneticLink";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center px-6 pt-32 pb-12 bg-white grid-pattern overflow-hidden">
      {/* Decorative background: gradients are much cheaper to paint than blur filters */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_90%_10%,var(--color-sky-100),transparent_45%),radial-gradient(circle_at_5%_95%,var(--color-blue-50),transparent_40%)] opacity-70" />

      <div
        aria-hidden="true"
        style={{ "--parallax": "200px" } as CSSProperties}
        className="parallax absolute top-1/4 left-0 w-full text-center pointer-events-none select-none opacity-[0.03]"
      >
        <span className="text-[20vw] font-black tracking-tighter uppercase text-slate-900">Creative</span>
      </div>

      <div
        aria-hidden="true"
        style={{ "--parallax": "-150px" } as CSSProperties}
        className="parallax absolute bottom-1/4 right-0 w-full text-right pr-20 pointer-events-none select-none opacity-[0.02]"
      >
        <span className="text-[15vw] font-black tracking-tighter uppercase text-slate-900">Developer</span>
      </div>

      <div className="container max-w-7xl mx-auto z-10">
        <div className="flex flex-col items-center text-center space-y-12">
          <div className="px-5 py-2 rounded-full border border-sky-100 bg-sky-50 text-sky-700 text-[10px] font-black uppercase tracking-[0.4em]">
            Digital Craftsman
          </div>

          <h1 className="animate-rise text-6xl sm:text-7xl md:text-[9rem] font-black tracking-tighter leading-[0.8] text-slate-900 uppercase">
            Fauzan <br />
            <span className="text-sky-500">Ashril Hakiim</span>
          </h1>

          <p className="animate-rise text-lg md:text-2xl text-slate-500 max-w-2xl leading-relaxed mx-auto font-medium">
            Building next-generation digital products with clean code,
            exceptional performance, and user-centric design.
          </p>

          <div className="animate-fade-up flex flex-wrap gap-6 justify-center pt-8 [animation-delay:150ms]">
            <MagneticLink
              href="#work"
              className="px-14 py-6 bg-sky-500 hover:bg-sky-600 text-white font-black text-[10px] uppercase tracking-widest rounded-full shadow-lg shadow-sky-500/20 hover:scale-105"
            >
              The Portfolio
            </MagneticLink>
            <MagneticLink
              href="#contact"
              className="px-14 py-6 bg-white border border-slate-200 text-slate-900 font-black text-[10px] uppercase tracking-widest rounded-full hover:bg-slate-50 shadow-sm"
            >
              Let&apos;s Connect
            </MagneticLink>
          </div>
        </div>

        <div className="animate-fade-up grid grid-cols-1 md:grid-cols-3 gap-12 mt-32 border-t border-slate-100 pt-12 [animation-delay:300ms]">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center md:text-left flex flex-col gap-2">
              <div className="text-5xl font-black text-slate-900 leading-none">{stat.value}</div>
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.3em]">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
