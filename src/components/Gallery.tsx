"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Work } from "@/data/portfolio";
import { Rise } from "./Letters";
import PrivateCover from "./PrivateCover";

const link = "py-2 underline decoration-2 underline-offset-4 hover:text-accent";

function Cover({ name, images, portrait, first, sizes }: { name: string; images: string[]; portrait?: boolean; first?: boolean; sizes: string }) {
  if (!images.length) return <PrivateCover name={name} />;
  if (!portrait) return <Image src={`/images/projects/${images[0]}`} alt="" fill preload={first} sizes={sizes} className="object-cover object-left-top" />;
  return (
    <span className="absolute inset-0 flex justify-center gap-[4%] bg-glow pt-[6%]">
      {images.map((src) => (
        <span key={src} className="relative aspect-[430/932] w-[24%] shrink-0 self-start overflow-hidden">
          <Image src={`/images/projects/${src}`} alt="" fill sizes="20vw" className="object-cover object-top" />
        </span>
      ))}
    </span>
  );
}

/** One project per screen on large displays: Stage moves the cards, this keeps the text in step. */
export default function Gallery({ work }: { work: Work[] }) {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const update = () => {
      const box = ref.current!.getBoundingClientRect();
      const passed = Math.min(1, Math.max(0, -box.top / Math.max(1, box.height - window.innerHeight)));
      setActive(Math.round(passed * (work.length - 1)));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [work.length]);

  const current = work[active];
  return (
    <section ref={ref} data-gallery className="gallery" style={{ "--count": work.length } as CSSProperties}>
      <h1 className="sr-only">Work</h1>
      <div className="max-lg:hidden sticky top-0 grid h-svh grid-cols-[39%_61%] overflow-hidden">
        <div className="flex items-center pl-[72px] pr-6 pt-16">
          <div key={current.slug} aria-live="polite" className="max-w-[32rem]">
            <p className="text-sm uppercase tracking-[0.18em] text-mute">Proyek pilihan</p>
            <h2 className="mt-4 font-display text-[clamp(2.18rem,3.67vw,4.08rem)] leading-none"><Rise now>{current.name}</Rise></h2>
            <div className="soft-in">
              <p className="mt-3 font-semibold text-accent xl:text-lg">{current.role}</p>
              <p className="mt-4 leading-relaxed xl:text-lg xl:leading-relaxed">{current.text} {current.problem}</p>
              <p className="mt-4 flex flex-wrap gap-x-7 font-semibold">
                <Link href={`/work/${current.slug}`} className={link}>Lihat ceritanya →</Link>
                {current.links.slice(0, 1).map(([label, url]) => (
                  <a key={url} href={url} target="_blank" rel="noreferrer" className={link}>{label} ↗</a>
                ))}
              </p>
            </div>
          </div>
        </div>
        <div className="relative mt-[130px] overflow-hidden">
          <div aria-hidden="true" className="absolute inset-0 bg-glow [clip-path:polygon(34%_0,100%_0,100%_100%,8%_100%)]" />
          {work.map(({ slug, name, images, portrait }, i) => (
            <Link
              key={slug}
              href={`/work/${slug}`}
              data-card
              data-label="Lihat"
              tabIndex={-1}
              aria-label={`Lihat cerita ${name}`}
              className="absolute left-[8%] right-[16%] top-1/2 aspect-[16/9.4] max-h-[62svh] overflow-hidden bg-line will-change-transform"
              style={{ opacity: i ? 0 : 1 }}
            >
              <Cover name={name} images={images} portrait={portrait} first={i === 0} sizes="50vw" />
            </Link>
          ))}
        </div>
      </div>

      <div className="lg:hidden grid gap-16 px-5 md:px-[72px] pt-28 md:pt-44 pb-8">
        {work.map(({ slug, name, role, text, images, portrait }) => (
          <article key={slug} data-reveal="view">
            <Link href={`/work/${slug}`} className="block">
              <span className="relative block aspect-[16/10] overflow-hidden bg-line">
                <Cover name={name} images={images} portrait={portrait} sizes="100vw" />
              </span>
              <h2 className="mt-5 font-display text-3xl md:text-5xl leading-none"><Rise>{name}</Rise></h2>
              <p className="mt-2 font-semibold text-accent">{role}</p>
              <p className="mt-3 text-lg leading-relaxed">{text}</p>
              <p className="mt-2 font-semibold underline decoration-2 underline-offset-4">Lihat ceritanya →</p>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
