/** DS_modern_tabs_1 motion runtime (components/bundle.js), exposed as window.ModernTabs1. */
type Seconds = number;
type Keyframe = Record<string, string | number>;

/** One GSAP-style tween. Times are in seconds, like the source's GSAP calls. */
interface TweenOptions {
  targets?: Element | Element[] | NodeListOf<Element> | string | null;
  from?: Keyframe | ((el: Element, i: number) => Keyframe);
  to?: Keyframe | ((el: Element, i: number) => Keyframe);
  /** Default 0.5. */
  duration?: Seconds;
  /** A GSAP name ('power3.out') or an ease token ('ease-out-quart'). Default power2.out. */
  ease?: string;
  /** Start time inside a timeline. */
  at?: Seconds;
  /** Per-target offset; negative staggers from the last target. */
  stagger?: Seconds;
  /** Hold the end state (WAAPI fill 'both'). */
  keep?: boolean;
  /** Override the WAAPI fill mode. */
  fill?: FillMode;
  /** Scope for a string selector. */
  ctx?: ParentNode;
}
interface Timeline { animations: Animation[]; duration: Seconds; finished: Promise<unknown>; cancel(): void }
interface Split { lines: HTMLElement[]; chars: HTMLElement[] }

interface StackState { hovered: boolean; unfolded: boolean; group: number; page: number; locked: boolean }
interface StackApi {
  state: StackState;
  set(patch: Partial<StackState>): void;
  /** folder-open leave: the other groups slide down 120% (stagger .1), the opened group's other tabs drop 110%, captions fade. */
  leave(group: number, page: number, hero?: Element | null): Timeline;
  /** folder-close enter: the groups come back. */
  back(group: number, hero?: Element | null): Timeline;
  reset(): void;
}
interface FolderApi {
  /** folder-open enter: 1.5s power3.inOut. Cover rotateY 0 -> -180deg, shadow pulse .25-.9s, title chars at .65, tabs rise at .85, scrapbook at 1. */
  open(): Timeline;
  /** folder-close leave: the reverse, cover back to 0deg. */
  close(): Timeline;
  /** Page turn: cover closes (.75s power3.out), swap() runs, then it opens on the next case (.75s power3.in). */
  turn(swap?: () => void): Promise<unknown>;
  /** folder-next / folder-prev enter: the folder rises from the bottom of the window, the sheet 10rem behind it. */
  rise(): Timeline;
  /** Re-measure the folder height for the tab strip. */
  resize(): void;
}

interface ModernTabs1 {
  /** True when prefers-reduced-motion is set; every tween then lasts 1ms. */
  reduce: boolean;
  /** Wire [data-mt1-split], .mt1-stack (unless data-manual), .mt1-header[data-hide-on-scroll], .mt1-gallery, .mt1-rose,
   *  .mt1-scrap[data-draggable] and [data-mt1-signature] inside ctx. */
  auto(ctx?: ParentNode): void;
  /** Read a token (without the leading --). */
  tok(name: string, fallback?: string): string;
  /** A duration token in milliseconds. */
  ms(name: string, fallback?: number): number;
  /** ease('power3.out') or ease('ease-out-quart') -> the CSS timing function. */
  ease(name: string): string;
  tween(targets: TweenOptions['targets'], o: TweenOptions, baseMs?: number): Animation[];
  timeline(steps: Array<TweenOptions | null | false | undefined>, defaults?: TweenOptions): Timeline;
  /** SplitText {type: "chars, words, lines", mask: "chars"}: every char inside its own overflow mask. Cached on the element. */
  split(el: HTMLElement): Split;

  /** Home load (power4.out): stack yPercent -50 -> 0, groups yPercent 200 / scale 1.75 -> 0 / 1 (.5s, stagger .015),
   *  title chars rise per line (.9s at .4 + line x .2), description from 2rem (.65s at .9). */
  homeIntro(hero: Element | null, stack: Element | null): Timeline;
  /** The folder-stack hover machine (tilt pages before the hovered one and groups in front; unfold on the right third). */
  stack(el: Element, opts?: { onOpen?: (e: { group: number; page: number; el: Element; api: StackApi }) => void; hero?: Element }): StackApi;
  /** An open case folder (.mt1-folder). */
  folder(el: Element): FolderApi;
  /** Case title chars: in from xPercent -100 (or out to it), .65s, stagger .025, power3.out. */
  caseTitle(el: HTMLElement, mode?: 'in' | 'out'): Timeline;
  /** Hide on scroll down past header-hide-after (300px) on a case page (325ms), show on the way up (650ms). */
  header(el: Element, opts?: { scroller?: Element | Window; hideAfter?: number; casePage?: boolean }): { destroy(): void };
  /** About gallery: next image every 5s, yPercent 0 -> -110 / 110 -> 0, .6s power2.out; captions crossfade. */
  gallery(el: Element, opts?: { interval?: number }): { next(): void; stop(): void };
  /** About panel enter / leave (the about-open and about-close page transitions). */
  about(el: Element): { enter(): Timeline; leave(): Timeline };
  /** Draw a signature stroke 0 -> 100% in 2.4s (power1.out, what GSAP plays for the source's undefined 'power5.inOut'), on view. */
  signature(path: SVGPathElement, opts?: { immediate?: boolean }): { play(): void };
  /** Wind rose points at the pointer: rotate(atan2 + 90 - 45deg). */
  rose(el: Element): { destroy(): void };
  /** Drag and throw with edge resistance .75 and throw resistance 15000 (Draggable + Inertia). 1024px and up unless always. */
  draggable(el: HTMLElement, opts?: { bounds?: Element; edgeResistance?: number; throwResistance?: number; always?: boolean }): { reset(): void };
  /** Overscroll-to-next: wheel past the end fills the widget (threshold 100, full at 2000) and calls onNext 350ms later. */
  next(el: Element, opts?: { scroller?: Element | Window; eventTarget?: EventTarget; always?: boolean; onNext?: () => void }): { add(delta: number): void; reset(): void; readonly progress: number };
}

declare global { interface Window { ModernTabs1: ModernTabs1 } const ModernTabs1: ModernTabs1 }
export {};
