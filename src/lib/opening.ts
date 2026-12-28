const HOME_HOLD_MS = 1000;
const PAGE_HOLD_MS = 500;
const LOGO_MS = 900;
const OPENING_MS = 8000;

export const isHome = (path: string) => path === '/' || path === '/home';

const holdFor = (path: string) => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return 0;
  }
  return isHome(path) ? HOME_HOLD_MS : PAGE_HOLD_MS;
};

export const isOpening = () => document.body.classList.contains('opening');

export const logoSettlesIn = () => holdFor(window.location.pathname) + LOGO_MS;

export const finishOpening = () => document.body.classList.remove('opening', 'pw-loading');

export const playOpening = () => {
  const revealLogo = window.setTimeout(
    () => document.body.classList.remove('pw-loading'),
    holdFor(window.location.pathname),
  );
  const finish = window.setTimeout(finishOpening, OPENING_MS);
  window.addEventListener('wheel', finishOpening, { once: true, passive: true });
  window.addEventListener('touchmove', finishOpening, { once: true, passive: true });

  return () => {
    window.clearTimeout(revealLogo);
    window.clearTimeout(finish);
    window.removeEventListener('wheel', finishOpening);
    window.removeEventListener('touchmove', finishOpening);
  };
};
