"use client";

import { useEffect, useRef } from "react";

/** Mouse-only cursor. Writes to the DOM directly, so moving the mouse never re-renders React. */
export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const ring = ringRef.current;
    const text = textRef.current;
    if (!cursor || !ring || !text) return;
    if (!matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;

    const root = document.documentElement;
    let targetX = 0, targetY = 0, x = 0, y = 0, frame = 0;

    // The loop stops once the cursor has caught up, so an idle page does no work.
    const tick = () => {
      x += (targetX - x) * 0.35;
      y += (targetY - y) * 0.35;
      const settled = Math.abs(targetX - x) + Math.abs(targetY - y) < 0.1;
      cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      frame = settled ? 0 : requestAnimationFrame(tick);
    };

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      targetX = e.clientX;
      targetY = e.clientY;
      if (!root.classList.contains("custom-cursor")) {
        x = targetX;
        y = targetY;
        root.classList.add("custom-cursor");
        cursor.style.opacity = "1";
      }
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const handleOver = (e: PointerEvent) => {
      const target = e.target instanceof Element ? e.target.closest("a, button") : null;
      ring.toggleAttribute("data-hover", !!target);
      text.textContent = target?.getAttribute("data-cursor-text") ?? "";
    };

    const handleLeave = () => {
      root.classList.remove("custom-cursor");
      cursor.style.opacity = "0";
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerover", handleOver, { passive: true });
    root.addEventListener("pointerleave", handleLeave);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerover", handleOver);
      root.removeEventListener("pointerleave", handleLeave);
      cancelAnimationFrame(frame);
      handleLeave();
    };
  }, []);

  return (
    <div ref={cursorRef} aria-hidden="true" className="fixed top-0 left-0 z-[10000] pointer-events-none opacity-0">
      <div
        ref={ringRef}
        className="absolute -translate-x-1/2 -translate-y-1/2 size-10 data-hover:size-24 rounded-full border-2 border-sky-500 data-hover:bg-sky-500/20 flex items-center justify-center transition-all duration-200"
      >
        <span ref={textRef} className="text-[10px] font-black uppercase text-sky-700" />
      </div>
      <div className="absolute -translate-x-1/2 -translate-y-1/2 size-1.5 bg-sky-500 rounded-full" />
    </div>
  );
}
