import cn from 'clsx';

import type { Album } from './albums';
import s from './AlbumsPage.module.scss';

const AlbumPieces = ({ pieces }: Pick<Album, 'pieces'>) =>
  pieces.map(({ kind, image }) => (
    <div key={kind} className={cn(s['graphic-item'], s[kind])}>
      <picture>
        <img src={image} alt="" />
      </picture>
    </div>
  ));

export default AlbumPieces;
