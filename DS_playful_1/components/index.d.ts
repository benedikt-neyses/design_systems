/** DS_playful_1 motion runtime (components/bundle.js), exposed as window.Playful1. Times are seconds, like the source's GSAP calls. */
type Seconds = number;
type Targets = Element | Element[] | NodeListOf<Element> | string | null;
type Keyframe = Record<string, string | number>;

interface TweenOptions {
  from?: Keyframe;
  to: Keyframe;
  /** Default 0.5. */
  duration?: Seconds;
  /** A GSAP name ('expo.out', 'power2.inOut', 'power4.out', 'back.out') or an ease token ('ease-expo-out'). Default expo.out. */
  ease?: string;
  delay?: Seconds;
  stagger?: Seconds;
}
interface FillApi { open(): void; close(): void; destroy(): void }
interface MarqueeApi { pause(): void; play(): void; destroy(): void }
interface OpenCloseApi { open(): void; close(): void }
interface MenuApi extends OpenCloseApi { toggle(): void }

interface Playful1 {
  version: string;
  /** true when the visitor asked for reduced motion: every helper jumps to its end state and loops stop. */
  reduceMotion: boolean;
  /** Resolve a GSAP ease name or token to a CSS timing function. */
  ease(name: string): string;
  /** One tween on many targets (Web Animations API). Holds the end state. Resolves when the last target finishes. */
  tween(targets: Targets, options: TweenOptions): Promise<Element | void>;
  /** The shape-overlay colour wave on a button. color: token name or hex for the layer that stays (default data-fill, else 'purple'). */
  fill(el: Element, options?: { color?: string }): FillApi;
  /** Seamless marquee. speed 1 = 100px/s (data-speed), reverse (data-reverse). */
  marquee(el: Element, options?: { speed?: number; reverse?: boolean }): MarqueeApi | null;
  /** Loop the falling arrows in an .p1-arrows__art SVG (its .p1-arrow-group children). */
  arrows(svg: SVGElement): Animation[] | undefined;
  /** Build the paintable box grid. boxes on the short side (default 10, 9 under 1024); colours are token names or hex. */
  paint(el: Element, options?: { boxes?: number; colors?: string[] }): { rebuild(): void } | null;
  /** Draw a pixel icon: a built-in name ('smile' | 'house' | 'heart' | 'bolt') or rows of '#' and '.'. Returns the lit cell count. */
  pixel(el: Element, art: string | string[], options?: { color?: string; draw?: boolean }): number | undefined;
  /** The built-in pixel drawings, 16 × 13. */
  pixels: Record<'smile' | 'house' | 'heart' | 'bolt', string[]>;
  /** Scroll reveal for [data-reveal] (y 40 → 0 and fade, 1.6s expo.out; data-delay in s; data-reveal="fade" skips the rise). */
  reveal(targets?: Targets, options?: { root?: Element }): IntersectionObserver | undefined;
  /** Split a block into words that light from .2 to 1 opacity as it scrolls through. */
  words(el: Element, options?: { scroller?: Element | Window }): void;
  /** The mobile menu wipe, bound to the sidebar's burger. panel defaults to the sidebar's data-menu selector. */
  menu(bar: Element, panel?: Element): MenuApi | undefined;
  /** The booking drawer. Esc, the scrim and [data-close] close it. */
  drawer(el: Element): OpenCloseApi | null;
  /** The pill dropdown (.p1-select). */
  select(el: Element): void;
  /** Newsletter form: validates, plays the arrow-out / check-in swap, calls onSubmit(email). */
  submit(form: HTMLFormElement, onSubmit?: (email: string) => void): void;
  /** Pinned horizontal gallery. extra: scroll length added after the row ends (default 400px). */
  hscroll(section: Element, options?: { scroller?: Element | Window; extra?: number }): void;
  /** Page-change curtain. between() runs while the blocks cover the page (swap content there). */
  skeleton(el: Element, between?: () => void): Promise<void>;
  /** Bind everything marked up: CTAs, strips, book tiles, marquees, arrows, [data-paint], [data-pixel], [data-words], selects, newsletter forms, the sidebar menu, drawers and [data-drawer-open], .p1-hscroll and [data-reveal]. */
  auto(ctx?: ParentNode): void;
}
declare global { interface Window { Playful1: Playful1 } }
export {};
