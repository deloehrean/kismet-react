import React from 'react';

import {
  Container,
  Divider,
  FooterStyles as s,
  Typography,
  LinkStyled,
  ThemeToggle,
} from 'src/components';

const Footer = () => {
  return (
    <footer className={s.root}>
      <nav className={s.links}>
        <ul>
          <li>
            <LinkStyled to={'mailto:andrew@kismet-ux.com'}>
              <Typography variant={'caption'}>andrew@kismet-ux.com</Typography>
            </LinkStyled>
          </li>
          <Divider direction={'vertical'} />
          <li>
            <LinkStyled to={'tel:+13133542265'}>
              <Typography variant={'caption'}>(313) 354-2265</Typography>
            </LinkStyled>
          </li>
        </ul>
      </nav>
      <Container>
        <Typography variant={'caption'}>© {new Date().getFullYear()} Kismet</Typography>
      </Container>
      <Container>
        <ThemeToggle />
      </Container>
    </footer>
  );
};

export default Footer;
