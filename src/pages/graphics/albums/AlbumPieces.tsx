import cn from 'clsx';

import type { Album } from './albums';
import s from './AlbumsPage.module.scss';

type AlbumPiecesProps = Pick<Album, 'pieces'> & { isOpen?: boolean };

const AlbumPieces = ({ pieces, isOpen }: AlbumPiecesProps) =>
  pieces.map(({ kind, image }) => (
    <div key={kind} className={cn(s['graphic-item'], s[kind])}>
      <picture>
        <img src={image} alt="" />
        {isOpen && <img src={image} alt="" className={s.closeup} />}
      </picture>
    </div>
  ));

export default AlbumPieces;
