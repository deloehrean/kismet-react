import React, { Suspense, useRef } from 'react';

import { useLocation } from 'react-router-dom';

import { Appbar, Footer, LayoutStyles as s } from 'src/components';
import { findSection } from 'src/lib/routes/routes';
import { useSignatureMotion } from 'src/lib/useSignatureMotion';

type LayoutProps = { leaving?: string; children: React.ReactNode };

const Layout = ({ leaving, children }: LayoutProps) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const color = findSection(useLocation().pathname)?.color ?? 'rust';
  useSignatureMotion(rootRef);

  return (
    <div className={s.root} ref={rootRef}>
      <Appbar color={color} />
      <main className={s[color]} data-leaving={leaving}>
        <Suspense fallback={<div>Loading...</div>}>{children}</Suspense>
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
