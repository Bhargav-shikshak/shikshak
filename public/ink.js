// Shared by the React workspace and the independently rendered guide pages.
// Delegate to the existing controls so the effects also work on async results.
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const hover = matchMedia('(any-hover: hover)');
  const surfaces = [
    '.ink-paper', '.workspace-heading', '.explore-list .hero', '.legal-intro',
    '.public-main .hero', '.public-main .card', '.listing-card', '.booking-card',
    '.classroom-card', '.profile-activity-link', '.dashboard-row', '.admin-person',
    '.tuition-index nav a', '.lesson-reading a', '.link-grid a',
  ].join(',');
  let frame = 0;
  let point;
  document.addEventListener('pointermove', event => {
    if (reduce.matches || !hover.matches || event.pointerType === 'touch') return;
    point = event;
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      const { target, clientX, clientY } = point;
      point = null;
      const surface = target instanceof Element && target.closest(surfaces);
      if (!surface || !surface.isConnected) return;
      const rect = surface.getBoundingClientRect();
      surface.style.setProperty('--ink-x', Math.round(clientX - rect.left) + 'px');
      surface.style.setProperty('--ink-y', Math.round(clientY - rect.top) + 'px');
    });
  }, { passive: true });

  const actions = [
    '.lesson-start', '.lesson-account a', '.primary-button', '.secondary-button',
    '.public-top-cta', '.public-main .button', '.journal-topics a', '.link-grid a',
    '.site-nav a', '.auth-tabs button', '.auth-role-picker button', '.index-top button',
    '.classroom-tabs button', '.connection-tabs button', '.mobile-switch button',
    '.admin-filter button', '.pick-tags button', 'button.filter-pill', '.save-button',
  ].join(',');
  function press(event) {
    if (reduce.matches || event.button !== 0 || !(event.target instanceof Element)) return;
    const button = event.target.closest(actions);
    if (!button || button.matches(':disabled,[aria-disabled="true"]')) return;
    const rect = button.getBoundingClientRect();
    const x = event.type === 'click' ? rect.width / 2 : event.clientX - rect.left;
    const y = event.type === 'click' ? rect.height / 2 : event.clientY - rect.top;
    const wave = document.createElement('span');
    wave.className = 'ink-wave';
    wave.setAttribute('aria-hidden', 'true');
    button.append(wave);
    const origin = ' at ' + x + 'px ' + y + 'px)';
    const animation = wave.animate([
      { clipPath: 'circle(2px' + origin, opacity: .26 },
      { clipPath: 'circle(145%' + origin, opacity: 0 },
    ], { duration: 470, easing: 'cubic-bezier(.2,.65,.3,1)' });
    animation.onfinish = animation.oncancel = () => wave.remove();
  }
  document.addEventListener('pointerdown', press, { passive: true });
  document.addEventListener('click', event => {
    if (event.detail === 0) press(event);
  }, true);
})();
