/** DS_modern_minimal_1 motion runtime: window.ModernMinimal. Components are HTML + bundle.css classes (mm-*); this API adds the scripted motion. */
export interface ScrubFrame { at: number; opacity?: number; blur?: number; y?: number }
export interface ModernMinimalAPI {
  /** Lift every .mm-reveal-line inside container from translateY(160%) rotate(-2deg), 800ms ease-reveal, 100ms apart. Plays once on entry unless immediate. */
  revealLines(container: Element, options?: { immediate?: boolean }): { replay(): void };
  /** Page-load sequence of a .mm-lockup: chips fade in narrow, widen on ease-lockup, words un-blur. */
  lockupIntro(lockup: Element): void;
  /** Page-load of the hero bento: scale 0.85 -> 1 on ease-bento, plus optional elements fading in at 1400 / 1600ms. */
  bentoIntro(bento: Element, extras?: Element[]): void;
  /** Cell widths and heights follow the pointer (selectors .mm-bento__left, .mm-cell--dl1, .mm-cell--mr2, .mm-cell--tr2, .mm-bento__dl, .mm-bento__tr, .mm-bento__mr, .mm-cell--dr by default). */
  bentoMouse(bento: Element, map?: unknown): { destroy(): void };
  /** Scroll-linked keyframes over the element's pass through the viewport (0 = entering at the bottom, 100 = leaving at the top). */
  scrub(el: HTMLElement, frames: ScrubFrame[], scroller?: Window | Element): { update(): void };
  /** Source keyframes: displayHeading, displaySub, quote, dataParallax, footerParallax. */
  presets: Record<'displayHeading' | 'displaySub' | 'quote' | 'dataParallax' | 'footerParallax', ScrubFrame[]>;
  /** Fullscreen menu controller: nine-column wipe, staggered rows; toggles get .is-open and aria-expanded. */
  menu(menuEl: Element, toggles?: Element[]): { open(): void; close(): void; toggle(): void };
  /** Options for new Lenis(...): lerp 0.2, wheelMultiplier 0.5, smoothTouch false. */
  lenisOptions: { lerp: number; wheelMultiplier: number; gestureOrientation: 'vertical'; normalizeWheel: boolean; smoothTouch: boolean };
  /** Read a token custom property, e.g. token('ease-reveal'). */
  token(name: string, fallback?: string): string;
}
declare global { interface Window { ModernMinimal: ModernMinimalAPI } }
