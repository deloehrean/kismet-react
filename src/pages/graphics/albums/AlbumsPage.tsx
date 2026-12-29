import { useRef, useState } from 'react';

import cn from 'clsx';
import { flushSync } from 'react-dom';

import { Row } from 'src/components';
import { onEnterOrSpace } from 'src/lib/utils';
import GalleryIntro from 'src/pages/graphics/gallery/GalleryIntro';

import AlbumPieces from './AlbumPieces';
import { albums } from './albums';
import s from './AlbumsPage.module.scss';

const PLUS_TO_CLOSE = { duration: 600, easing: 'cubic-bezier(0.3, 0.3, 0.2, 1.06)' };

const centerOf = (element: Element) => {
  const { x, y, width, height } = element.getBoundingClientRect();
  return { x: x + width / 2, y: y + height / 2 };
};

function AlbumsPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [shownIndex, setShownIndex] = useState(0);
  const closeRef = useRef<HTMLButtonElement>(null);
  const plusToClose = useRef<Animation>();
  const isOpen = openIndex !== null;

  const openAlbum = (index: number, album: HTMLElement) => {
    const plus = album.querySelector(`.${s['expand-close']}`);
    const from = plus && centerOf(plus);
    plusToClose.current?.cancel();
    flushSync(() => {
      setShownIndex(index);
      setOpenIndex(index);
    });
    const close = closeRef.current;
    if (!close || !from || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const to = centerOf(close);
    plusToClose.current = close.animate(
      [
        { transform: `translate(${from.x - to.x}px, ${from.y - to.y}px) rotate(0deg)` },
        { transform: 'rotate(-135deg)' },
      ],
      PLUS_TO_CLOSE,
    );
  };

  const closeAlbum = () => {
    setOpenIndex(null);
    plusToClose.current?.reverse();
  };

  const toggleAlbum = (index: number, album: HTMLElement) =>
    openIndex === index ? closeAlbum() : openAlbum(index, album);

  return (
    <section>
      <GalleryIntro title={'Album Artwork'}>
        CDs, vinyl, and cassettes I designed between 2005 and 2017, for other people’s bands and for
        a few of my own. An album is more than its cover, so I designed each one as a whole package,
        right down to the face of the disc. Click on any of them to open it up and see how all of
        the pieces fit together.
      </GalleryIntro>

      <div className={s['albums-content']}>
        <Row className={s['content-frame-container']}>
          {albums.map(({ name, year, format, pieces }, index) => (
            <div
              key={name}
              className={cn(s['album-group'], index === openIndex && s.active, format && s[format])}
              data-motion={'album'}
              role={'button'}
              tabIndex={0}
              aria-label={name}
              aria-expanded={index === openIndex}
              onClick={event => toggleAlbum(index, event.currentTarget)}
              onKeyDown={event => {
                const album = event.currentTarget;
                onEnterOrSpace(() => toggleAlbum(index, album))(event);
              }}
            >
              <span className={s.year}>{year}</span>
              <div className={s['active-reset']}>
                <AlbumPieces pieces={pieces} isOpen={index === openIndex} />
                <span className={s['expand-close']} aria-hidden>
                  +
                </span>
              </div>
            </div>
          ))}
        </Row>

        <div
          className={cn(
            s['album-frame'],
            s.backdrop,
            isOpen && [s.active, s[`modal-wrap-${openIndex}`]],
          )}
          role={'presentation'}
          onClick={closeAlbum}
        />
        <div
          className={cn(
            s['album-frame'],
            s['close-frame'],
            s.active,
            s[`modal-wrap-${shownIndex}`],
            isOpen && s.open,
          )}
        >
          {isOpen && <span className={cn(s.year, s['open-year'])}>{albums[shownIndex]?.year}</span>}
          <button
            ref={closeRef}
            type={'button'}
            className={s.close}
            aria-label={'Close album'}
            onClick={closeAlbum}
          >
            +
          </button>
        </div>
      </div>
    </section>
  );
}

export default AlbumsPage;
