/** DS_modern_minimal_2 motion runtime: window.ModernMinimal2. Components are HTML + bundle.css classes (mm2-*); this API adds the scripted motion (Web Animations API, timings read from the tokens). */
type Targets = Element | ArrayLike<Element> | null | undefined;
/** GSAP-style start string: "<element edge> <viewport edge>", e.g. "center bottom", "top+=20% bottom". */
type Start = string;
export interface TweenOptions { duration?: number; delay?: number; stagger?: number; easing?: string }
export interface SplitResult { lines: HTMLElement[]; words: HTMLElement[]; chars: HTMLElement[] }
export interface ModernMinimal2API {
  /** Read a token custom property, e.g. token('ease-expo-out'). */
  token(name: string, fallback?: string): string;
  /** Fire cb once when the start point is reached. */
  when(el: Element, start: Start, cb: () => void): void;
  /** Progress 0..1 while el travels from start to end ("top bottom" -> "bottom bottom"). */
  scrub(el: Element, start: Start, end: Start, cb: (progress: number) => void): { update(): void; destroy(): void };
  /** SplitText equivalent. type: "chars", "words", "lines" or "lines,chars" (default: data-split or "chars"). Keeps <br>. */
  split(el: Element, type?: string): SplitResult;
  /** Text reveal: chars rise 45% (25ms apart); lines 100% (single target, 60ms) or 80% (groups, 40ms); lines+chars: lines 80% stepping 100ms, chars fade 20ms apart. 1600ms expo-out. */
  revealText(els: Targets, options?: TweenOptions & { type?: string; yPercent?: number; lineOffset?: number }): Animation[];
  /** Clip-path mask (data-mask="y" downward, "x" rightward; data-mask-delay in s). 1600ms expo-in-out. */
  revealMask(els: Targets, options?: TweenOptions & { axis?: 'x' | 'y' }): Animation[];
  /** Hairlines ([data-line="x"|"y"]) scale from 0, 1150ms power3-out, 60ms apart. */
  drawLines(els: Targets, options?: TweenOptions): Animation[];
  /** Stroke draw of every path in an SVG (dashoffset), 1400ms expo-out after 100ms. */
  drawStroke(svg: Element, options?: TweenOptions): Animation[];
  /** Rise + fade: translateY(yPercent, default 45%) and opacity, 1600ms expo-out. */
  rise(els: Targets, options?: TweenOptions & { yPercent?: number }): Animation[];
  /** Feature image entrance: scale 1.2 + 1deg -> rest (2s power4-out); inner image 1.15 -> 1 (1.6s power3-out). */
  imageIn(wrapper: Element): void;
  /** [data-binary] readouts re-randomise 0/1 every 200ms. */
  binary(els: Targets, options?: { interval?: number; length?: number }): { stop(): void } | void;
  /** Status bars breathe: scaleY 1 -> random, 600ms sine-in-out, infinite yoyo. */
  graphBars(els: Targets): Animation[];
  /** Header drop-in (top -100px, 1.6s expo-out, 1s delay) and hide (translateY -100%) once the footer is half a viewport away. */
  header(el: Element, options?: { intro?: boolean; delay?: number; footer?: Element }): { update(): void };
  /** Menu: scrim .6 in 250ms; panel scales from top right (800ms power4-out); links rise 30px from 400ms, 50ms apart. Esc and scrim close. Submenus animate height (800ms power4-in-out). */
  menu(panel: Element, options?: { scrim?: Element; toggles?: Targets }): { open(): void; close(): void; toggle(): void };
  /** Infinite card slider ([data-prev]/[data-next]); one card per click, 450ms power2-out. */
  slider(el: Element): { next?(): void; prev?(): void };
  /** Slider entrance: controls from +100px (1s power2-out), icons pop from scale .5 (1.4s expo-out), hairlines draw. */
  sliderIn(el: Element): void;
  /** Film grain canvas (65% density white pixels, 24fps, 800px tile, alpha .08). Creates a fixed canvas when none is given. */
  grain(canvas?: HTMLCanvasElement, options?: { tile?: number; density?: number; opacity?: number; fps?: number }): { canvas: HTMLCanvasElement; stop(): void };
  /** The contact section's Perlin field (source fragment shader). strength 3.2 scrubbed to 0 over scrubEl; time fixed at 14.4 unless animate. */
  perlinField(canvas: HTMLCanvasElement, options?: { colorA?: string; colorB?: string; strength?: number; time?: number; scale?: number; power?: number; animate?: boolean; scrubEl?: Element }): { set(key: 'strength' | 'time', value: number): void; draw(): void; scrub?: { update(): void; destroy(): void } } | null;
  /** 64px close button that follows the pointer inside container (600ms circ-out). */
  cursorFollow(btn: HTMLElement, container: Element): void;
  /** Modal in/out: translate(-50%,-40%) -> (-50%,-50%) with fade, 500ms power2-out. */
  modal(el: HTMLElement, show: boolean): Animation | null;
  /** Footer block wipes up (inset(100% 0 0 0) -> 0, 1.6s expo-out) at "center bottom". */
  footerReveal(block: Element): void;
  /** Loader curtain lifts (inset(100% 0 0 0), 1.6s expo-in-out). Resolves when hidden. */
  loaderOut(el: HTMLElement, options?: { delay?: number; keep?: boolean }): Promise<void>;
  /** Smoothed wheel scrolling (lerp 0.115, wheel x 0.45; 1.1 on Windows). Off for touch and reduced motion. */
  smoothScroll(options?: { lerp?: number; wheel?: number }): { scrollTo(y: number): void } | null;
  /** 36-column overlay (9 on phones), toggled with Cmd/Ctrl+G. */
  gridOverlay(): HTMLElement;
  /** Inline line illustrations into [data-illustration="name"] from assets/illustrations.js. */
  illustrate(scope?: ParentNode): void;
  /** Wire every data hook in scope: [data-reveal] groups with [data-split], [data-rise], [data-line], [data-mask], Explore arrows; [data-binary]; graph bars; footer blocks. */
  auto(scope?: ParentNode): void;
}
declare global { interface Window { ModernMinimal2: ModernMinimal2API; MM2_ILLUSTRATIONS?: Record<string, string> } }
