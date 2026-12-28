import React, { FC } from 'react';

import cn from 'clsx';

import { ContainerStyles as s } from 'src/components';

interface ContainerProps {
  className?: string;
  children?: React.ReactNode;
  align?: 'center' | 'end';
  justify?: 'center' | 'end';
  full?: boolean;
  gap?: number;
  motion?: string;
  isScene?: boolean;
}

const Container: FC<ContainerProps> = ({
  children,
  className,
  align,
  justify,
  full = false,
  gap = 0,
  motion,
  isScene,
}) => (
  <div
    className={cn(
      className,
      s.root,
      align && s[`align-${align}`],
      justify && s[`justify-${justify}`],
      full && s.full,
      gap && s[`gap-${gap}`],
    )}
    data-motion={motion}
    data-scene={isScene}
  >
    {children}
  </div>
);

export default Container;
