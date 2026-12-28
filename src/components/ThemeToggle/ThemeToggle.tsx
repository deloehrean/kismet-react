import { useEffect, useState } from 'react';

import { Container, Row, ThemeToggleStyles as s } from 'src/components';
import { useMediaQuery } from 'src/lib/useMediaQuery';

const ThemeToggle = () => {
  const [isDarkChecked, setIsDarkChecked] = useState(true);
  const [isUseSystem, setIsUseSystem] = useState(false);
  const isSystemDark = useMediaQuery('(prefers-color-scheme: dark)');
  const isDark = isUseSystem ? isSystemDark : isDarkChecked;

  useEffect(() => {
    document.documentElement.dataset.theme = isDark ? 'dark-theme' : '';
  }, [isDark]);

  return (
    <Container className={s.root}>
      <Row gap={3}>
        <label htmlFor="dark-mode">
          Dark Mode?
          <input
            id="dark-mode"
            type="checkbox"
            checked={!isUseSystem && isDarkChecked}
            disabled={isUseSystem}
            onChange={({ target }) => setIsDarkChecked(target.checked)}
          />
        </label>
        <label htmlFor="system-dark">
          Use System?
          <input
            id="system-dark"
            type="checkbox"
            checked={isUseSystem}
            onChange={({ target }) => setIsUseSystem(target.checked)}
          />
        </label>
      </Row>
    </Container>
  );
};

export default ThemeToggle;
