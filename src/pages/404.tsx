import { Column, Container, LinkStyled, PageHeading, Typography } from 'src/components';

function FourOhFourPage() {
  return (
    <Column gap={4}>
      <PageHeading title={'404'} subtitle={'Page not found'} divider />
      <Container gap={2}>
        <Typography variant={'body1'}>
          Well... that page doesn&apos;t exist. It may have moved, or the link may have a typo in it
          (it happens to the best of us). Everything else is right where it should be, so head back
          home and try again.
        </Typography>
        <LinkStyled to={'/'}>Back to home &rarr;</LinkStyled>
      </Container>
    </Column>
  );
}

export default FourOhFourPage;
