import React, { useCallback, useEffect, useRef, useState } from 'react';

import cn from 'clsx';
import { createPortal } from 'react-dom';

import { ImageViewerStyles as s } from 'src/components';

export type ViewerImage = {
  img: string;
  title: string;
  meta?: string;
  background?: string;
  isFullPage?: boolean;
};

type ImageViewerProps = {
  image: ViewerImage | null;
  onClose: () => void;
};

const ImageViewer = ({ image, onClose }: ImageViewerProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [lastImage, setLastImage] = useState(image);
  const isOpen = image !== null;

  if (image && image !== lastImage) {
    setLastImage(image);
  }

  useEffect(() => {
    if (isOpen) {
      dialogRef.current?.showModal();
    } else {
      dialogRef.current?.close();
    }
  }, [isOpen]);

  if (!lastImage) {
    return null;
  }

  const { img, title, meta, background, isFullPage } = lastImage;

  return createPortal(
    <dialog
      className={cn(s.root, isFullPage && s['full-page'])}
      aria-label={title}
      onClose={onClose}
      ref={dialogRef}
    >
      <button type={'button'} className={s.surface} onClick={onClose} aria-label={`Close ${title}`}>
        <img
          key={img}
          src={img}
          alt={title}
          className={cn(background && s.matted)}
          style={{ background }}
        />
        <span className={s.caption}>
          <strong>{title}</strong>
          {meta && ` · ${meta}`}
        </span>
        <span className={s.close} aria-hidden>
          +
        </span>
      </button>
    </dialog>,
    document.body,
  );
};

type ZoomableProps = ViewerImage & {
  className?: string;
  children: React.ReactNode;
};

export const Zoomable = ({ className, children, ...image }: ZoomableProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const close = useCallback(() => setIsOpen(false), []);

  return (
    <React.Fragment>
      <button
        type={'button'}
        className={cn(s.zoomable, className)}
        onClick={() => setIsOpen(true)}
        aria-label={`Open ${image.title}`}
      >
        {children}
      </button>
      <ImageViewer image={isOpen ? image : null} onClose={close} />
    </React.Fragment>
  );
};

export default ImageViewer;
