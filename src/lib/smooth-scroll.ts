import Lenis from 'lenis';

let lenisInstance: Lenis | null = null;

export function initSmoothScroll(): void {
  if (typeof window === 'undefined') return;
  const root = document.documentElement;
  if (root.dataset.smoothScrollReady === 'true') return;
  root.dataset.smoothScrollReady = 'true';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const start = () => {
    if (lenisInstance || reducedMotion.matches) return;
    lenisInstance = new Lenis({
      autoRaf: true,
      anchors: true,
      lerp: 0.14,
      smoothWheel: true,
    });
  };

  const stop = () => {
    if (!lenisInstance) return;
    lenisInstance.destroy();
    lenisInstance = null;
  };

  start();

  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) {
      stop();
    } else {
      start();
    }
  });
}
