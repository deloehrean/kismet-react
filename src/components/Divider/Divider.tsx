import { FC } from 'react';

import clsx from 'clsx';

import { DividerStyles as s } from 'src/components';

interface DividerProps {
  direction?: 'horizontal' | 'vertical';
  spacing?: boolean;
}

const Divider: FC<DividerProps> = ({ direction = 'horizontal', spacing = false }) => {
  return <hr className={clsx(s.root, s[direction], spacing && s.spacing)} data-motion={'rule'} />;
};

export default Divider;
