import { useEffect, useRef } from 'react';

import { useLocation, useRoutes } from 'react-router-dom';

import { Layout } from 'src/components';
import { resolveAccess } from 'src/lib/access';
import { finishOpening, isHome, playOpening } from 'src/lib/opening';
import type { RoutePathDefinition } from 'src/lib/routes/RoutePathDefinition';
import { findSection, routes } from 'src/lib/routes/routes';
import { usePageExit } from 'src/lib/usePageExit';

const SITE_TITLE = 'Andrew Loehr Portfolio - Kismet';

const pageTitle = (path: string) => {
  if (isHome(path)) {
    return SITE_TITLE;
  }
  const section = findSection(path);
  const children: RoutePathDefinition[] = section?.children ?? [];
  const child = path.split('/')[2];
  const title = child ? children.find(route => route.path === child)?.title : section?.title;
  return `${title ?? 'Not Found'} | ${SITE_TITLE}`;
};

function App() {
  const { pathname } = useLocation();
  const { shownLocation, leaving } = usePageExit();
  const actedOn = useRef(pathname);

  useEffect(() => {
    document.body.classList.remove('loading');
    const unlocked = resolveAccess();
    if (unlocked) {
      if (isHome(pathname)) {
        document.body.classList.add('intro');
      }
    } else if (!isHome(pathname)) {
      document.body.classList.add('pw-compact');
    }
    return playOpening();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    document.title = pageTitle(pathname);
  }, [pathname]);

  useEffect(() => {
    if (actedOn.current === pathname) {
      return;
    }
    actedOn.current = pathname;
    finishOpening();
    document.body.classList.add('pw-compact');
    document.body.classList.remove('intro');
  }, [pathname]);

  useEffect(() => {
    if (!shownLocation.hash) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [shownLocation.pathname, shownLocation.hash]);

  return <Layout leaving={leaving}>{useRoutes(routes, shownLocation)}</Layout>;
}

export default App;
