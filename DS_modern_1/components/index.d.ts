/** DS_modern_1 motion runtime (components/bundle.js), exposed as window.Modern1. */
type Targets = Element | ArrayLike<Element> | string;
/** GSAP-style trigger: "<element edge>[+=n%|px] <viewport edge>[+=n%|px]", e.g. "top+=45% bottom". */
type Start = string;

interface Modern1 {
  /** Wire every [data-reveal], .m1-btn, .m1-problem illustration, .m1-marquee, .m1-acc, .m1-network and .m1-header[data-autohide] inside ctx. */
  auto(ctx?: ParentNode): void;
  /** Read a token (without the leading --). */
  tok(name: string, fallback?: string): string;
  /** CSS easing for an ease token, e.g. ease('power2-out'); falls back to the -bezier token where linear() is unsupported. */
  ease(name: string): string;
  /** Fire once when start is reached (ScrollTrigger once:true). */
  when(el: Element, start: Start | undefined, cb: () => void): void;
  /** Progress 0..1 between start and end (scrub). */
  scrub(el: Element, start: Start, end: Start, cb: (progress: number) => void): { update(): void; destroy(): void };
  /** SplitText equivalent: words wrapped in .m1-line-mask lines, or chars. */
  split(el: Element, type?: 'words' | 'chars'): { words: HTMLElement[]; chars: HTMLElement[]; lines: HTMLElement[] };

  /** Words rise out of line masks: 0.8s power2.out, 0.02s stagger. */
  revealWords(el: Element, delayMs?: number): Animation[];
  /** opacity 0, y 32px -> visible: 1s power3.out. */
  fadeUp(el: Element, delayMs?: number): Animation | null;
  /** scale 1.3 + opacity 0 -> 1: 1.6s expo.out after 0.1s. */
  imageReveal(el: Element, delayMs?: number): Animation | null;
  /** .m1-line: scaleX/Y 0 -> 1 in 1.2s linear; dashed: clip 1.2s power1.out. */
  drawLine(el: Element, delayMs?: number): Animation | null;
  /** Opacity 0 -> 1, 1s power3.out (rulers, frames). */
  fadeFrame(el: Element, delayMs?: number): Animation | null;
  /** Chars border -> primary as the element scrolls (0.5s each, 0.03s stagger, scrubbed). */
  scrubText(el: Element, opts?: { start?: Start; end?: Start }): { update(): void; destroy(): void } | null;

  /** Pixel-fill hover on a .m1-btn (20-frame sprite, steps(19), 580ms in and out). */
  pixelButton(btn: Element): void;
  /** Stroke draw-on for a line illustration. */
  draw(svg: SVGSVGElement | string, opts?: { trigger?: 'hover' | 'view' | 'loop'; hoverTarget?: Element; start?: Start; every?: number }): { play(): void; stop(): void } | undefined;
  marquee(el: Element): void;
  accordion(el: Element): void;
  /** Hide on scroll down (translateY -101%), show on scroll up. */
  header(el: Element): void;
  /** Crosshair cursor with dot and [data-cursor] labels. */
  cursor(opts?: { scope?: HTMLElement }): HTMLElement | null;
  /** Lines close + clip to centre (0.8s power1.in), swap(), open (0.8s power1.out). */
  pageTransition(container: Element | string, swap?: () => void | Promise<void>): Promise<void>;
  /** Index .line / .m1-network__pt children for their staggers. */
  network(el: Element): void;
  /** Lenis-like wheel smoothing (lerp 0.1). Skipped on touch and reduced motion. */
  smoothScroll(opts?: { lerp?: number; wheelMultiplier?: number }): { scrollTo(y: number): void } | null;
  readonly reducedMotion: boolean;
}
declare global { interface Window { Modern1: Modern1 } }
export {};
