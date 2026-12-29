"use client";

import type { ComponentProps, PointerEvent } from "react";

/** Link that leans towards the mouse while it is hovered. */
export default function MagneticLink({ className = "", ...props }: ComponentProps<"a">) {
  const handleMove = (e: PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = e.currentTarget;
    const { left, top, width, height } = el.parentElement!.getBoundingClientRect();
    const x = (e.clientX - left - width / 2) * 0.3;
    const y = (e.clientY - top - height / 2) * 0.3;
    el.style.translate = `${x}px ${y}px`;
  };

  // The wrapper stays still, so measuring it is not affected by the movement.
  return (
    <span className="inline-block">
      <a
        {...props}
        onPointerMove={handleMove}
        onPointerLeave={(e) => {
          e.currentTarget.style.translate = "";
        }}
        className={`inline-block transition-all duration-300 ease-out ${className}`}
      />
    </span>
  );
}
