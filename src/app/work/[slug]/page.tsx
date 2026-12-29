import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Light, Rise, Roll } from "@/components/Letters";
import PrivateCover from "@/components/PrivateCover";
import Shell, { Header, external, gutter, order } from "@/components/Shell";
import { work } from "@/data/portfolio";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return work.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = work.find((p) => p.slug === slug);
  if (!project) return {};
  return { title: project.name, description: project.text, alternates: { canonical: `/work/${slug}` } };
}

const heading = "font-display text-2xl md:text-3xl leading-none";

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = work.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const { name, text, problem, solution, did, role, stack, images, portrait, links } = work[index];
  const next = work[(index + 1) % work.length];
  const [cover, ...rest] = images;

  return (
    <Shell next={{ label: "Proyek berikutnya", name: next.name, href: `/work/${next.slug}` }}>
      <Header />
      <section data-reveal="view" className={`pt-32 md:pt-48 ${gutter}`}>
        <p className="fade text-lg md:text-xl font-semibold text-accent">{role}</p>
        <h1 className="mt-3 font-display text-[clamp(2.72rem,7.48vw,8.16rem)] leading-none"><Rise>{name}</Rise></h1>
        <p className="fade mt-5 max-w-2xl text-xl md:text-2xl leading-snug" style={order(3)}>{text}</p>
      </section>

      <div className={`pt-12 md:pt-20 ${gutter}`}>
        <div data-zoom className="origin-top will-change-transform">
          {portrait ? (
            <div className="grid grid-cols-3 gap-3 md:gap-8 bg-glow p-4 md:p-14">
              {images.map((src) => (
                <div key={src} className="relative aspect-[430/932] overflow-hidden">
                  <Image src={`/images/projects/${src}`} alt={`Tampilan ${name}`} fill preload sizes="30vw" className="object-cover object-top" />
                </div>
              ))}
            </div>
          ) : (
            <div className="relative aspect-[1919/900] overflow-hidden bg-line">
              {cover ? <Image src={`/images/projects/${cover}`} alt={`Tampilan utama ${name}`} fill preload sizes="100vw" className="object-cover object-top" /> : <PrivateCover name={name} />}
            </div>
          )}
        </div>
      </div>

      <section className={`grid gap-x-20 gap-y-16 py-24 md:py-40 lg:grid-cols-[1.7fr_1fr] ${gutter}`}>
        <div>
          <h2 className={`${heading} text-accent`}>Masalahnya</h2>
          <Light className="mt-5 text-[clamp(1.5rem,2.6vw,2.6rem)] font-medium leading-[1.25] tracking-[-0.015em]">{problem}</Light>
          <h2 className={`${heading} mt-16 md:mt-24 text-accent`}>Cara bikinnya</h2>
          <Light className="mt-5 text-[clamp(1.5rem,2.6vw,2.6rem)] font-medium leading-[1.25] tracking-[-0.015em]">{solution}</Light>
        </div>
        <div data-reveal="view">
          <h2 className={heading}>Yang saya kerjakan</h2>
          <ul className="mt-5 border-b border-line text-lg leading-relaxed">
            {did.map((item, i) => <li key={item} className="fade border-t border-line py-4" style={order(i)}>{item}</li>)}
          </ul>
          <p className="mt-8 text-mute">Dibuat dengan</p>
          <p className="mt-1 text-lg font-semibold">{stack.join(", ")}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {links.map(([label, url], i) => (
              <a key={url} href={url} {...external} className={`rounded-full border px-7 py-3.5 font-display text-lg leading-none transition-colors ${i ? "border-line hover:border-glow" : "border-glow bg-glow text-paper hover:bg-transparent hover:text-fg"}`}><Roll>{`${label} ↗`}</Roll></a>
            ))}
          </div>
          {links.length === 0 && <p className="text-mute">Kode dan aplikasinya tidak dibuka untuk umum.</p>}
        </div>
      </section>

      {!portrait && rest.length > 0 && (
        <div className={`grid gap-5 md:gap-8 pb-28 md:pb-44 md:grid-cols-2 ${gutter}`}>
          {rest.map((src) => (
            <div key={src} className={`relative aspect-[16/9] overflow-hidden bg-line ${rest.length === 1 ? "md:col-span-2" : ""}`}>
              <Image src={`/images/projects/${src}`} alt={`Tampilan lain ${name}`} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover object-top" />
            </div>
          ))}
        </div>
      )}
    </Shell>
  );
}
