/** One screenshot at a time; native horizontal scrolling remains available without JS. */
class ScreenshotCarousel extends HTMLElement {
  private cleanup?: () => void;

  connectedCallback() {
    if (this.cleanup) return;
    const viewport = this.querySelector<HTMLElement>('[data-viewport]');
    const track = this.querySelector<HTMLElement>('[data-track]');
    const slides = Array.from(this.querySelectorAll<HTMLElement>('[data-slide]'));
    const previous = this.querySelector<HTMLButtonElement>('[data-previous]');
    const next = this.querySelector<HTMLButtonElement>('[data-next]');
    const dots = Array.from(this.querySelectorAll<HTMLButtonElement>('[data-dot]'));
    const counter = this.querySelector<HTMLElement>('[data-counter]');
    const controls = this.querySelector<HTMLElement>('[data-controls]');
    if (!viewport || !track || !previous || !next || !counter || !controls || !slides.length)
      return;

    const controller = new AbortController();
    const { signal } = controller;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let index = 0;
    let pointer: { id: number; x: number; y: number } | undefined;
    let suppressClickUntil = 0;

    const show = (requested: number, instant = false) => {
      const target = Math.max(0, Math.min(slides.length - 1, requested));
      if (target === index && this.hasAttribute('data-ready')) return;
      index = target;
      track.style.transitionDuration = instant || reducedMotion.matches ? '0ms' : '';
      track.style.transform = `translateX(-${index * 100}%)`;
      slides.forEach((slide, position) => {
        slide.inert = position !== index;
        slide.setAttribute('aria-hidden', String(position !== index));
      });
      dots.forEach((dot, position) => dot.setAttribute('aria-pressed', String(position === index)));
      previous.setAttribute('aria-disabled', String(index === 0));
      next.setAttribute('aria-disabled', String(index === slides.length - 1));
      counter.textContent = `${index + 1} / ${slides.length}`;
      counter.setAttribute(
        'aria-label',
        `${index + 1} / ${slides.length}: ${slides[index].dataset.caption}`,
      );
      // Load the destination and its neighbor before the next interaction.
      slides.slice(index, index + 2).forEach((slide) => {
        const image = slide.querySelector('img');
        if (image) image.loading = 'eager';
      });
    };

    previous.addEventListener('click', (event) => show(index - 1, event.detail === 0), { signal });
    next.addEventListener('click', (event) => show(index + 1, event.detail === 0), { signal });
    dots.forEach((dot, position) => {
      dot.addEventListener('click', (event) => show(position, event.detail === 0), { signal });
    });
    this.addEventListener(
      'keydown',
      (event) => {
        const actions: Record<string, number> = {
          ArrowLeft: index - 1,
          ArrowRight: index + 1,
          Home: 0,
          End: slides.length - 1,
        };
        if (!(event.key in actions) || event.altKey || event.ctrlKey || event.metaKey) return;
        event.preventDefault();
        const moveFocus = (event.target as HTMLElement).closest('.screenshot-link');
        show(actions[event.key], true);
        if (moveFocus) slides[index].querySelector('a')?.focus({ preventScroll: true });
      },
      { signal },
    );

    viewport.addEventListener(
      'pointerdown',
      (event) => {
        if (event.pointerType !== 'touch' || !event.isPrimary) return;
        pointer = { id: event.pointerId, x: event.clientX, y: event.clientY };
      },
      { signal },
    );
    window.addEventListener(
      'pointerup',
      (event) => {
        if (!pointer || event.pointerId !== pointer.id) return;
        const dx = event.clientX - pointer.x;
        const dy = event.clientY - pointer.y;
        pointer = undefined;
        if (Math.abs(dx) < 40 || Math.abs(dx) <= Math.abs(dy) * 1.2) return;
        suppressClickUntil = performance.now() + 400;
        show(index + (dx < 0 ? 1 : -1));
      },
      { signal },
    );
    viewport.addEventListener(
      'pointercancel',
      () => {
        pointer = undefined;
      },
      { signal },
    );
    viewport.addEventListener(
      'click',
      (event) => {
        if (performance.now() < suppressClickUntil) {
          event.preventDefault();
          event.stopPropagation();
        }
      },
      { capture: true, signal },
    );
    reducedMotion.addEventListener(
      'change',
      () => {
        if (reducedMotion.matches) track.style.transitionDuration = '0ms';
      },
      { signal },
    );

    // Start from the first slide even if the fallback was scrolled before hydration.
    viewport.scrollLeft = 0;
    show(0, true);
    this.setAttribute('data-ready', '');
    controls.hidden = slides.length < 2;
    this.cleanup = () => {
      controller.abort();
      this.removeAttribute('data-ready');
      controls.hidden = true;
      track.style.transform = '';
      track.style.transitionDuration = '';
      slides.forEach((slide) => {
        slide.inert = false;
        slide.removeAttribute('aria-hidden');
      });
    };
  }

  disconnectedCallback() {
    this.cleanup?.();
    this.cleanup = undefined;
  }
}

if (!customElements.get('screenshot-carousel')) {
  customElements.define('screenshot-carousel', ScreenshotCarousel);
}
