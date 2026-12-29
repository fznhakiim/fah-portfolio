import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { email, pages, socials } from "@/data/portfolio";
import { Rise, Roll } from "./Letters";
import Wave from "./Wave";

export const gutter = "px-5 md:px-[72px]";
export const external = { target: "_blank", rel: "noreferrer" };
export const order = (i: number) => ({ "--i": i }) as CSSProperties;

/** The menu at the top of every page. Stage draws the 3D F in the empty space on the left. */
export function Header() {
  return (
    <header data-reveal="view" className={`absolute inset-x-0 top-0 z-20 flex h-20 md:h-[146px] items-center justify-end font-display text-lg md:text-[clamp(1.19rem,1.97vw,28.56px)] leading-none ${gutter}`}>
      <nav aria-label="Main" className="hidden md:flex gap-[clamp(1.5rem,4.8vw,70px)]">
        {pages.map(({ name, href }, i) => (
          <Link key={href} href={href} className="fade py-2" style={order(i)}><Roll>{name}</Roll></Link>
        ))}
        <a href="#contact" className="fade py-2" style={order(4)}><Roll>Contact</Roll></a>
      </nav>
      <button type="button" data-menu-switch className="md:hidden py-3">Menu</button>
    </header>
  );
}

const label = "text-xs md:text-sm uppercase tracking-[0.1em] text-mute";

/** A slanted edge, cut like the arms of the F. Stage flattens it when a section settles. */
function Slant({ end }: { end?: boolean }) {
  return (
    <svg
      data-move={end ? "rim-end" : "rim-top"}
      aria-hidden="true"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className={`absolute inset-x-0 h-[14svh] md:h-[24svh] w-full fill-bg ${end ? "top-[calc(100%-1px)] origin-top" : "bottom-[calc(100%-1px)] origin-bottom"}`}
      style={{ transform: "scaleY(0)" }}
    >
      <path d={end ? "M0 0H100L0 100Z" : "M0 100L100 0V100Z"} />
    </svg>
  );
}

/**
 * The frame of every page. `hero` stays in place for one screen while the content slides
 * over it. The contact section waits underneath and is uncovered at the end.
 */
export default function Shell({ hero, next, children }: { hero?: ReactNode; next: { label?: string; name: string; href: string }; children: ReactNode }) {
  return (
    <main className="relative overflow-x-clip">
      {hero && <div className="relative z-[1] -mb-[100svh] h-[200svh]">{hero}</div>}
      <div className="relative z-10 bg-bg">
        {hero && <Slant />}
        {children}
        <Slant end />
      </div>

      <section
        data-reveal="end"
        className={`zone-blue relative contact bg-bg flex min-h-svh flex-col justify-between gap-16 pt-20 md:pt-[11svh] pb-7 ${gutter}`}
      >
        <div>
          <p className="fade text-xl md:text-[26px] text-mute">Got a project, a collaboration, or an idea? <span className="font-semibold text-accent">Say hi.</span></p>
          <div className="mt-2 flex flex-wrap items-end justify-between gap-x-10 gap-y-8">
            <h2 className="font-display text-[clamp(3.74rem,min(9.86vw,20.4svh),11.56rem)] leading-none">
              <a href={`mailto:${email}`}><Wave>Let’s talk</Wave></a>
            </h2>
            <Link href={next.href} className="group fade pb-3" style={order(5)}>
              <span className={label}>{next.label ?? "Next page"}</span>
              <span className="mt-1 flex items-center gap-3 font-display text-2xl md:text-[clamp(1.7rem,3.13vw,3.06rem)] leading-none">
                <Roll>{next.name}</Roll>
                <span aria-hidden="true" className="transition-transform duration-500 ease-out group-hover:translate-x-3">→</span>
              </span>
            </Link>
          </div>
        </div>

        <footer>
          <div className="grid grid-cols-2 gap-x-6 gap-y-9 border-t border-line pt-8 md:grid-cols-[1.9fr_1fr_0.9fr]">
            <div className="max-md:col-span-2">
              <p className={label}>Email</p>
              <a href={`mailto:${email}`} className="mt-4 inline-block font-display text-[clamp(1.19rem,1.84vw,1.77rem)] leading-none"><Roll>{email}</Roll></a>
            </div>
            <div>
              <p className={label}>Socials</p>
              <ul className="mt-3 text-lg">
                {socials.map(({ name, url }) => (
                  <li key={name}><a href={url} {...external} className="inline-block py-[3px]"><Roll>{name}</Roll></a></li>
                ))}
              </ul>
            </div>
            <div>
              <p className={label}>Menu</p>
              <ul className="mt-3 text-lg">
                {[...pages, { name: "Contact", href: "#contact" }].map(({ name, href }) => (
                  <li key={name}><Link href={href} className="inline-block py-[3px]"><Roll>{name}</Roll></Link></li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-6 flex items-center justify-between gap-6 text-sm md:text-base">
            <p className="flex items-center text-mute">
              <span data-logo-slot aria-hidden="true" className="mr-4 size-11 md:mr-6" />
              &copy; {new Date().getFullYear()} Fauzan Hakiim
            </p>
            <a href="#" className="py-2 font-semibold"><Roll>Back to top ↑</Roll></a>
          </div>
        </footer>
      </section>
      <div id="contact" />
    </main>
  );
}

/** The large heading at the top of an inner page. */
export function PageTitle({ eyebrow, children }: { eyebrow: string; children: string }) {
  return (
    <>
      <p className="fade text-sm uppercase tracking-[0.12em] text-accent">{eyebrow}</p>
      <h1 className="mt-4 font-display text-[clamp(3.06rem,9.52vw,9.52rem)] leading-none"><Rise>{children}</Rise></h1>
    </>
  );
}
