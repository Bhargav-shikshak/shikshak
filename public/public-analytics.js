/* Public education pages only. Basic consent mode: no Google request before opt-in. */
(() => {
  'use strict';
  const id = 'G-M6N87L9S57';
  const key = 'shikshak-public-analytics-v1';
  const disable = 'ga-disable-' + id;
  const host = location.hostname;
  const home = location.pathname === '/';
  const publicPath = /^\/(?:blog(?:\/[a-z0-9-]+)?|tutors\/guwahati(?:\/[a-z0-9-]+)?|tuition-jobs\/guwahati)$/.test(location.pathname);
  const safeHash = () => home ? (!location.hash || location.hash === '#welcome') : (!location.hash || /^#(?:topic|section)-\d+$/.test(location.hash) || location.hash === '#public-main');
  const eligible = () => host === 'shikshak.co.in' && (home || publicPath) && !location.search && safeHash();
  window[disable] = true;
  if (!eligible()) return;
  let loaded = false, ready = !home, panel, settings;
  const read = () => { try { return localStorage.getItem(key); } catch { return null; } };
  const save = (value) => { try { localStorage.setItem(key, value); } catch {} };
  const denyAds = { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' };
  function start() {
    if (!ready || !eligible() || loaded || read() !== 'adult-allow') return;
    loaded = true;
    window[disable] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', { ...denyAds, analytics_storage: 'denied' });
    window.gtag('consent', 'update', { ...denyAds, analytics_storage: 'granted' });
    window.gtag('js', new Date());
    let referrer = '';
    try { if (document.referrer) referrer = new URL(document.referrer).origin + '/'; } catch {}
    const fields = { page_location: location.origin + location.pathname, page_referrer: referrer, page_title: home ? 'Shikshak home tuition' : document.title, allow_google_signals: false, allow_ad_personalization_signals: false };
    window.gtag('config', id, { ...fields, send_page_view: false });
    window.gtag('event', 'page_view', { ...fields, send_to: id });
    const script = document.createElement('script');
    script.async = true;
    script.referrerPolicy = 'no-referrer';
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(script);
  }
  // Measure explicitly labelled public intent links only, never private account actions.
  document.addEventListener('click', event => {
    if (!loaded || !eligible() || read() !== 'adult-allow' || window[disable]) return;
    const anchor = event.target instanceof Element ? event.target.closest('a[data-seo-cta]') : null;
    if (!anchor) return;
    const action = anchor.getAttribute('data-seo-cta');
    if (action !== 'discover' && action !== 'signup') return;
    const target = new URL(anchor.href, location.href);
    if (target.origin !== location.origin || target.search) return;
    if (action === 'discover' && !/^\/tutors\/guwahati(?:\/[a-z0-9-]+)?$/.test(target.pathname)) return;
    if (action === 'signup' && (target.pathname !== '/' || target.hash !== '#signup/student')) return;
    window.gtag('event', action === 'discover' ? 'tutor_discovery_click' : 'tutor_signup_intent', { page_location: location.origin + location.pathname, send_to: id });
  }, true);
  function stop() {
    window[disable] = true;
    // Reload before any private SPA content can be rendered in a tagged document.
    if (loaded) location.reload();
  }
  if (home) {
    // Registered before the React module so a hash transition to login, signup,
    // private classroom or account routes cannot render inside a tagged page.
    window.addEventListener('hashchange', (event) => {
      if (!eligible() && loaded) {
        event.stopImmediatePropagation();
        stop();
      } else if (!eligible()) {
        ready = false;
        panel?.remove(); settings?.remove(); panel = settings = undefined;
      }
    }, true);
    document.addEventListener('click', (event) => {
      const anchor = event.target instanceof Element ? event.target.closest('a[href]') : null;
      if (!loaded || !anchor) return;
      const url = new URL(anchor.href, location.href);
      if (url.origin === location.origin && url.pathname === '/' && url.hash && url.hash !== '#welcome') window[disable] = true;
    }, true);
  }
  function mount() {
    if (!ready || !eligible() || panel || !document.body) return;
    const style = document.createElement('style');
    style.textContent = '.shik-analytics-panel{position:fixed;z-index:80;bottom:16px;left:16px;width:min(390px,calc(100vw - 32px));background:#fffefa;color:#28293e;border:1px solid #e7e0d7;border-radius:16px;padding:16px;box-shadow:0 12px 30px #28382f20;font:14px/1.5 "DM Sans",sans-serif}.shik-analytics-panel p{margin:8px 0;color:#555469}.shik-analytics-panel button,.shik-analytics-settings{font:700 12px/1.4 "DM Sans",sans-serif;padding:9px 12px;border-radius:9px;border:1px solid #c9bddc;background:#eee9f6;color:#332d53;cursor:pointer}.shik-analytics-panel button+button{margin-left:8px}.shik-analytics-panel a{color:#51477f;text-decoration:underline}.shik-analytics-settings{position:fixed;z-index:40;bottom:10px;left:10px;background:#fffefa}';
    document.head.append(style);
    panel = document.createElement('aside');
    panel.className = 'shik-analytics-panel';
    panel.setAttribute('aria-label', 'Optional website analytics');
    panel.innerHTML = '<strong>Help us improve Shikshak</strong><p>Optional analytics helps us understand which learning resources are useful. We use Google Analytics for website usage, not advertising. Parents, guardians and other adult visitors (18 or older) can choose to allow analytics; younger students should choose No thanks. You can change your choice anytime.</p><p><a href="/#privacy">Privacy policy</a></p><button type="button" data-choice="adult-allow">Allow analytics</button><button type="button" data-choice="decline">No thanks</button>';
    settings = document.createElement('button');
    settings.type = 'button'; settings.className = 'shik-analytics-settings'; settings.textContent = 'Analytics preferences';
    settings.addEventListener('click', () => { panel.hidden = !panel.hidden; });
    panel.querySelectorAll('button[data-choice]').forEach(button => button.addEventListener('click', () => {
      const choice = button.dataset.choice;
      save(choice);
      panel.hidden = true;
      settings.hidden = false;
      if (choice === 'adult-allow') start();
      else if (loaded) stop();
    }));
    const choice = read();
    panel.hidden = choice === 'adult-allow' || choice === 'decline';
    settings.hidden = !panel.hidden;
    document.body.append(panel, settings);
    if (choice === 'adult-allow') start();
  }
  if (home) {
    window.addEventListener('shikshak:public-analytics-ready', () => { ready = true; mount(); });
  } else {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount, { once: true });
    else mount();
  }
  window.addEventListener('storage', event => {
    if (event.key === key && event.newValue !== 'adult-allow' && loaded) stop();
  });
})();
