import { Suspense } from 'react';

import { Outlet } from 'react-router-dom';

import { Container, Divider, LinkStyled, Row, Typography } from 'src/components';
import { GraphicsPageStyles as s } from 'src/pages';

const SECTIONS = [
  { title: 'Album Artwork', path: 'albums' },
  { title: 'Tee Shirt Designs', path: 'tees' },
  { title: 'Print', path: 'print' },
  { title: 'Logos', path: 'logos' },
  { title: 'Ads & Social', path: 'ads' },
  { title: 'Illustrations', path: 'illustrations' },
];

function GraphicsPage() {
  return (
    <Container className={s['graphics-panel']}>
      <div data-stays>
        <Row className={s['subnav-container']}>
          <LinkStyled to={'/graphics'}>
            <Typography variant={'h1'} className={s['page-title']}>
              Graphic Design
            </Typography>
          </LinkStyled>

          <ul className={s.subnav} data-motion={'text'}>
            {SECTIONS.map(({ title, path }) => (
              <li key={path}>
                <LinkStyled to={`/graphics/${path}`}>{title}</LinkStyled>
              </li>
            ))}
          </ul>
        </Row>
        <Divider spacing />
      </div>
      <Suspense fallback={<div>Loading...</div>}>
        <Outlet />
      </Suspense>
    </Container>
  );
}

export default GraphicsPage;
