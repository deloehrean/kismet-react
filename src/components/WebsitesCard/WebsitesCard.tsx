import React, { useEffect, useState } from 'react';

import cn from 'clsx';

import {
  Container,
  Divider,
  Row,
  Typography,
  WebsitesCardStyles as s,
  WebsiteTopper,
} from 'src/components';
import { onEnterOrSpace } from 'src/lib/utils';

export type WebsiteContent = {
  title: string;
  subtitle: string;
  year: string;
  description: string;
  poweredBy: string;
  toolsUsed: string;
  logo: string;
  logoLight?: string;
  gated?: boolean;
  gallery: {
    image: string;
    imageDark?: string;
    position: string;
    ratio?: number;
    bumpUp?: boolean;
  }[];
};

type WebsitesCardProps = {
  content: WebsiteContent;
  reverse: boolean;
  reverseLocked: boolean;
};

const siteAnchor = (title: string) =>
  `site-${title
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')}`;

const WebsitesCard = ({ content, reverse, reverseLocked }: WebsitesCardProps) => {
  const { title, logo, logoLight, gallery, gated } = content;
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [isSiteDark, setIsSiteDark] = useState(false);
  const hasDarkShots = gallery.some(shot => shot.imageDark);
  const anchor = siteAnchor(title);

  useEffect(() => {
    if (openIndex === null) {
      return undefined;
    }
    const closeOnOutside = ({ target }: MouseEvent) => {
      if (!(target as Element).closest(`[data-keeps-open="${anchor}"]`)) {
        setOpenIndex(null);
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => event.key === 'Escape' && setOpenIndex(null);
    document.addEventListener('click', closeOnOutside);
    window.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('click', closeOnOutside);
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [openIndex, anchor]);

  const toggleShot = (index: number) => setOpenIndex(openIndex === index ? null : index);

  return (
    <React.Fragment>
      <Row
        id={anchor}
        className={cn(
          s.root,
          reverse && s.reverse,
          reverseLocked && s['reverse-locked'],
          gated && s.gated,
        )}
        gap={3}
        breakpoint={'md'}
      >
        <Container className={s['website-content']} justify={'center'}>
          <Typography variant={'h4'} className={s['site-title']}>
            {title}
          </Typography>
          <Typography variant={'subtitle1'} transform={'uppercase'} gutter>
            {content.subtitle} · {content.year}
          </Typography>
          <Typography variant={'body2'} gutter>
            {content.description}
          </Typography>
          <Typography variant={'body1'}>
            <strong>Powered by:</strong> {content.poweredBy}
          </Typography>
          <Typography variant={'body1'}>
            <strong>Tools used:</strong> {content.toolsUsed}
          </Typography>
          {hasDarkShots && (
            <button
              type={'button'}
              role={'switch'}
              aria-checked={isSiteDark}
              className={s['site-theme']}
              data-motion={'text'}
              data-keeps-open={anchor}
              onClick={() => setIsSiteDark(!isSiteDark)}
            >
              <span className={s['site-theme-track']}>
                <span className={s['site-theme-thumb']} />
              </span>
              Dark mode
            </button>
          )}
        </Container>
        <Container className={cn(s['website-screenshots'], isSiteDark && s['site-dark'])} isScene>
          <div className={s['website-logo']} data-motion={'logo'}>
            <img src={logo} alt={title} className={cn(logoLight && s['theme-dark'])} />
            {logoLight && <img src={logoLight} alt={title} className={s['theme-light']} />}
          </div>
          {gallery.map((shot, index) => (
            <div
              className={cn(
                s['website-image'],
                s[`website-image-${shot.position}`],
                shot.bumpUp && s['bump-up'],
                index === openIndex && s.active,
              )}
              key={shot.position}
              data-keeps-open={anchor}
              data-site-shot
              data-motion={'window'}
              role={'button'}
              tabIndex={0}
              onClick={() => toggleShot(index)}
              onKeyDown={onEnterOrSpace(() => toggleShot(index))}
            >
              {WebsiteTopper}
              <div className={s['website-body']}>
                <img src={shot.image} alt="" />
                {shot.imageDark && <img src={shot.imageDark} alt="" className={s['shot-dark']} />}
              </div>
              <span className={s['expand-close']} aria-hidden>
                +
              </span>
            </div>
          ))}
        </Container>
      </Row>
      <Container className={cn(gated && s.gated)}>
        <Divider />
      </Container>
    </React.Fragment>
  );
};

export default WebsitesCard;
