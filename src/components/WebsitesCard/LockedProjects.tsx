import React from 'react';

import cn from 'clsx';

import ResumePdf from 'src/assets/images/andrew-loehr-resume_director-of-product.pdf';
import {
  Container,
  Divider,
  LinkStyled,
  LockIcon,
  Row,
  Typography,
  WebsitesCardStyles as s,
  WebsiteTopper,
} from 'src/components';

import type { WebsiteContent } from './WebsitesCard';

type LockedProjectsProps = {
  gallery: WebsiteContent['gallery'];
  lockedCount: number;
  reverse: boolean;
};

const LockedProjects = ({ gallery, lockedCount, reverse }: LockedProjectsProps) => (
  <React.Fragment>
    <Row
      className={cn(s.root, reverse && s['reverse-locked'], s['gated-placeholder'])}
      gap={3}
      breakpoint={'md'}
    >
      <Container className={s['website-content']} justify={'center'}>
        <div className={s['unlock-head']}>
          <span className={s['unlock-lock']} data-motion={'logo'}>
            <LockIcon />
          </span>
          <div>
            <Typography variant={'h4'} className={s['site-title']}>
              Locked {lockedCount === 1 ? 'Project' : 'Projects'}
            </Typography>
            <Typography variant={'subtitle1'} transform={'uppercase'}>
              {lockedCount} {lockedCount === 1 ? 'project' : 'projects'} · Shared by request
            </Typography>
          </div>
        </div>
        <Typography variant={'body2'} gutter>
          Some of my work is shared privately. Download my resume, then email me and I’ll send you a
          link that unlocks {lockedCount === 1 ? 'it' : 'them'} right here on this page.
        </Typography>
        <ol className={s['unlock-steps']}>
          <li data-motion={'card'}>
            <LinkStyled to={ResumePdf} target={'_blank'} className={s['unlock-step']}>
              <span className={s['unlock-num']}>1</span>
              Download my resume
              <span className={s['unlock-arrow']} aria-hidden>
                &rarr;
              </span>
            </LinkStyled>
          </li>
          <li data-motion={'card'}>
            <LinkStyled
              to={'mailto:andrew@kismet-ux.com?subject=Portfolio%20access'}
              className={s['unlock-step']}
            >
              <span className={s['unlock-num']}>2</span>
              Email me for the access link
              <span className={s['unlock-arrow']} aria-hidden>
                &rarr;
              </span>
            </LinkStyled>
          </li>
        </ol>
      </Container>
      <Container className={s['website-screenshots']} isScene>
        {gallery.map(image => (
          <div
            key={image.position}
            className={cn(
              s['website-image'],
              s[`website-image-${image.position}`],
              image.bumpUp && s['bump-up'],
              s.glass,
            )}
            data-motion={'window'}
            aria-hidden
          >
            {WebsiteTopper}
            <div className={s['website-body']}>
              <span
                className={s['glass-fill']}
                style={{ '--pane-ratio': image.ratio ?? 0.6 } as React.CSSProperties}
              />
            </div>
          </div>
        ))}
      </Container>
    </Row>
    <Container className={s['gated-placeholder']}>
      <Divider />
    </Container>
  </React.Fragment>
);

export default LockedProjects;
