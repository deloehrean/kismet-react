import { Column, NavMenuStyles as s } from 'src/components';
import { routes } from 'src/lib/routes/routes';

import NavTab from './NavTab';

const NavMenu = () => (
  <Column el={'nav'}>
    <ul className={s.root}>
      {routes
        .filter(route => route.nav)
        .map(({ path, title, color }) => (
          <NavTab key={path} to={path} title={title} color={color} />
        ))}
    </ul>
  </Column>
);

export default NavMenu;
