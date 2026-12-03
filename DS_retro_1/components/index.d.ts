/** DS_retro_1 motion runtime (components/bundle.js), exposed as window.Retro1. */
type Cancel = () => void;
interface SpringConfig { stiffness?: number; damping?: number; mass?: number; restSpeed?: number; restDelta?: number }
interface Spring { set(target: number): void; jump(value: number): void; get(): number }

interface Retro1 {
  /** True when prefers-reduced-motion is set; every motion then jumps to its end state. */
  reduce: boolean;
  /** Wire every .r1-swipe, [data-reveal="fade-up"], .r1-seclabel, [data-parallax="hero"], .r1-header, [data-active-color],
   *  canvas.r1-field (640px and up), [data-odometer], .r1-quote, .r1-eyes, .r1-rings and .r1-suitecard inside ctx. */
  auto(ctx?: ParentNode): void;
  /** Read a token (without the leading --). */
  tok(name: string, fallback?: string): string;
  /** A token as milliseconds / a plain number. */
  ms(name: string, fallback?: number): number;
  /** CSS easing for an ease token, e.g. ease('swipe') -> cubic-bezier(.77,0,.18,1). */
  ease(name: string, fallback?: string): string;
  /** IntersectionObserver wrapper with Framer-style options. margin is a rootMargin string. */
  inView(el: Element, opts: { margin?: string; once?: boolean; amount?: number }, cb: (inView: boolean, entry?: IntersectionObserverEntry) => void): Cancel;
  /** A damped spring integrated per frame (Framer Motion physics). */
  spring(cfg: SpringConfig, onUpdate: (value: number) => void, initial?: number): Spring;

  /** Swipe reveal: adds .is-in when the line enters view (800ms ease-swipe; .r1-swipe--delayed is 250ms late). */
  swipe(el: Element): void;
  /** y 60 -> 0 (250ms ease-reveal) and opacity 0 -> 1 (300ms ease-out), 100ms late. Default margin "0px 0px -50px 0px". */
  fadeUp(el: HTMLElement, opts?: { margin?: string }): void;
  /** Section label row lifts 0 -> -50px over section progress 0.2 -> 0.3 on a 1000/100 spring. */
  sectionLabel(el: Element): void;
  /** scrollY 0 -> 1000 maps to translateY 0 -> -500px, clamped. */
  heroParallax(el: HTMLElement): void;
  /** scaleX = page scroll progress. */
  progress(el: HTMLElement): void;
  /** Header: smooth-scrolling .r1-navlink, .is-active on the current [data-section], and the progress bar. */
  nav(header: Element): void;

  /** Sets --active when el crosses the middle of the viewport (reads data-active-color). */
  theme(el: Element): void;
  /** Set the section accent now; listeners (the dot field) get (next, previous). */
  setActive(color: string): void;
  onActive(fn: (color: string, previous: string) => void): void;
  /** The 10-step colour ramp between two accents (coral, lavender, lime pairs are the source's own). */
  ramp(from: string, to: string): string[];
  /** Canvas dot field: dots every 20px pushed by the pointer, radius = pointer speed. box: fill this element instead of the window. */
  field(canvas: HTMLCanvasElement, opts?: { color?: string; box?: Element | null }): { stop(): void; color(c: string): void } | undefined;

  /** Rolling digits: ribbons of d + 10 x min(index, 2) numerals, 2000ms ease-odometer after 300ms. */
  odometer(el: HTMLElement): { replay(): void };
  /** Quote carousel: chars 0.2 -> 1 (300ms, 20ms stagger), 5s per quote, paused off screen. */
  quote(el: Element): { show(index: number): void };
  /** Partnership discs: lid springs to -40%/-40% (500/25) on hover and back (550/46.9). */
  eyes(el: Element): void;
  /** Careers rings: lean toward the pointer (lerp 0.15), factors .02 .32 .42 .52 .62 .72 .8 .9. */
  rings(el: Element): void;
  /** Suite card description: height + opacity 300ms ease-tween on hover/focus (640px and up). */
  suite(card: Element): void;
}

declare global { interface Window { Retro1: Retro1 } const Retro1: Retro1 }
export {};
