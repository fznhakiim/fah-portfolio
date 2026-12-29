import type { Metadata } from "next";
import Gallery from "@/components/Gallery";
import { Rise } from "@/components/Letters";
import Shell, { Header, gutter } from "@/components/Shell";
import TechWall from "@/components/TechWall";
import { work } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Work",
  description: "Web, system, and AI projects by Fauzan Hakiim.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <Shell next={{ name: "About", href: "/about" }}>
      {/* The menu stays on screen while the gallery is pinned. */}
      <div className="absolute inset-x-0 top-0 z-20 lg:h-[calc(5*75svh+146px)] pointer-events-none">
        <div className="sticky top-0 h-[146px] [&_a]:pointer-events-auto [&_button]:pointer-events-auto"><Header /></div>
      </div>
      <Gallery work={work} />
      <section data-reveal="view" className={`py-24 md:py-36 ${gutter}`}>
        <h2 className="font-display text-[clamp(2.38rem,5.44vw,5.78rem)] leading-none"><Rise>What I work with</Rise></h2>
        <div className="mt-10 md:mt-14"><TechWall /></div>
      </section>
    </Shell>
  );
}
