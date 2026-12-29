import type { CSSProperties } from "react";
import Image from "next/image";

const shape = (flip?: boolean): CSSProperties => ({
  mask: "url(/images/character/profil-siluet.webp) bottom / contain no-repeat",
  transform: flip ? "scaleX(-1)" : undefined,
});

/**
 * The character as a silhouette with its coloured version on top, cut to the shape of the F by Stage.
 * "hover": the F follows the pointer. "scroll": it grows while scrolling down.
 */
export default function Character({ reveal, flip, className }: { reveal: "hover" | "scroll"; flip?: boolean; className: string }) {
  return (
    <div data-figure={reveal} role="img" aria-label="Illustration of Fauzan in profile" className={`aspect-[1078/1400] ${className}`}>
      <div className="absolute inset-0 bg-ink" style={shape(flip)} />
      <div data-figure-color className="absolute inset-0" style={{ clipPath: "circle(0px)" }}>
        <Image src="/images/character/profil-warna.webp" alt="" fill preload sizes="(max-width: 1023px) 90vw, 45vw" className="object-contain object-bottom" style={{ transform: flip ? "scaleX(-1)" : undefined }} />
      </div>
    </div>
  );
}
