import React, { useCallback, useState } from 'react';

import { ImageViewer, Typography } from 'src/components';
import { onEnterOrSpace } from 'src/lib/utils';
import s from 'src/pages/graphics/tees/TeesPage.module.scss';

import { Tee, tees } from './tees';

const shuffleTees = () =>
  tees
    .map(tee => ({ tee, order: Math.random(), tilt: Math.floor(Math.random() * 7) * 2.5 - 7.5 }))
    .sort((a, b) => a.order - b.order);

function TeesPage() {
  const [shuffledTees] = useState(shuffleTees);
  const [openTee, setOpenTee] = useState<Tee | null>(null);
  const closeTee = useCallback(() => setOpenTee(null), []);

  return (
    <section>
      <Typography variant={'h4'} gutter>
        Tee Shirt Designs
      </Typography>

      <div className={s['tee-wrap']}>
        {shuffledTees.map(({ tee, tilt }) => (
          <div
            key={tee.name}
            className={s['single-tee']}
            style={{ '--tilt': `${tilt}deg` } as React.CSSProperties}
            data-motion={'tee'}
            role={'button'}
            tabIndex={0}
            onClick={() => setOpenTee(tee)}
            onKeyDown={onEnterOrSpace(() => setOpenTee(tee))}
          >
            <img src={tee.image} alt={tee.name} width={444} height={500} />
            <span className={s.year}>{tee.year}</span>
          </div>
        ))}
      </div>

      <ImageViewer
        image={
          openTee?.flatImage
            ? { img: openTee.flatImage, title: openTee.name, meta: openTee.year }
            : null
        }
        onClose={closeTee}
      />
    </section>
  );
}

export default TeesPage;
