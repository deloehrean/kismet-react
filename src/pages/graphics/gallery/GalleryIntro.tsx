import { Container, Typography } from 'src/components';
import s from 'src/pages/graphics/gallery/GalleryPage.module.scss';

type GalleryIntroProps = { title: string; children: string };

const GalleryIntro = ({ title, children }: GalleryIntroProps) => (
  <Container gap={1} className={s.intro}>
    <Typography variant={'h4'}>{title}</Typography>
    <Typography variant={'body2'}>{children}</Typography>
  </Container>
);

export default GalleryIntro;
