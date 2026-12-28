import cn from 'clsx';
import { useMatch } from 'react-router-dom';

import { LinkStyled, NavMenuStyles as s, Typography } from 'src/components';
import type { PageColor } from 'src/lib/routes/RoutePathDefinition';

type NavTabProps = { to: string; title: string; color?: PageColor };

const NavTab = ({ to, title, color }: NavTabProps) => {
  const isActive = useMatch({ path: to, end: false });
  const initial = title.charAt(0);

  return (
    <li className={cn(s.tab, color && s[color], isActive && s.active)} data-motion={'tab'}>
      <LinkStyled to={to}>
        <Typography variant={'menuPrimary'}>
          <span className={s.initial} data-initial={initial}>
            {initial}
          </span>
          <span className={s.rest}>
            <span>{title.slice(1)}</span>
          </span>
        </Typography>
      </LinkStyled>
    </li>
  );
};

export default NavTab;
