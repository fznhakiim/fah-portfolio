"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { pages } from "@/data/portfolio";
import { clipF, drawF, mixRgb, type Rgb } from "@/lib/drawF";
import { scroller, scrollToY } from "@/lib/scroll";


const clamp = (n: number) => Math.min(1, Math.max(0, n));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (t: number) => t * t * (3 - 2 * t);
const inOut = (t: number) => (t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2);
const out = (t: number) => 1 - (1 - t) ** 4;

const all = (selector: string) => [...document.querySelectorAll<HTMLElement>(selector)];
const one = (selector: string) => document.querySelector<HTMLElement>(selector);

/** One of the theme colours from globals.css, as numbers the canvas can shade. */
function themeColor(name: string): Rgb {
  const ctx = document.createElement("canvas").getContext("2d")!;
  ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue(`--color-${name}`);
  const hex = String(ctx.fillStyle);
  return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as Rgb;
}

/** The animated parts of the current page, with sizes read once instead of on every frame. */
function scan() {
  const w = document.documentElement.clientWidth;
  // Same breakpoints as the CSS, which count the scrollbar as part of the width.
  const from = (width: number) => window.matchMedia(`(min-width: ${width}px)`).matches;
  const h = window.innerHeight;
  const y = window.scrollY;
  const top = (el: Element) => el.getBoundingClientRect().top + y;
  const title = one("[data-move=title]");
  const rows = all("[data-move=row]");
  const gallery = one("[data-gallery]");
  const blue = one("[data-blue]");
  const slot = one("[data-logo-slot]");
  const contact = one("[data-reveal=end]");
  const pinned = gallery && from(1024) ? gallery.offsetHeight - h : 0;
  const slotBox = slot?.getBoundingClientRect();
  return {
    w, h, title, rows, pinned, contact,
    wide: from(768),
    paper: themeColor("paper"),
    glow: themeColor("glow"),
    // Where a blue opening section ends, so the F can change colour as it crosses the edge.
    blueEnd: blue ? (gallery || location.pathname !== "/" ? top(blue) + blue.offsetHeight : h) : -999,
    // Where the contact section starts, which can be taller than the screen on phones.
    end: contact ? document.documentElement.scrollHeight - contact.offsetHeight : 1e6,
    range: Math.max(1, document.documentElement.scrollHeight - h),
    rimTop: one("[data-move=rim-top]"),
    rimEnd: one("[data-move=rim-end]"),
    lights: all("[data-light]").map((el) => ({ words: [...el.children] as HTMLElement[], top: top(el), height: el.offsetHeight, lit: -1 })),
    strip: title ? [top(title), top(rows[rows.length - 1]) + rows[0].offsetHeight] : [0, 0],
    loops: rows.map((row) => row.scrollWidth / 2),
    titleLoop: title ? title.scrollWidth / 4 : 1,
    cards: pinned ? all("[data-card]") : [],
    tiles: all("[data-wall] > li"),
    zoom: one("[data-zoom]"),
    // Where the F rests in the footer, measured from the bottom of the screen.
    slotX: slotBox ? slotBox.left + slotBox.width / 2 : 0,
    slotUp: slotBox && contact ? contact.getBoundingClientRect().bottom - slotBox.top - slotBox.height / 2 : 0,
    figure: all("[data-figure]").map((el) => ({
      el,
      color: el.querySelector<HTMLElement>("[data-figure-color]")!,
      follow: el.dataset.figure === "hover",
      size: Math.hypot(el.offsetWidth, el.offsetHeight),
      radius: 0, x: 0, y: 0, shown: -1,
    }))[0],
  };
}

/**
 * Everything that moves outside the normal page flow: smooth scrolling, the loading screen,
 * the 3D F and its menu, the mouse pointer, and the transition between pages. It lives in the
 * layout, so it keeps running when the page changes, and moves the page's [data-*] elements
 * from a single animation frame.
 */
export default function Stage() {
  const router = useRouter();
  const pathname = usePathname();
  const routerRef = useRef(router);
  const arrived = useRef<() => void>(() => {});
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const loaderRef = useRef<HTMLDivElement>(null);
  const wallRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLElement>(null);

  useEffect(() => {
    routerRef.current = router;
  }, [router]);

  useEffect(() => {
    const root = document.documentElement;
    const canvas = canvasRef.current!;
    const loader = loaderRef.current!;
    const wall = wallRef.current!;
    const count = countRef.current!;
    const frame = frameRef.current!;
    const dot = dotRef.current!;
    const logo = logoRef.current!;
    const tip = logo.firstElementChild as HTMLElement;
    const menu = menuRef.current!;
    const ctx = canvas.getContext("2d")!;

    let stopped = false;
    const cleanups: (() => void)[] = [];
    const listen = <K extends keyof WindowEventMap>(type: K, fn: (e: WindowEventMap[K]) => void, options?: AddEventListenerOptions) => {
      window.addEventListener(type, fn, options);
      cleanups.push(() => window.removeEventListener(type, fn, options));
    };

    // Lenis switches itself off when the system asks for less motion, which made scrolling
    // jump on Windows with animation effects off. The site owner wants it on for everyone.
    const lenis = new Lenis({ lerp: 0.09, respectReducedMotion: false });
    scroller.lenis = lenis;

    // --- Canvas for the F: it is never drawn larger than on the loading screen ---
    const box = 300;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = canvas.height = box * dpr;

    let page = scan();
    const measure = () => {
      const { figure } = page;
      page = scan();
      if (figure && page.figure?.el === figure.el) Object.assign(page.figure, { radius: figure.radius, x: figure.x, y: figure.y });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    listen("resize", measure);

    // --- Reveals ---
    const reveal = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.setAttribute("data-in", "");
        reveal.unobserve(entry.target);
      }),
      { rootMargin: "0px 0px -12% 0px" },
    );
    const startReveals = () => all("[data-reveal=view]:not([data-in])").forEach((el) => reveal.observe(el));

    // --- Values that timed animations change ---
    // hold: 1 keeps the F at the centre of the screen, 0 lets it follow the scroll.
    const pose = { hold: 1, flat: 1, spin: 0, alpha: 0, tint: 1 };
    const tween = (ms: number, step: (t: number) => void) =>
      new Promise<void>((done) => {
        const start = performance.now();
        const tick = (now: number) => {
          if (stopped) return;
          const t = clamp((now - start) / ms);
          step(t);
          if (t < 1) requestAnimationFrame(tick);
          else done();
        };
        requestAnimationFrame(tick);
      });

    // --- Pointer ---
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const pointer = { x: -999, y: -999, nx: 0 };
    if (fine) {
      listen("pointermove", (e) => {
        if (e.pointerType !== "mouse") return;
        Object.assign(pointer, { x: e.clientX, y: e.clientY, nx: (e.clientX / page.w) * 2 - 1 });
        root.setAttribute("data-cursor", "");
        dot.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
        const target = e.target instanceof Element ? e.target : null;
        const label = target?.closest<HTMLElement>("[data-label]")?.dataset.label;
        dot.toggleAttribute("data-label", Boolean(label));
        if (label) dot.firstElementChild!.textContent = label;
        dot.toggleAttribute("data-over", !label && Boolean(target?.closest("a, button, input")));
      }, { passive: true });
    }

    // --- The F as a button: home at the top, a menu while floating, back to top at the end ---
    let place: "head" | "float" | "foot" = "head";
    let dragged = 0, dragX = 0, dragging = false, twist = 0, twistSpeed = 0;
    const setMenu = (open: boolean, below = false) => {
      menu.toggleAttribute("data-open", open);
      menu.toggleAttribute("data-below", below);
      menu.inert = !open;
      logo.setAttribute("aria-expanded", String(open && !below));
      label();
    };
    const label = () => {
      const open = menu.hasAttribute("data-open");
      const text = place === "head" ? "Home" : place === "foot" ? "Back to top" : open ? "Close" : "Menu";
      if (tip.textContent !== text) tip.textContent = text;
      logo.dataset.place = place;
    };
    const grab = (e: PointerEvent) => {
      dragging = true;
      dragged = 0;
      dragX = e.clientX;
      logo.setPointerCapture(e.pointerId);
    };
    const pull = (e: PointerEvent) => {
      if (!dragging) return;
      const step = e.clientX - dragX;
      dragX = e.clientX;
      dragged += Math.abs(step);
      twist += step * 1.6;
      twistSpeed = step * 60;
    };
    const drop = () => (dragging = false);
    logo.addEventListener("pointerdown", grab);
    logo.addEventListener("pointermove", pull);
    logo.addEventListener("pointerup", drop);
    logo.addEventListener("pointercancel", drop);
    label();
    menu.inert = true;

    // --- One frame ---
    let drift = 0, tilt = 0, last = performance.now(), nextGlow = 0, request = 0;
    const draw = (now: number) => {
      request = requestAnimationFrame(draw);
      const dt = Math.min(50, now - last) / 1000;
      last = now;
      lenis.raf(now);
      const y = lenis.animatedScroll;
      const { w, h, wide, range, end, pinned, figure } = page;

      // Slanted edges between the sections: flat when a section settles, bent in between.
      const slant = (t: number) => `scaleY(${Math.sin(Math.PI * clamp(t)).toFixed(4)})`;
      const uncover = (y - (end - h)) / h;
      if (page.rimTop) page.rimTop.style.transform = slant(y / h);
      if (page.rimEnd) page.rimEnd.style.transform = slant(uncover);
      if (uncover > 0.42 && pose.hold < 0.5) page.contact?.setAttribute("data-in", "");

      // Paragraphs light up word by word.
      for (const light of page.lights) {
        const read = clamp((h * 0.86 - (light.top - y)) / (h * 0.4 + light.height)) * (light.words.length + 3);
        if (read === light.lit) continue;
        light.lit = read;
        light.words.forEach((word, i) => {
          const value = String(+Math.max(0.16, Math.min(1, (read - i) / 3)).toFixed(2));
          if (word.style.opacity !== value) word.style.opacity = value;
        });
      }

      // The strips keep drifting, and scrolling pushes them faster.
      if (page.title && y + h > page.strip[0] && y < page.strip[1]) {
        drift += dt * 46 + Math.abs(lenis.velocity) * 0.55;
        page.title.style.transform = `translate3d(${-((drift * 0.8) % page.titleLoop)}px, 0, 0)`;
        page.rows.forEach((row, i) => {
          const x = drift % page.loops[i];
          row.style.transform = `translate3d(${i % 2 ? x - page.loops[i] : -x}px, 0, 0)`;
        });
      }

      // Work page: a deck of cards. The top one is thrown off to the left, the next moves forward.
      if (page.cards.length) {
        const position = clamp(y / pinned) * (page.cards.length - 1);
        const whole = Math.floor(position);
        const at = whole + inOut(clamp((position - whole - 0.15) / 0.7));
        page.cards.forEach((card, i) => {
          const d = i - at;
          const wait = Math.max(0, d);
          const thrown = Math.max(0, -d);
          card.style.transform = `translate3d(calc(${(-thrown * 125).toFixed(2)}% + ${(wait * 44).toFixed(1)}px), calc(${(-50 - thrown * 30).toFixed(2)}% - ${(wait * 40).toFixed(1)}px), 0) rotate(${(-thrown * 16).toFixed(2)}deg) scale(${(1 - wait * 0.05).toFixed(4)})`;
          card.style.opacity = String(clamp(3.4 - wait) * (thrown >= 1 ? 0 : 1));
          card.style.zIndex = String(page.cards.length - i);
        });
      }

      if (page.zoom) page.zoom.style.transform = `scale(${mix(0.82, 1, smooth(clamp(y / (h * 0.55)))).toFixed(4)})`;

      // The tool wall lights a random tile now and then.
      if (page.tiles.length && now > nextGlow) {
        nextGlow = now + 420;
        page.tiles.forEach((tile) => Math.random() < 0.35 && tile.removeAttribute("data-on"));
        page.tiles[Math.floor(Math.random() * page.tiles.length)].setAttribute("data-on", "");
      }

      // The character: an F of colour that follows the pointer, or grows with the scroll.
      if (figure) {
        const follow = figure.follow && fine;
        const ease = 1 - Math.exp(-dt * 9);
        if (follow) {
          const area = figure.el.getBoundingClientRect();
          const x = pointer.x - area.left;
          const top = pointer.y - area.top;
          const inside = pose.hold === 0 && y < h * 0.4 && x > -20 && x < area.width + 20 && top > 0 && top < area.height;
          if (figure.radius < 0.05) Object.assign(figure, { x, y: top });
          figure.x = mix(figure.x, x, 1 - Math.exp(-dt * 16));
          figure.y = mix(figure.y, top, 1 - Math.exp(-dt * 16));
          figure.radius = mix(figure.radius, inside ? area.width * 0.0088 : 0, ease);
        } else {
          figure.x = figure.el.offsetWidth * 0.5;
          figure.y = figure.el.offsetHeight * 0.26;
          figure.radius = mix(figure.radius, smooth(clamp((y - h * 0.04) / (h * 0.3))) * figure.size * 0.06, ease);
        }
        const radius = figure.radius < 0.01 ? 0 : figure.radius;
        if (radius || figure.shown) {
          figure.color.style.clipPath = clipF(figure.x - (follow ? 26 * radius : 0), figure.y - (follow ? 30 * radius : 0), radius);
          figure.shown = radius;
        }
      }

      // The F: in the header, then floating at the bottom, then in the footer.
      const leave = smooth(clamp((y - pinned - h * 0.12) / (h * 0.5)));
      const arrive = smooth(clamp((y - (range - h * 0.6)) / (h * 0.5)));
      const headY = (wide ? 73 : 40) - (page.blueEnd === h && page.rimTop ? 0 : Math.max(0, y - pinned));
      let x = mix(mix(wide ? 98 : 38, w / 2, leave), page.slotX, arrive);
      let top = mix(mix(headY, h - (wide ? 66 : 50), leave), h - page.slotUp, arrive);
      let size = mix(mix(wide ? 38 : 28, wide ? 46 : 36, leave), wide ? 32 : 26, arrive);

      tilt = mix(tilt, pointer.nx, 1 - Math.exp(-dt * 5));
      twist += dragging ? 0 : twistSpeed * dt;
      twistSpeed *= Math.exp(-dt * 2.2);
      const turn = inOut(clamp((now % 6500) / 1500)) * 360;
      let yaw = -30 + tilt * 24 + (y / h) * 170 + (dragging ? 0 : turn) + twist;
      let pitch = -12;
      // White on blue, blue on the light parts of the page.
      const below = (edge: number) => smooth(clamp((top - edge) / 50 + 0.5));
      let tint = below(page.blueEnd - y) * (1 - below(h - uncover * h));
      if (pose.hold > 0) {
        x = mix(x, w / 2, pose.hold);
        top = mix(top, h / 2, pose.hold);
        size = mix(size, Math.min(w * 0.3, 150), pose.hold);
        yaw = mix(yaw, Math.round(yaw / 360) * 360, pose.hold);
        pitch = mix(pitch, 0, pose.hold);
        tint = mix(tint, pose.tint, pose.hold);
      }

      const nowAt = arrive > 0.5 ? "foot" : leave > 0.5 ? "float" : "head";
      if (nowAt !== place) {
        place = nowAt;
        setMenu(false);
      }
      logo.style.transform = `translate3d(${x - 32}px, ${top - 32}px, 0)`;
      canvas.style.transform = `translate3d(${x - box / 2}px, ${top - box / 2}px, 0)`;
      canvas.style.opacity = String(pose.alpha);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, box, box);
      ctx.translate(box / 2, box / 2);
      drawF(ctx, { size, yaw: yaw + pose.spin, pitch, flat: pose.flat, color: mixRgb(page.paper, page.glow, tint) });
    };
    request = requestAnimationFrame(draw);

    // A slanted blue sheet, cut like the arms of the F: it comes in from the left and leaves to the right.
    const wipe = (from: number, to: number) => {
      const [left, right] = [from * 135 - 5, to * 135 - 5];
      return `polygon(${left}% 0, ${right}% 0, ${right - 30}% 100%, ${left - 30}% 100%)`;
    };
    // --- Loading screen ---
    let busy = true;
    const intro = async () => {
      lenis.stop();
      await Promise.all([
        tween(1000, (t) => {
          count.textContent = String(Math.round(inOut(t) * 100)).padStart(3, "0");
          pose.alpha = clamp(t * 3);
        }),
        document.fonts.ready,
      ]);
      await tween(420, (t) => {
        count.style.opacity = String(1 - t);
        pose.flat = 1 - t;
        pose.spin = out(t) * 40;
      });
      // The F grows until its stem fills the screen with blue, then the blue is wiped away.
      const unit = Math.min(page.w * 0.3, 150) / 100;
      const reach = Math.hypot(page.w, page.h) / 24;
      wall.style.opacity = "1";
      pose.tint = 0;
      await tween(800, (t) => {
        const grown = inOut(t);
        wall.style.clipPath = clipF(page.w / 2 - 32.5 * unit * (1 - grown), page.h / 2 - 38 * unit * (1 - grown), unit * (reach / unit) ** grown);
      });
      loader.style.background = "none";
      setTimeout(startReveals, 250);
      tween(1000, (t) => {
        pose.hold = 1 - inOut(t);
        pose.spin = mix(40, 360, inOut(t));
      }).then(() => (pose.spin = 0));
      await tween(750, (t) => (wall.style.clipPath = wipe(inOut(t) * 1.3 - 0.3, 1.1)));
      loader.style.display = "none";
      lenis.start();
      busy = false;
    };
    intro();

    // --- Transition between pages, also used for links within a page ---
    let waiting: (() => void) | null = null;
    arrived.current = () => {
      measure();
      if (waiting) waiting();
      else if (!busy) startReveals();
    };
    const go = async (path: string, hash: string) => {
      if (busy) return;
      busy = true;
      setMenu(false);
      lenis.stop();
      frame.style.visibility = "visible";
      await tween(520, (t) => {
        frame.style.clipPath = wipe(-0.3, inOut(t) * 1.1);
        pose.hold = inOut(t);
        pose.spin = pose.hold * 180;
      });
      if (path !== location.pathname) {
        const ready = new Promise<void>((done) => (waiting = done));
        routerRef.current.push(path, { scroll: false });
        await Promise.race([ready, new Promise((done) => setTimeout(done, 8000))]);
        waiting = null;
      }
      lenis.resize();
      const target = hash ? document.getElementById(hash) : null;
      scrollToY(target ? Math.min(page.end, target.getBoundingClientRect().top + window.scrollY) : 0, true);
      measure();
      setTimeout(startReveals, 260);
      await tween(680, (t) => {
        frame.style.clipPath = wipe(inOut(t) * 1.3 - 0.3, 1.1);
        pose.hold = 1 - inOut(t);
        pose.spin = 360 - pose.hold * 180;
      });
      pose.spin = 0;
      frame.style.visibility = "hidden";
      lenis.start();
      busy = false;
    };
    // Runs before the links' own handlers, so the page changes only after the screen is covered.
    listen("click", (e) => {
      if (e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || !(e.target instanceof Element)) return;
      const hit = e.target.closest("button, a");
      if (hit === logo) {
        if (dragged > 6) return;
        if (place === "float") setMenu(!menu.hasAttribute("data-open"));
        else go(place === "head" ? "/" : location.pathname, "");
        return;
      }
      if (hit?.matches("[data-menu-switch]")) return setMenu(!menu.hasAttribute("data-open"), true);
      setMenu(false);
      if (!(hit instanceof HTMLAnchorElement) || hit.target || hit.origin !== location.origin) return;
      e.preventDefault();
      go(hit.getAttribute("href")!.startsWith("#") ? location.pathname : hit.pathname, hit.hash.slice(1));
    }, { capture: true });
    listen("keydown", (e) => {
      if (e.key === "Escape") setMenu(false);
    });
    // The contact section lies under the page, so bring it into view for keyboard users.
    listen("focusin", (e) => {
      const el = e.target as Element;
      if (el.closest("[data-reveal=end]") && el.matches(":focus-visible")) scrollToY(root.scrollHeight - window.innerHeight);
    });

    return () => {
      stopped = true;
      cancelAnimationFrame(request);
      cleanups.forEach((fn) => fn());
      logo.removeEventListener("pointerdown", grab);
      logo.removeEventListener("pointermove", pull);
      logo.removeEventListener("pointerup", drop);
      logo.removeEventListener("pointercancel", drop);
      observer.disconnect();
      reveal.disconnect();
      lenis.destroy();
      scroller.lenis = null;
    };
  }, []);

  // Declared after the setup above, so `arrived` is ready on the first run too.
  useEffect(() => {
    arrived.current();
  }, [pathname]);

  return (
    <>
      <noscript><style>{".loader{display:none}.rise>b,.fade{transform:none!important;opacity:1!important}"}</style></noscript>
      <div aria-hidden="true">
        <div ref={frameRef} className="invisible fixed inset-0 z-40 bg-glow" />
        <div ref={loaderRef} className="loader fixed inset-0 z-50 overflow-hidden">
          <div ref={wallRef} className="absolute inset-0 bg-glow opacity-0" />
          <div ref={countRef} className="absolute bottom-6 right-5 md:bottom-10 md:right-[72px] font-display text-[clamp(2.72rem,6.12vw,5.78rem)] leading-[0.8] tabular-nums">000</div>
        </div>
        <canvas ref={canvasRef} className="pointer-events-none fixed left-0 top-0 z-[60] size-[300px] opacity-0 will-change-transform" />
        <div ref={dotRef} className="dot pointer-events-none fixed left-0 top-0 z-[70] will-change-transform"><span /></div>
      </div>
      <button ref={logoRef} type="button" aria-controls="quick-menu" className="logo fixed left-0 top-0 z-[55] size-16 touch-pan-y"><span>Home</span></button>
      <nav ref={menuRef} id="quick-menu" aria-label="Quick menu" className="quick">
        {[...pages, { name: "Contact", href: "#contact" }].map(({ name, href }) => (
          <Link key={name} href={href} aria-current={href === pathname ? "page" : undefined}>{name}</Link>
        ))}
      </nav>
    </>
  );
}
