import React, { useState } from 'react';

import cn from 'clsx';

import {
  AppbarStyles as s,
  Column,
  Container,
  Divider,
  KismetLogo,
  LockIcon,
  NavMenu,
  Row,
  Typography,
} from 'src/components';
import { Resume } from 'src/components/Resume';
import { ACCESS_PASSWORD, grantAccess } from 'src/lib/access';
import type { PageColor } from 'src/lib/routes/RoutePathDefinition';
import { useIsMobile } from 'src/lib/useMediaQuery';

type AppbarProps = { color: PageColor };

const Appbar = ({ color }: AppbarProps) => {
  const [inputValue, setInputValue] = useState('');
  const [error, setError] = useState('');

  const handleInputChange = ({ target }) => {
    setInputValue(target.value);
    setError(target.value.trim() ? '' : 'This field is required');
  };

  const handleSubmit = event => {
    event.preventDefault();
    if (inputValue === '') {
      setError('Password required');
    } else if (inputValue !== ACCESS_PASSWORD) {
      setError('Password is incorrect');
    } else {
      window.scrollTo({ top: 0 });
      grantAccess();
    }
  };

  const mobile = useIsMobile();

  return (
    <header className={s.root}>
      <div className={s['collage-carousel']} />
      <Column className={s.content}>
        <div className={cn(s.spacer, s[color])}>
          <form className={s['password-bar']} onSubmit={handleSubmit}>
            <label htmlFor={'password-input'} className={s['sr-only']}>
              Password
            </label>
            <div className={s.field}>
              <input
                id={'password-input'}
                aria-autocomplete={'none'}
                type={'text'}
                value={inputValue}
                onChange={handleInputChange}
                name={'password-input'}
              />
              <button type={'submit'} className={s.submit} aria-label={'Submit password'}>
                <LockIcon />
              </button>
            </div>
            {error && <Typography variant={'caption'}>{error}</Typography>}
          </form>
        </div>
        <Row className={s['password-wrap']}>
          <Column className={s.logo}>
            <KismetLogo />
            <Column className={s.login} gap={2}>
              <Divider />
              <Typography
                variant={'overline'}
                color={'primary'}
                align={mobile ? 'center' : 'right'}
              >
                Some client work is shown by invitation.
                <br /> Download my resume and get in touch for the access link.
              </Typography>
            </Column>
          </Column>
          <Container className={s.divider}>
            <Divider direction={mobile ? 'horizontal' : 'vertical'} />
          </Container>
          <Column className={s.resume}>
            <Resume inAppbar />
          </Column>
        </Row>
        <Container align={'end'} justify={'end'} className={s.nav}>
          <NavMenu />
        </Container>
      </Column>
    </header>
  );
};

export default Appbar;
