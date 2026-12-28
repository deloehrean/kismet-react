import { RouteObject } from 'react-router-dom';

export type PageColor = 'olive' | 'dusk' | 'rust' | 'plum';

export type RoutePathDefinition = RouteObject & {
  title: string;
  path: string;
  nav?: boolean;
  color?: PageColor;
  children?: RoutePathDefinition[];
};
