"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Work } from "@/data/portfolio";
import PrivateCover from "./PrivateCover";
import { scrollToY } from "@/lib/scroll";

/** The project list. Everything stays closed until the visitor picks one. */
export default function Projects({ work }: { work: Work[] }) {
  const [active, setActive] = useState(-1);

  const choose = (i: number, button: HTMLElement) => {
    if (i === active) return setActive(-1);
    // Work out where the row ends up once the open one has closed, and scroll only if it won't fit.
    const height = (n: number) => document.getElementById(`proyek-${n}`)?.firstElementChild?.scrollHeight ?? 0;
    const box = button.getBoundingClientRect();
    const top = box.top - (active !== -1 && active < i ? height(active) : 0);
    const margin = window.innerHeight * 0.1;
    if (top < margin || top + box.height + height(i) > window.innerHeight - margin) scrollToY(window.scrollY + top - margin);
    setActive(i);
  };

  return (
    <section>
      <div className="px-5 md:px-[72px] py-16 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-2 mb-6 lg:mb-10">
          <h2 className="font-display text-4xl md:text-6xl leading-none">Proyek</h2>
          <p className="text-lg text-mute">Semua dikerjakan bareng tim. Pilih satu buat lihat isinya.</p>
        </div>
        <div className="border-b border-line">
          {work.map(({ slug, name, text, role, did, stack, images, portrait }, i) => (
            <article key={name} className={`relative border-t border-line ${i === active ? "open zone-blue" : ""}`}>
              <div
                aria-hidden="true"
                className={`absolute inset-0 bg-glow transition-opacity duration-500 ${i === active ? "" : "opacity-0"}`}
              />
              <h3 className="relative">
                <button
                  type="button"
                  aria-expanded={i === active}
                  aria-controls={`proyek-${i}`}
                  onClick={(e) => choose(i, e.currentTarget)}
                  className="flex w-full items-center justify-between gap-4 px-4 md:px-7 py-4 lg:py-5 text-left font-display text-[1.7rem] md:text-4xl leading-none transition-colors hover:text-accent"
                >
                  {name}
                  <span
                    aria-hidden="true"
                    className={`relative size-5 md:size-6 shrink-0 transition-transform duration-700 ease-out before:absolute before:inset-x-0 before:top-1/2 before:h-0.5 before:-translate-y-1/2 before:bg-current after:absolute after:inset-y-0 after:left-1/2 after:w-0.5 after:-translate-x-1/2 after:bg-current after:transition-transform after:duration-500 ${i === active ? "rotate-180 after:scale-y-0" : ""}`}
                  />
                </button>
              </h3>
              <div id={`proyek-${i}`} className="body relative">
                <div className="min-h-0 overflow-hidden">
                  <div className="grid gap-6 pt-2 pb-8 px-4 md:px-7 lg:h-[40svh] lg:grid-cols-[1fr_auto] lg:grid-rows-[minmax(0,1fr)] lg:gap-12 lg:pt-[1svh] lg:pb-[2.5svh]">
                    <div className="text-lg leading-relaxed lg:text-[clamp(0.95rem,2.1svh,1.3rem)] lg:leading-[1.55]">
                      <p className="max-w-lg font-semibold">{text}</p>
                      <p className="mt-3 lg:mt-[1.4svh] max-w-lg">{did[0]}</p>
                      <p className="mt-3 lg:mt-[1.4svh] text-mute">{role}</p>
                      <p className="text-mute">{stack.join(", ")}</p>
                      <p className="mt-2 font-semibold">
                        <Link href={`/work/${slug}`} className="inline-block py-2 underline decoration-2 underline-offset-4 hover:text-accent">Lihat ceritanya →</Link>
                      </p>
                    </div>
                    <Shots name={name} slug={slug} images={portrait ? images : images.slice(0, 1)} />
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Shots({ name, slug, images }: { name: string; slug: string; images: string[] }) {
  const phone = images.length > 1;
  return (
    <Link href={`/work/${slug}`} data-label="Lihat" tabIndex={-1} aria-label={`Lihat cerita ${name}`} className="flex gap-3 md:gap-5 lg:h-full min-h-0">
      {images.length === 0 && <span className="relative block aspect-[2/1] max-lg:w-full lg:h-full"><PrivateCover name={name} /></span>}
      {images.map((src) => (
        <span key={src} className={`relative block overflow-hidden lg:h-full ${phone ? "aspect-[430/932] max-lg:w-1/3" : "aspect-[2/1] max-lg:w-full"}`}>
          <Image
            src={`/images/projects/${src}`}
            alt=""
            fill
            sizes={phone ? "(max-width: 1023px) 33vw, 20svh" : "(max-width: 1023px) 100vw, 74svh"}
            className="object-cover object-top"
          />
        </span>
      ))}
    </Link>
  );
}
