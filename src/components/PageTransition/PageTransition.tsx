import { useEffect, useRef } from 'react';
import {
  registerTransitionRunner,
  setTransitionActive,
  type PendingNavigation,
} from '../../lib/router';
import './PageTransition.css';

interface BezierNode {
  x: number;
  y: number;
  inDx: number;
  inDy: number;
  outDx: number;
  outDy: number;
}

/**
 * C1-smooth inward-spiraling brush spline in normalized viewport coordinates (0..1).
 * Sweeps in from top-left -> clockwise outer loop -> clockwise inner loop ->
 * graceful cursive arch exiting off bottom-right.
 */
const SPIRAL_NODES: readonly BezierNode[] = [
  { x: -0.11, y: 0.15, inDx: 0.0, inDy: 0.0, outDx: 0.16, outDy: -0.12 },
  { x: 0.48, y: -0.02, inDx: -0.3, inDy: -0.01, outDx: 0.32, outDy: 0.01 },
  { x: 1.05, y: 0.44, inDx: 0.02, inDy: -0.28, outDx: -0.02, outDy: 0.3 },
  { x: 0.48, y: 1.01, inDx: 0.32, inDy: 0.01, outDx: -0.32, outDy: -0.01 },
  { x: -0.03, y: 0.56, inDx: -0.04, inDy: 0.26, outDx: 0.04, outDy: -0.22 },
  { x: 0.46, y: 0.21, inDx: -0.25, inDy: -0.02, outDx: 0.26, outDy: 0.02 },
  { x: 0.83, y: 0.48, inDx: 0.02, inDy: -0.15, outDx: -0.02, outDy: 0.15 },
  { x: 0.45, y: 0.74, inDx: 0.22, inDy: 0.01, outDx: -0.21, outDy: -0.01 },
  { x: 0.16, y: 0.56, inDx: -0.02, inDy: 0.11, outDx: 0.02, outDy: -0.13 },
  { x: 0.49, y: 0.37, inDx: -0.19, inDy: -0.01, outDx: 0.29, outDy: 0.01 },
  { x: 1.08, y: 1.15, inDx: -0.04, inDy: -0.36, outDx: 0.0, outDy: 0.0 },
];

const ENTER_DURATION_MS = 740;
const MIN_COVER_HOLD_MS = 70;
const EXIT_DURATION_MS = 780;
const MAX_PRELOAD_WAIT_MS = 1200;
const HASH_SETTLE_TIMEOUT_MS = 350;
const GAP_PADDING = 200;
const WIDTH_EXPONENT = 2.9;

type Phase = 'idle' | 'entering' | 'covering' | 'exiting';

function fmt(n: number): string {
  return n.toFixed(1);
}

function buildSpiralPath(w: number, h: number): string {
  const first = SPIRAL_NODES[0];
  if (!first) return '';

  const parts: string[] = [`M ${fmt(first.x * w)} ${fmt(first.y * h)}`];
  for (let i = 0; i < SPIRAL_NODES.length - 1; i++) {
    const a = SPIRAL_NODES[i];
    const b = SPIRAL_NODES[i + 1];
    if (!a || !b) continue;
    const c1x = (a.x + a.outDx) * w;
    const c1y = (a.y + a.outDy) * h;
    const c2x = (b.x + b.inDx) * w;
    const c2y = (b.y + b.inDy) * h;
    const ex = b.x * w;
    const ey = b.y * h;
    parts.push(`C ${fmt(c1x)} ${fmt(c1y)}, ${fmt(c2x)} ${fmt(c2y)}, ${fmt(ex)} ${fmt(ey)}`);
  }
  return parts.join(' ');
}

function easePath(t: number): number {
  const clamped = Math.max(0, Math.min(1, t));
  const sine = -(Math.cos(Math.PI * clamped) - 1) / 2;
  return 0.35 * clamped + 0.65 * sine;
}

function waitFrames(count: number): Promise<void> {
  return new Promise((resolve) => {
    let remaining = count;
    const step = () => {
      remaining -= 1;
      if (remaining <= 0) {
        resolve();
      } else {
        requestAnimationFrame(step);
      }
    };
    requestAnimationFrame(step);
  });
}

function waitForHashElement(hash: string, timeoutMs: number): Promise<void> {
  const id = hash.replace(/^#/, '');
  if (!id || id === 'home') return Promise.resolve();
  if (document.getElementById(id)) return Promise.resolve();

  return new Promise((resolve) => {
    const root = document.getElementById('main') ?? document.body;
    const observer = new MutationObserver(() => {
      if (document.getElementById(id)) {
        cleanup();
        resolve();
      }
    });
    const timer = window.setTimeout(() => {
      cleanup();
      resolve();
    }, timeoutMs);
    const cleanup = () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
    observer.observe(root, { childList: true, subtree: true });
  });
}

function withTimeout(promise: Promise<void>, timeoutMs: number): Promise<void> {
  return new Promise((resolve) => {
    let settled = false;
    const done = () => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      resolve();
    };
    const timer = window.setTimeout(done, timeoutMs);
    promise.then(done, done);
  });
}

export function PageTransition() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    let phase: Phase = 'idle';
    let rafId = 0;
    let runToken = 0;
    let totalLength = 0;
    let minStroke = 48;
    let maxStroke = 800;
    let pendingCommit: (() => void) | null = null;
    let pendingNav: PendingNavigation | null = null;
    let preloadPromise: Promise<void> = Promise.resolve();
    let lastProgress = 0;

    const measureAndBuildPath = () => {
      const overlay = overlayRef.current;
      const svg = svgRef.current;
      const pathEl = pathRef.current;
      if (!overlay || !svg || !pathEl) return false;

      const w = overlay.clientWidth || window.innerWidth;
      const h = overlay.clientHeight || window.innerHeight;
      if (w <= 0 || h <= 0) return false;

      svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
      pathEl.setAttribute('d', buildSpiralPath(w, h));
      totalLength = pathEl.getTotalLength();
      minStroke = Math.max(26, Math.min(w, h) * 0.088);
      maxStroke = Math.max(w, h) * 0.51;

      const gap = totalLength + GAP_PADDING;
      pathEl.style.strokeDasharray = `${totalLength} ${gap}`;
      return totalLength > 0;
    };

    const applyFrame = (currentPhase: Phase, progress: number) => {
      const pathEl = pathRef.current;
      if (!pathEl || totalLength <= 0) return;

      lastProgress = progress;
      const period = totalLength * 2 + GAP_PADDING;

      if (currentPhase === 'entering') {
        const p = easePath(progress);
        const width = minStroke + (maxStroke - minStroke) * Math.pow(progress, WIDTH_EXPONENT);
        if (p <= 0.001) {
          pathEl.style.strokeOpacity = '0';
        } else {
          pathEl.style.strokeOpacity = '1';
          pathEl.style.strokeDashoffset = `${totalLength * (1 - p)}`;
          pathEl.style.strokeWidth = `${width}`;
        }
      } else if (currentPhase === 'covering') {
        pathEl.style.strokeOpacity = '1';
        pathEl.style.strokeDashoffset = '0';
        pathEl.style.strokeWidth = `${maxStroke}`;
      } else if (currentPhase === 'exiting') {
        const q = easePath(progress);
        const width = minStroke + (maxStroke - minStroke) * Math.pow(1 - progress, WIDTH_EXPONENT);
        if (q >= 0.997) {
          pathEl.style.strokeOpacity = '0';
        } else {
          pathEl.style.strokeOpacity = '1';
          // Strictly positive equivalent of -totalLength * q across all SVG engines.
          pathEl.style.strokeDashoffset = `${period - totalLength * q}`;
          pathEl.style.strokeWidth = `${width}`;
        }
      }
    };

    const resetOverlay = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      phase = 'idle';
      setTransitionActive(false);
      const overlay = overlayRef.current;
      const pathEl = pathRef.current;
      if (overlay) {
        overlay.dataset.active = 'false';
        overlay.dataset.blocking = 'false';
      }
      if (pathEl) {
        pathEl.style.strokeOpacity = '0';
      }
    };

    const runExit = (token: number) => {
      if (token !== runToken) return;
      phase = 'exiting';
      const overlay = overlayRef.current;
      const startTime = performance.now();

      const stepExit = (now: number) => {
        if (token !== runToken) return;
        const progress = Math.min(1, (now - startTime) / EXIT_DURATION_MS);
        applyFrame('exiting', progress);

        // Unlock page interaction once the center & upper viewport have clearly opened.
        if (progress >= 0.46 && overlay && overlay.dataset.blocking === 'true') {
          overlay.dataset.blocking = 'false';
        }

        if (progress < 1) {
          rafId = requestAnimationFrame(stepExit);
        } else {
          rafId = 0;
          resetOverlay();
        }
      };

      applyFrame('exiting', 0);
      rafId = requestAnimationFrame(stepExit);
    };

    const runCoverAndSwap = async (token: number) => {
      if (token !== runToken) return;
      phase = 'covering';
      applyFrame('covering', 1);

      const holdStart = performance.now();
      await withTimeout(preloadPromise, MAX_PRELOAD_WAIT_MS);
      if (token !== runToken) return;

      const commit = pendingCommit;
      const nav = pendingNav;
      pendingCommit = null;
      pendingNav = null;
      commit?.();

      if (nav?.targetHash) {
        await waitForHashElement(nav.targetHash, HASH_SETTLE_TIMEOUT_MS);
        if (token !== runToken) return;
      }

      // Let the new page render and paint underneath the solid cover before peeling.
      await waitFrames(2);
      if (token !== runToken) return;

      const elapsedHold = performance.now() - holdStart;
      if (elapsedHold < MIN_COVER_HOLD_MS) {
        await new Promise<void>((resolve) => {
          window.setTimeout(resolve, MIN_COVER_HOLD_MS - elapsedHold);
        });
        if (token !== runToken) return;
      }

      runExit(token);
    };

    const startTransition = (
      nav: PendingNavigation,
      commit: () => void,
      preload: (path: string) => Promise<void>,
    ) => {
      // If still entering (not yet swapped), simply retarget the pending destination seamlessly.
      if (phase === 'entering') {
        pendingCommit = commit;
        pendingNav = nav;
        preloadPromise = preload(nav.targetPath);
        return;
      }

      // If already fully covered, swap directly to the new target without dropping coverage.
      if (phase === 'covering') {
        const token = ++runToken;
        pendingCommit = commit;
        pendingNav = nav;
        preloadPromise = preload(nav.targetPath);
        void runCoverAndSwap(token);
        return;
      }

      // Start fresh transition (including if user clicks again mid-exit).
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }

      const token = ++runToken;
      pendingCommit = commit;
      pendingNav = nav;
      preloadPromise = preload(nav.targetPath);

      const overlay = overlayRef.current;
      if (!overlay) {
        commit();
        return;
      }

      phase = 'entering';
      setTransitionActive(true);
      overlay.dataset.active = 'true';
      overlay.dataset.blocking = 'true';

      if (!measureAndBuildPath()) {
        commit();
        resetOverlay();
        return;
      }

      const startTime = performance.now();
      // Start slightly past 0 so the orange brush tip enters immediately on the click frame.
      const INITIAL_OFFSET_MS = 24;

      const stepEnter = (now: number) => {
        if (token !== runToken) return;
        const progress = Math.min(1, (now - startTime + INITIAL_OFFSET_MS) / ENTER_DURATION_MS);
        applyFrame('entering', progress);

        if (progress < 1) {
          rafId = requestAnimationFrame(stepEnter);
        } else {
          rafId = 0;
          void runCoverAndSwap(token);
        }
      };

      applyFrame('entering', INITIAL_OFFSET_MS / ENTER_DURATION_MS);
      rafId = requestAnimationFrame(stepEnter);
    };

    const handleResize = () => {
      if (phase === 'idle') return;
      if (measureAndBuildPath()) {
        applyFrame(phase, lastProgress);
      }
    };

    const unregister = registerTransitionRunner(startTransition);
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      unregister();
      window.removeEventListener('resize', handleResize);
      runToken += 1;
      resetOverlay();
    };
  }, []);

  return (
    <div
      ref={overlayRef}
      className="page-transition"
      data-active="false"
      data-blocking="false"
      aria-hidden="true"
    >
      <svg ref={svgRef} className="page-transition__svg" focusable="false">
        <path ref={pathRef} className="page-transition__stroke" />
      </svg>
    </div>
  );
}
