import AlucardCdBookletIn from 'src/assets/images/albums/alucard/alucard-cd-booklet-in.jpg';
import AlucardCdBookletOut from 'src/assets/images/albums/alucard/alucard-cd-booklet-out.jpg';
import AlucardCdCoverBack from 'src/assets/images/albums/alucard/alucard-cd-cover-back.jpg';
import AlucardCoverFront from 'src/assets/images/albums/alucard/alucard-cd-cover-front.jpg';
import AlucardCdFace from 'src/assets/images/albums/alucard/alucard-cd-face.png';
import AlucardCdTrayInside from 'src/assets/images/albums/alucard/alucard-cd-tray-inside.jpg';
import AndrewLoehrPactBooklet from 'src/assets/images/albums/andrew-loehr/andrew-loehr-pact-cd-booklet-out.jpg';
import AndrewLoehrPactCover from 'src/assets/images/albums/andrew-loehr/andrew-loehr-pact-cd-cover.jpg';
import AndrewLoehrPactFace from 'src/assets/images/albums/andrew-loehr/andrew-loehr-pact-cd-face.png';
import As2lBookletIn from 'src/assets/images/albums/asecondtoolate/asecondtoolate-cd-booklet-in.jpg';
import As2lBookletOut from 'src/assets/images/albums/asecondtoolate/asecondtoolate-cd-booklet-out.jpg';
import As2lCoverBack from 'src/assets/images/albums/asecondtoolate/asecondtoolate-cd-cover-back.jpg';
import As2lCoverFront from 'src/assets/images/albums/asecondtoolate/asecondtoolate-cd-cover-front.jpg';
import As2lCdFace from 'src/assets/images/albums/asecondtoolate/asecondtoolate-cd-face.png';
import EightMinutesCdCoverBack from 'src/assets/images/albums/eight-minutes/eight-minutes-upside-down-cd-cover-back.jpg';
import EightMinutesCdCoverFront from 'src/assets/images/albums/eight-minutes/eight-minutes-upside-down-cd-cover-front.jpg';
import EightMinutesCdFace from 'src/assets/images/albums/eight-minutes/eight-minutes-upside-down-cd-face.png';
import ElephantomCdBookletIn from 'src/assets/images/albums/elephantom/elephantom-cd-booklet-inside.jpg';
import ElephantomCdBookletOut from 'src/assets/images/albums/elephantom/elephantom-cd-booklet-outside.jpg';
import ElephantomCdCoverBack from 'src/assets/images/albums/elephantom/elephantom-cd-cover-back.jpg';
import ElephantomCdCoverFront from 'src/assets/images/albums/elephantom/elephantom-cd-cover-front.jpg';
import ElephantomCdFace from 'src/assets/images/albums/elephantom/elephantom-cd-face.png';
import ElleFontsCdCoverFront from 'src/assets/images/albums/elle/elle-and-the-fonts-cd-cover.jpg';
import ElleFontsCdFace from 'src/assets/images/albums/elle/elle-and-the-fonts-cd-face.png';
import RoydenCdBookletIn from 'src/assets/images/albums/royden/royden-cd-booklet-in.jpg';
import RoydenCdBookletOut from 'src/assets/images/albums/royden/royden-cd-booklet-out.jpg';
import RoydenCdCoverBack from 'src/assets/images/albums/royden/royden-cd-cover-back.jpg';
import RoydenCdCoverFront from 'src/assets/images/albums/royden/royden-cd-cover-front.jpg';
import RoydenCdFace from 'src/assets/images/albums/royden/royden-cd-face-540.png';
import RoydenCdTrayIn from 'src/assets/images/albums/royden/royden-cd-tray-inside.jpg';
import WeakendHEREAVVTapeFace from 'src/assets/images/albums/weakend/weakend-hereavv-tape-face.png';
import WeakendHEREAVVTapeInsertOut from 'src/assets/images/albums/weakend/weakend-hereavv-tape-insert-in.jpg';
import WeakendHEREAVVTapeInsertIn from 'src/assets/images/albums/weakend/weakend-hereavv-tape-insert-out.jpg';
import WeakendTDTapeFace from 'src/assets/images/albums/weakend/weakend-tornado-days-tape-face.png';
import WeakendTDTapeInsertOut from 'src/assets/images/albums/weakend/weakend-tornado-days-tape-insert-in.jpg';
import WeakendTDTapeInsertIn from 'src/assets/images/albums/weakend/weakend-tornado-days-tape-insert-out.jpg';
import WoodwardCdBookletIn from 'src/assets/images/albums/woodward/woodward-cd-booklet-in.jpg';
import WoodwardCdBookletOut from 'src/assets/images/albums/woodward/woodward-cd-booklet-out.jpg';
import WoodwardCdCoverBack from 'src/assets/images/albums/woodward/woodward-cd-cover-back.jpg';
import WoodwardCdCoverFront from 'src/assets/images/albums/woodward/woodward-cd-cover-front.jpg';
import WoodwardCdFace from 'src/assets/images/albums/woodward/woodward-cd-face-520.png';

export type Album = {
  name: string;
  year: string;
  format?: 'vinyl' | 'cassette';
  pieces: { kind: string; image: string }[];
};

export const alucard: Album = {
  name: 'Alucard',
  year: '2006',
  pieces: [
    { kind: 'album-cover', image: AlucardCoverFront },
    { kind: 'album-face', image: AlucardCdFace },
    { kind: 'tray-in', image: AlucardCdTrayInside },
    { kind: 'tray-out', image: AlucardCdCoverBack },
    { kind: 'longboi1', image: AlucardCdBookletOut },
    { kind: 'longboi2', image: AlucardCdBookletIn },
  ],
};

export const andrewLoehr: Album = {
  name: 'Andrew Loehr',
  year: '2015',
  format: 'vinyl',
  pieces: [
    { kind: 'album-cover', image: AndrewLoehrPactCover },
    { kind: 'album-face', image: AndrewLoehrPactFace },
    { kind: 'lonelyboi', image: AndrewLoehrPactBooklet },
  ],
};

export const royden: Album = {
  name: 'Royden',
  year: '2006',
  pieces: [
    { kind: 'album-cover', image: RoydenCdCoverFront },
    { kind: 'album-face', image: RoydenCdFace },
    { kind: 'tray-in', image: RoydenCdTrayIn },
    { kind: 'tray-out', image: RoydenCdCoverBack },
    { kind: 'medboi1', image: RoydenCdBookletOut },
    { kind: 'medboi2', image: RoydenCdBookletIn },
  ],
};

export const elephantom: Album = {
  name: 'Elephantom',
  year: '2007',
  pieces: [
    { kind: 'album-cover', image: ElephantomCdCoverFront },
    { kind: 'album-face', image: ElephantomCdFace },
    { kind: 'tray-only', image: ElephantomCdCoverBack },
    { kind: 'shortboi1', image: ElephantomCdBookletOut },
    { kind: 'shortboi2', image: ElephantomCdBookletIn },
  ],
};

export const eightSecondsUpsideDown: Album = {
  name: 'Eight Seconds Upside Down',
  year: '2005',
  pieces: [
    { kind: 'album-cover', image: EightMinutesCdCoverFront },
    { kind: 'album-face', image: EightMinutesCdFace },
    { kind: 'tray-only', image: EightMinutesCdCoverBack },
  ],
};

export const aSecondTooLate: Album = {
  name: 'A Second Too Late',
  year: '2005',
  pieces: [
    { kind: 'album-cover', image: As2lCoverFront },
    { kind: 'album-face', image: As2lCdFace },
    { kind: 'tray-only', image: As2lCoverBack },
    { kind: 'shortboi1', image: As2lBookletOut },
    { kind: 'shortboi2', image: As2lBookletIn },
  ],
};

export const woodward: Album = {
  name: 'Woodward',
  year: '2006',
  pieces: [
    { kind: 'album-cover', image: WoodwardCdCoverFront },
    { kind: 'album-face', image: WoodwardCdFace },
    { kind: 'tray-only', image: WoodwardCdCoverBack },
    { kind: 'longboi1', image: WoodwardCdBookletOut },
    { kind: 'longboi2', image: WoodwardCdBookletIn },
  ],
};

export const elleAndTheFonts: Album = {
  name: 'Elle and the Fonts',
  year: '2005',
  pieces: [
    { kind: 'album-cover', image: ElleFontsCdCoverFront },
    { kind: 'album-face', image: ElleFontsCdFace },
  ],
};

export const weakendHereavv: Album = {
  name: 'The Weakend HEREAVV',
  year: '2017',
  format: 'cassette',
  pieces: [
    { kind: 'tape-face', image: WeakendHEREAVVTapeFace },
    { kind: 'album-cover', image: WeakendHEREAVVTapeInsertOut },
    { kind: 'lonelyboi', image: WeakendHEREAVVTapeInsertIn },
  ],
};

export const weakendTornadoDays: Album = {
  name: 'The Weakend Tornado Days',
  year: '2017',
  format: 'cassette',
  pieces: [
    { kind: 'tape-face', image: WeakendTDTapeFace },
    { kind: 'album-cover', image: WeakendTDTapeInsertOut },
    { kind: 'lonelyboi', image: WeakendTDTapeInsertIn },
  ],
};

export const albums = [
  alucard,
  andrewLoehr,
  royden,
  elephantom,
  eightSecondsUpsideDown,
  aSecondTooLate,
  woodward,
  elleAndTheFonts,
  weakendHereavv,
  weakendTornadoDays,
];
