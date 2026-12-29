import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import FloatingAssets from "@/components/FloatingAssets";
import { socials } from "@/data/portfolio";
import { FaGithub, FaLinkedin, FaInstagram, FaEnvelope } from "react-icons/fa6";
import type { IconType } from "react-icons";
import { ArrowUpRight } from "lucide-react";

// Rebuilt daily at most, which keeps the footer year current.
export const revalidate = 86400;

const iconMap: Record<string, IconType> = {
  github: FaGithub,
  linkedin: FaLinkedin,
  mail: FaEnvelope,
  instagram: FaInstagram,
};

const navItems = ["Work", "Skills", "Contact"];
const email = "fauzan.ashril.hakiim.tik23@stu.pnj.ac.id";

export default function Home() {
  return (
    <main id="top" className="relative bg-white selection:bg-sky-100 selection:text-sky-900 overflow-x-clip grid-pattern">
      <div aria-hidden="true" className="scroll-progress fixed top-0 inset-x-0 h-1 bg-sky-500 z-[1000]" />
      <FloatingAssets />

      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full z-[100] px-6 py-6 md:px-8 md:py-8 flex justify-between items-center bg-white/80 backdrop-blur-md border-b border-slate-100">
        <a href="#top" aria-label="FAH, back to top" className="text-lg font-black tracking-widest text-slate-900 uppercase hover:text-sky-500 transition-colors">
          F<span className="text-sky-500">A</span>H<span className="text-slate-300">.</span>
        </a>
        <div className="flex gap-4 sm:gap-8 items-center">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-[10px] font-black uppercase tracking-[0.2em] sm:tracking-[0.4em] text-slate-500 hover:text-sky-600 transition-colors"
            >
              {item}
            </a>
          ))}
        </div>
      </nav>

      <Hero />
      <Projects />
      <Skills />

      {/* Social / Connect Section */}
      <section id="contact" className="py-40 px-6 bg-slate-50 border-t border-slate-100">
        <div className="container max-w-7xl mx-auto flex flex-col gap-24">
          <div className="space-y-6 text-center">
            <span className="text-sky-500 font-bold text-xs uppercase tracking-[0.6em]">Collaboration</span>
            <h2 className="text-5xl sm:text-6xl md:text-8xl font-black tracking-tighter leading-none text-slate-900 uppercase">
              Let&apos;s craft <br /> <span className="text-slate-400 opacity-80">Legendary.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-10">
              <p className="text-slate-500 text-xl leading-relaxed font-medium">
                Pioneering digital excellence with high-performance engineering.
                Ready for the next big challenge.
              </p>
              <div className="flex flex-wrap gap-4">
                {socials.map((social) => {
                  const Icon = iconMap[social.icon];
                  return (
                    <a
                      key={social.name}
                      href={social.url}
                      target={social.url.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer"
                      data-cursor-text={social.name}
                      className="flex items-center gap-4 px-8 py-4 rounded-full bg-white border border-slate-200 hover:border-sky-500 hover:text-sky-600 text-slate-600 font-black text-[10px] uppercase tracking-widest transition-all duration-300 shadow-sm"
                    >
                      <Icon className="w-4 h-4" />
                      {social.name}
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7">
              <a href={`mailto:${email}`} className="group block p-12 md:p-16 rounded-[3rem] bg-white border border-slate-200 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:scale-[1.02] transition-all">
                <div className="flex flex-col gap-8">
                  <span className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">Official Inquiry</span>
                  <div className="flex items-center justify-between">
                    <span className="text-lg md:text-2xl font-black tracking-tighter text-slate-900 uppercase break-all">
                      {email}
                    </span>
                    <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-sky-500 text-white flex items-center justify-center -rotate-45 group-hover:rotate-0 transition-transform duration-500 shadow-lg shadow-sky-500/20">
                      <ArrowUpRight className="w-6 h-6 md:w-8 md:h-8" />
                    </div>
                  </div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-20 text-center bg-slate-50 border-t border-slate-100">
        <p className="text-[12px] font-black uppercase tracking-[0.8em] text-slate-500 opacity-80">&copy; {new Date().getFullYear()} Fauzan Ashril Hakiim</p>
      </footer>
    </main>
  );
}
