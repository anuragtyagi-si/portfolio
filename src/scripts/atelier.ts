// Header state, home scroll-spy, and pointer-only motion. Everything here is progressive enhancement.
const bar = document.querySelector('.header-bar');
const onScroll = () => bar?.classList.toggle('is-scrolled', window.scrollY > 8);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

const spied = [...document.querySelectorAll<HTMLElement>('[data-spy]')];
if (document.body.dataset.page === 'home' && spied.length && 'IntersectionObserver' in window) {
  const links = document.querySelectorAll<HTMLElement>('[data-nav]');
  document.querySelectorAll('.desktop-nav, .mobile-nav nav').forEach(nav => nav.classList.add('spy'));
  const visible = new Set<string>();
  const mark = () => {
    const key = spied.find(section => visible.has(section.dataset.spy!))?.dataset.spy ?? 'home';
    links.forEach(link => link.classList.toggle('is-active', link.dataset.nav === key));
  };
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const key = (entry.target as HTMLElement).dataset.spy!;
      if (entry.isIntersecting) visible.add(key); else visible.delete(key);
    }
    mark();
  }, { rootMargin: '-45% 0px -50% 0px' });
  spied.forEach(section => observer.observe(section));
  mark();
}

const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (finePointer && !reducedMotion) {
  // Tilt and parallax: the host gets --rx/--ry (degrees) and --px/--py (-0.5..0.5); CSS does the rest.
  const track = (host: HTMLElement, degrees: number) => {
    let frame = 0;
    host.addEventListener('pointermove', event => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const box = host.getBoundingClientRect();
        const x = (event.clientX - box.left) / box.width - 0.5;
        const y = (event.clientY - box.top) / box.height - 0.5;
        host.style.setProperty('--ry', `${(x * degrees).toFixed(2)}deg`);
        host.style.setProperty('--rx', `${(-y * degrees).toFixed(2)}deg`);
        host.style.setProperty('--px', x.toFixed(3));
        host.style.setProperty('--py', y.toFixed(3));
        host.style.setProperty('--mx', `${(event.clientX - box.left).toFixed(0)}px`);
        host.style.setProperty('--my', `${(event.clientY - box.top).toFixed(0)}px`);
      });
    });
    host.addEventListener('pointerleave', () => {
      cancelAnimationFrame(frame);
      for (const name of ['--rx', '--ry', '--px', '--py']) host.style.removeProperty(name);
    });
  };
  document.querySelectorAll<HTMLElement>('.hero-art').forEach(el => track(el, 7));
  document.querySelectorAll<HTMLElement>('.project-card').forEach(el => track(el, 5));
  document.querySelectorAll<HTMLElement>('.service-card, .next-project, .glance, .channels a').forEach(el => track(el, 0));

  // A small gold ring trails the themed native cursor; the native cursor is never hidden.
  const ring = document.createElement('div');
  ring.className = 'cursor-ring';
  ring.setAttribute('aria-hidden', 'true');
  document.body.append(ring);
  let x = 0, y = 0, targetX = 0, targetY = 0, running = false, placed = false;
  const step = () => {
    x += (targetX - x) * 0.2;
    y += (targetY - y) * 0.2;
    ring.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    if (Math.abs(targetX - x) + Math.abs(targetY - y) > 0.3) requestAnimationFrame(step); else running = false;
  };
  document.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse') return;
    targetX = event.clientX;
    targetY = event.clientY;
    if (!placed) { x = targetX; y = targetY; placed = true; }
    const target = event.target as Element;
    ring.classList.add('is-on');
    ring.classList.toggle('is-link', !!target.closest?.('a, button, summary'));
    ring.classList.toggle('is-off', !!target.closest?.('input, textarea, select, [contenteditable], table'));
    if (!running) { running = true; requestAnimationFrame(step); }
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => ring.classList.remove('is-on'));
  document.addEventListener('pointerdown', () => ring.classList.add('is-down'));
  document.addEventListener('pointerup', () => ring.classList.remove('is-down'));
}
