import { RefObject, useEffect } from 'react';

import { isOpening, logoSettlesIn } from './opening';

const REVEAL_LINE = 0.9;
const SCENE_SHARE = 0.4;
const LONGEST_LOAD_MS = 3000;
const BATCH_LOAD_MS = 600;
const HEADER_HEIGHT = 120;
const PRINT = ['title', 'heading', 'text', 'rule'];
const REVEALED_BY_SCROLL = ['card', 'logo', 'stat', 'window'];

const typeOf = (element: HTMLElement) => element.dataset.motion ?? '';

const isInsideCard = (element: HTMLElement) =>
  PRINT.includes(typeOf(element)) && element.parentElement?.closest('[data-motion]') !== null;

const isAtPageEnd = () =>
  window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;

const GAPS: Record<string, number> = {
  album: 100,
  card: 120,
  heading: 80,
  logo: 130,
  photo: 45,
  stat: 100,
  tee: 45,
  text: 45,
};
const DEFAULT_GAP = 80;
const LEAD_MS = 40;
const OPENING_LEAD_MS = 350;
const OPENING_GAP = 2.2;
const OPENING_PACE = 1.3;
const LIST_GAP = 0.7;
const STORY_BEAT_MS = 70;
const BROWSING_PACE = 0.45;
const ROW_HEIGHT = 60;

const nextTurn: Record<string, number> = {};

const isInStory = (element: HTMLElement) => element.closest('[data-story]') !== null;

const isOpeningList = (element: HTMLElement) =>
  isOpening() && element.closest('[data-list]') !== null;

const paceOf = (element: HTMLElement) => {
  if (![...PRINT, 'tab'].includes(typeOf(element)) || isOpeningList(element)) {
    return 1;
  }
  return isOpening() ? OPENING_PACE : BROWSING_PACE;
};

const gapScale = (element: HTMLElement) => {
  if (isOpeningList(element)) {
    return LIST_GAP;
  }
  return paceOf(element) > 1 ? OPENING_GAP : 1;
};

const gapAfter = (element: HTMLElement) => {
  if (isInStory(element)) {
    return STORY_BEAT_MS;
  }
  const type = typeOf(element);
  const unevenness = type === 'tee' ? 0.3 + Math.random() * 1.4 : 0.85 + Math.random() * 0.3;
  return (GAPS[type] ?? DEFAULT_GAP) * gapScale(element) * unevenness;
};

const queueOf = (element: HTMLElement) => {
  if (isOpening()) {
    return 'opening';
  }
  return isInStory(element) ? 'story' : typeOf(element);
};

const takeTurn = (element: HTMLElement) => {
  const now = performance.now();
  const queue = queueOf(element);
  const lead = isOpening() ? OPENING_LEAD_MS : LEAD_MS;
  const wait = Math.max(lead, (nextTurn[queue] ?? 0) - now);
  nextTurn[queue] = now + wait + gapAfter(element);
  return wait;
};

const byReadingOrder = (a: HTMLElement, b: HTMLElement) => {
  const first = a.getBoundingClientRect();
  const second = b.getBoundingClientRect();
  const rows = Math.round(first.top / ROW_HEIGHT) - Math.round(second.top / ROW_HEIGHT);
  return rows || first.left - second.left;
};

const isOnFirstScreen = (element: HTMLElement) => {
  const page = element.closest('main');
  if (!page) {
    return element.closest('header') !== null;
  }
  const { top } = element.getBoundingClientRect();
  if (isOpening()) {
    const settledTop = top - page.getBoundingClientRect().top + HEADER_HEIGHT;
    return settledTop < window.innerHeight;
  }
  return top + window.scrollY < window.innerHeight;
};

const arrives = (element: HTMLElement) =>
  !isInsideCard(element) &&
  (REVEALED_BY_SCROLL.includes(typeOf(element)) ||
    element.closest('[data-list]') !== null ||
    isOnFirstScreen(element));

const enter = (elements: HTMLElement[]) => {
  const arriving = elements.filter(element => element.dataset.stage !== 'in').sort(byReadingOrder);
  const poses = arriving.map(element => ({
    '--wait': `${Math.round(takeTurn(element))}ms`,
    '--pace': `${paceOf(element)}`,
    '--chance': `${Math.random().toFixed(2)}`,
    '--side': isInStory(element) || Math.random() < 0.5 ? '1' : '-1',
  }));
  arriving.forEach((element, index) => {
    Object.entries(poses[index] ?? {}).forEach(([name, value]) =>
      element.style.setProperty(name, value),
    );
    element.setAttribute('data-stage', 'in');
  });
};

const picturesIn = (element: Element) =>
  [...element.querySelectorAll('img')].filter(picture => picture.getClientRects().length);

const picturesReady = (elements: Element[], longest: number) =>
  Promise.race([
    Promise.allSettled(elements.flatMap(picturesIn).map(picture => picture.decode())),
    new Promise(resolve => {
      window.setTimeout(resolve, longest);
    }),
  ]);

const isLoaded = (element: HTMLElement) => picturesIn(element).every(picture => picture.complete);

const enterOnceLoaded = async (element: HTMLElement) => {
  await picturesReady([element], LONGEST_LOAD_MS);
  enter([element]);
};

const enterWhenReady = async (elements: HTMLElement[]) => {
  const pictured = elements.filter(element => element.querySelector('img'));
  enter(elements.filter(element => !pictured.includes(element)));
  if (pictured.length) {
    await picturesReady(pictured, BATCH_LOAD_MS);
    enter(pictured.filter(isLoaded));
    pictured.filter(element => !isLoaded(element)).forEach(enterOnceLoaded);
  }
};

const enterScene = async (scene: Element) => {
  await picturesReady([scene], LONGEST_LOAD_MS);
  enter([...scene.querySelectorAll<HTMLElement>('[data-stage="waiting"]')]);
};

export const useSignatureMotion = (rootRef: RefObject<HTMLElement | null>) => {
  useEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    nextTurn.opening = performance.now() + logoSettlesIn();

    const settled = new WeakSet<HTMLElement>();

    const rootMargin = `0px 0px -${Math.round((1 - REVEAL_LINE) * 100)}% 0px`;

    const scenes = new IntersectionObserver(
      entries =>
        entries
          .filter(entry => entry.intersectionRatio >= SCENE_SHARE)
          .forEach(({ target }) => {
            scenes.unobserve(target);
            enterScene(target);
          }),
      { rootMargin, threshold: SCENE_SHARE },
    );

    const enterOnSight = (margin?: string) => {
      const observer: IntersectionObserver = new IntersectionObserver(
        entries => {
          const visible = entries
            .filter(entry => entry.isIntersecting)
            .map(entry => entry.target as HTMLElement);
          visible.forEach(element => observer.unobserve(element));
          enterWhenReady(visible);
          enterPageEnd();
        },
        { rootMargin: margin },
      );
      return observer;
    };
    const firstScreen = enterOnSight();
    const visibility = enterOnSight(rootMargin);

    const enterPageEnd = () => {
      if (isAtPageEnd()) {
        enterWhenReady(
          [...root.querySelectorAll<HTMLElement>('[data-stage="waiting"]')].filter(element => {
            if (element.closest('[data-scene], [inert]')) {
              return false;
            }
            const { top, bottom, width } = element.getBoundingClientRect();
            return width > 0 && bottom > 0 && top < window.innerHeight;
          }),
        );
      }
    };

    const watch = () =>
      [...root.querySelectorAll<HTMLElement>('[data-motion]:not([data-stage])')]
        .filter(element => !settled.has(element))
        .map(element => ({ element, isArriving: arrives(element) }))
        .forEach(({ element, isArriving }) => {
          if (isArriving) {
            element.setAttribute('data-stage', 'waiting');
            const scene = element.closest('[data-scene]');
            if (scene) {
              scenes.observe(scene);
            } else if (isOnFirstScreen(element)) {
              firstScreen.observe(element);
            } else {
              visibility.observe(element);
            }
          } else {
            settled.add(element);
          }
        });

    const arrivals = new MutationObserver(watch);
    watch();
    arrivals.observe(root, { childList: true, subtree: true });
    window.addEventListener('scroll', enterPageEnd, { passive: true });

    return () => {
      scenes.disconnect();
      firstScreen.disconnect();
      visibility.disconnect();
      arrivals.disconnect();
      window.removeEventListener('scroll', enterPageEnd);
      root
        .querySelectorAll<HTMLElement>('[data-stage]')
        .forEach(element => element.removeAttribute('data-stage'));
    };
  }, [rootRef]);
};
