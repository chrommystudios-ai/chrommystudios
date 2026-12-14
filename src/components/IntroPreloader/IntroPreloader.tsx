import { useEffect, useRef, useState } from 'react';
import { siteContent } from '../../data/content';
import { setIntroActive } from '../../lib/introState';
import './IntroPreloader.css';

type IntroStage = 'init' | 'icon' | 'pill' | 'collapse' | 'expand';

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return true;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function easeInOutCubic(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

function easeOutCubic(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - c, 3);
}

function fmt(n: number): string {
  return n.toFixed(1);
}

function buildCutoutPath(
  viewW: number,
  viewH: number,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): string {
  const outer = `M -2 -2 H ${fmt(viewW + 2)} V ${fmt(viewH + 2)} H -2 Z`;
  if (w <= 0.5 || h <= 0.5) return outer;

  const cr = Math.max(0, Math.min(r, w / 2, h / 2));
  const x0 = x;
  const y0 = y;
  const x1 = x + w;
  const y1 = y + h;

  if (cr <= 0.1) {
    return `${outer} M ${fmt(x0)} ${fmt(y0)} H ${fmt(x1)} V ${fmt(y1)} H ${fmt(x0)} Z`;
  }

  const inner =
    `M ${fmt(x0 + cr)} ${fmt(y0)}` +
    ` H ${fmt(x1 - cr)} A ${fmt(cr)} ${fmt(cr)} 0 0 1 ${fmt(x1)} ${fmt(y0 + cr)}` +
    ` V ${fmt(y1 - cr)} A ${fmt(cr)} ${fmt(cr)} 0 0 1 ${fmt(x1 - cr)} ${fmt(y1)}` +
    ` H ${fmt(x0 + cr)} A ${fmt(cr)} ${fmt(cr)} 0 0 1 ${fmt(x0)} ${fmt(y1 - cr)}` +
    ` V ${fmt(y0 + cr)} A ${fmt(cr)} ${fmt(cr)} 0 0 1 ${fmt(x0 + cr)} ${fmt(y0)} Z`;

  return `${outer} ${inner}`;
}

const EXPAND_DURATION_MS = 1180;

export function IntroPreloader() {
  const [mounted, setMounted] = useState(() => !prefersReducedMotion());
  const [stage, setStage] = useState<IntroStage>('init');

  const overlayRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const backdropRef = useRef<SVGPathElement>(null);
  const veilRef = useRef<SVGRectElement>(null);
  const frameRef = useRef<SVGRectElement>(null);
  const lockupRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const measureRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    document.documentElement.removeAttribute('data-intro-pending');
    if (!mounted) return undefined;

    setIntroActive(true);
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';

    const overlay = overlayRef.current;
    const svg = svgRef.current;
    const backdrop = backdropRef.current;
    const veil = veilRef.current;
    const frame = frameRef.current;
    const lockup = lockupRef.current;
    const pill = pillRef.current;
    const label = labelRef.current;
    const measure = measureRef.current;

    if (!overlay || !svg || !backdrop || !veil || !frame || !lockup || !pill || !label || !measure) {
      setIntroActive(false);
      document.documentElement.style.overflow = prevOverflow;
      return undefined;
    }

    let viewW = overlay.clientWidth || window.innerWidth;
    let viewH = overlay.clientHeight || window.innerHeight;
    let rafId = 0;
    const timers: number[] = [];

    const syncSolidBackdrop = () => {
      viewW = overlay.clientWidth || window.innerWidth;
      viewH = overlay.clientHeight || window.innerHeight;
      svg.setAttribute('viewBox', `0 0 ${viewW} ${viewH}`);
      backdrop.setAttribute('d', buildCutoutPath(viewW, viewH, 0, 0, 0, 0, 0));
      veil.setAttribute('opacity', '0');
      frame.setAttribute('opacity', '0');
    };

    // Measure natural wordmark width so the pill expands to the exact text width,
    // and re-measure once web fonts finish loading so Bricolage Grotesque never clips.
    let pillWidth = 224;
    const syncPillWidth = () => {
      pillWidth = Math.ceil(measure.getBoundingClientRect().width) + 6;
      lockup.style.setProperty('--pill-target-w', `${pillWidth}px`);
    };

    syncPillWidth();
    syncSolidBackdrop();

    let cancelled = false;
    if (document.fonts && 'ready' in document.fonts) {
      void document.fonts.ready.then(() => {
        if (!cancelled) syncPillWidth();
      });
    }

    const startApertureExpand = () => {
      const rect = pill.getBoundingClientRect();
      const startW = rect.width || pillWidth;
      const startH = rect.height || 48;
      const startRadius = viewW < 640 ? 9 : 10;

      // Switch stage so CSS pill border hides cleanly as the SVG frame takes over
      setStage('expand');

      const startTime = performance.now();
      let unlocked = false;

      const applyExpandFrame = (p: number) => {
        const e = easeInOutCubic(p);
        const winW = startW + (viewW + 4 - startW) * e;
        const winH = startH + (viewH + 4 - startH) * e;
        const winX = (viewW - winW) / 2;
        const winY = (viewH - winH) / 2;

        // Subtle editorial corner roundness mid-expansion, flattening cleanly to 0 at edges
        const rx =
          e < 0.78
            ? startRadius + 4 * Math.sin((e / 0.78) * Math.PI)
            : startRadius * Math.max(0, 1 - (e - 0.78) / 0.22);

        svg.setAttribute('viewBox', `0 0 ${viewW} ${viewH}`);
        backdrop.setAttribute('d', buildCutoutPath(viewW, viewH, winX, winY, winW, winH, rx));

        // Inner dark veil fades smoothly as the window begins opening to reveal the live Hero
        const veilProgress = Math.max(0, Math.min(1, p / 0.28));
        const veilOpacity = 1 - easeOutCubic(veilProgress);
        veil.setAttribute('x', fmt(winX));
        veil.setAttribute('y', fmt(winY));
        veil.setAttribute('width', fmt(winW));
        veil.setAttribute('height', fmt(winH));
        veil.setAttribute('rx', fmt(rx));
        veil.setAttribute('ry', fmt(rx));
        veil.setAttribute('opacity', veilOpacity.toFixed(3));

        // Crisp 1.5px border frame hugs the aperture and dissolves right at the viewport edge
        const borderOpacity = p < 0.86 ? 1 : Math.max(0, 1 - (p - 0.86) / 0.14);
        frame.setAttribute('x', fmt(winX));
        frame.setAttribute('y', fmt(winY));
        frame.setAttribute('width', fmt(winW));
        frame.setAttribute('height', fmt(winH));
        frame.setAttribute('rx', fmt(rx));
        frame.setAttribute('ry', fmt(rx));
        frame.setAttribute('opacity', borderOpacity.toFixed(3));

        // Centered brand wordmark softly dissolves as the aperture opens wide
        const labelProgress = Math.max(0, Math.min(1, (p - 0.12) / 0.34));
        const labelOpacity = 1 - easeOutCubic(labelProgress);
        const labelScale = 1 - 0.06 * labelProgress;
        label.style.opacity = labelOpacity.toFixed(3);
        label.style.transform = `scale(${labelScale.toFixed(4)})`;

        if (!unlocked && p >= 0.88) {
          unlocked = true;
          setIntroActive(false);
          document.documentElement.style.overflow = prevOverflow;
          overlay.dataset.interactive = 'true';
        }
      };

      const step = (now: number) => {
        const p = Math.min(1, (now - startTime) / EXPAND_DURATION_MS);
        applyExpandFrame(p);
        if (p < 1) {
          rafId = requestAnimationFrame(step);
        } else {
          rafId = 0;
          setIntroActive(false);
          document.documentElement.style.overflow = prevOverflow;
          setMounted(false);
        }
      };

      applyExpandFrame(0);
      rafId = requestAnimationFrame(step);
    };

    const handleResize = () => {
      viewW = overlay.clientWidth || window.innerWidth;
      viewH = overlay.clientHeight || window.innerHeight;
      if (!rafId) {
        syncSolidBackdrop();
      }
    };

    window.addEventListener('resize', handleResize, { passive: true });

    // Choreographed timeline matching the Cominvi aperture intro:
    // 1. Icon tile pops in (40ms -> 620ms)
    // 2. Wordmark pill expands out beside the icon (620ms -> 1420ms)
    // 3. Icon tile collapses away leaving centered framed wordmark (1420ms -> 1820ms)
    // 4. Framed pill opens into expanding full-viewport aperture window (1820ms -> 2940ms)
    timers.push(window.setTimeout(() => setStage('icon'), 40));
    timers.push(window.setTimeout(() => setStage('pill'), 620));
    timers.push(window.setTimeout(() => setStage('collapse'), 1420));
    timers.push(window.setTimeout(startApertureExpand, 1820));

    return () => {
      cancelled = true;
      timers.forEach((id) => window.clearTimeout(id));
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      setIntroActive(false);
      document.documentElement.style.overflow = prevOverflow;
    };
  }, [mounted]);

  if (!mounted) return null;

  return (
    <div
      ref={overlayRef}
      className="intro-preloader"
      data-interactive="false"
      aria-hidden="true"
    >
      <svg ref={svgRef} className="intro-preloader__svg" focusable="false">
        <path
          ref={backdropRef}
          className="intro-preloader__backdrop"
          fillRule="evenodd"
        />
        <rect ref={veilRef} className="intro-preloader__veil" opacity="0" />
        <rect ref={frameRef} className="intro-preloader__frame" opacity="0" />
      </svg>

      <span ref={measureRef} className="intro-measure" aria-hidden="true">
        {siteContent.companyName}
      </span>

      <div ref={lockupRef} className="intro-lockup" data-stage={stage}>
        <div className="intro-icon-wrap">
          <img
            className="intro-icon__img"
            src={siteContent.logo.src}
            alt=""
            width={32}
            height={32}
            decoding="sync"
          />
        </div>

        <div ref={pillRef} className="intro-pill">
          <span ref={labelRef} className="intro-pill__label">
            {siteContent.companyName}
          </span>
        </div>
      </div>
    </div>
  );
}
