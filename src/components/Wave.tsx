"use client";

import type { PointerEvent } from "react";
import { Rise } from "./Letters";

/** Large text whose letters lift and turn towards the pointer, like a wave. */
export default function Wave({ children }: { children: string }) {
  const letters = (e: PointerEvent<HTMLElement>) => e.currentTarget.querySelectorAll<HTMLElement>(".rise");
  return (
    <span
      className="wave inline-block"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const reach = e.currentTarget.clientHeight * 1.5;
        for (const letter of letters(e)) {
          const box = letter.getBoundingClientRect();
          const away = (e.clientX - box.left - box.width / 2) / reach;
          const pull = Math.exp(-away * away * 5);
          letter.style.transform = `translateY(${-pull * 0.13}em) rotate(${-away * pull * 16}deg) scale(${1 + pull * 0.08})`;
          letter.style.color = `color-mix(in srgb, var(--color-accent) ${Math.round(pull * 100)}%, currentColor)`;
        }
      }}
      onPointerLeave={(e) => letters(e).forEach((letter) => Object.assign(letter.style, { transform: "", color: "" }))}
    >
      <Rise>{children}</Rise>
    </span>
  );
}
