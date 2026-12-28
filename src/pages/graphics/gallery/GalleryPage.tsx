import React, { useCallback, useMemo, useState } from 'react';

import cn from 'clsx';
import imageSizes from 'virtual:image-sizes';

import { Container, ImageViewer, Typography } from 'src/components';
import { useMediaQuery } from 'src/lib/useMediaQuery';
import s from 'src/pages/graphics/gallery/GalleryPage.module.scss';

export interface GalleryItem {
  img: string;
  title: string;
  meta: string;
}

interface GalleryPageProps {
  title: string;
  intro: string;
  items: GalleryItem[];
  framed?: boolean;
}

const CAPTION_SHARE = 0.2;
const FRAME_SHARE = 0.15;
const TALLEST_FRAMED = 0.67;

const heightOf = ({ img }: GalleryItem, framed?: boolean) => {
  const [width, height] = imageSizes[img] ?? [1, 1];
  const share = height / width;
  return framed
    ? Math.min(share * (1 - FRAME_SHARE), TALLEST_FRAMED) + FRAME_SHARE + CAPTION_SHARE
    : share + CAPTION_SHARE;
};

const fillAcross = (items: GalleryItem[], count: number, framed?: boolean) => {
  const columns = Array.from({ length: count }, () => ({ height: 0, items: [] as GalleryItem[] }));
  items.forEach(item => {
    const shortest = columns.reduce((a, b) => (b.height < a.height - 0.01 ? b : a));
    shortest.items.push(item);
    shortest.height += heightOf(item, framed);
  });
  return columns.map(column => column.items);
};

const useColumnCount = () => {
  const fitsFour = useMediaQuery('(min-width: 1080px)');
  const fitsThree = useMediaQuery('(min-width: 816px)');
  if (fitsFour) {
    return 4;
  }
  return fitsThree ? 3 : 2;
};

function GalleryPage({ title, intro, items, framed }: GalleryPageProps) {
  const columnCount = useColumnCount();
  const columns = useMemo(
    () => fillAcross(items, columnCount, framed),
    [items, columnCount, framed],
  );
  const [open, setOpen] = useState<GalleryItem | null>(null);
  const close = useCallback(() => setOpen(null), []);

  return (
    <section className={s.root}>
      <Container gap={1}>
        <Typography variant={'h4'}>{title}</Typography>
        <Typography variant={'body2'} className={s.intro}>
          {intro}
        </Typography>
      </Container>

      <div className={cn(s.grid, framed && s.framed)}>
        {columns.map((column, index) => (
          <div key={index} className={s.column}>
            {column.map(item => (
              <figure key={item.img} className={s.piece} data-motion={'photo'}>
                <button
                  type={'button'}
                  onClick={() => setOpen(item)}
                  aria-label={`Open ${item.title}`}
                >
                  <img
                    src={item.img}
                    alt={item.title}
                    width={imageSizes[item.img]?.[0]}
                    height={imageSizes[item.img]?.[1]}
                    loading={'lazy'}
                  />
                </button>
                <figcaption>
                  <strong>{item.title}</strong>
                  <span>{item.meta}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        ))}
      </div>

      <ImageViewer image={open} onClose={close} />
    </section>
  );
}

export default GalleryPage;
