import { useEffect, useState } from 'react';

import { useLocation } from 'react-router-dom';

import { useMediaQuery } from './useMediaQuery';

const EXIT_MS = 200;

const sectionOf = (pathname: string) => pathname.split('/')[1];

export const usePageExit = () => {
  const location = useLocation();
  const [shownPath, setShownPath] = useState(location);
  const isStill = useMediaQuery('(prefers-reduced-motion: reduce)');
  const { pathname } = location;
  const isLeaving = pathname !== shownPath.pathname;

  useEffect(() => {
    const timer = window.setTimeout(() => setShownPath(location), isStill ? 0 : EXIT_MS);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, isStill]);

  if (!isLeaving) {
    return { shownLocation: location, leaving: undefined };
  }
  const isSameSection = sectionOf(pathname) === sectionOf(shownPath.pathname);
  return { shownLocation: shownPath, leaving: isSameSection ? 'subpage' : 'page' };
};
