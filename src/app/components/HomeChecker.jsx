'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { useAppContext } from './AppContext';
import {
  OFF_HOME_THEME_COLOR,
  homeUndertoneOverlay,
  resolveHomeUndertone,
} from '../lib/homeUndertone';

function setThemeColor(color) {
  let meta = document.querySelector('meta[name="theme-color"]');
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute('name', 'theme-color');
    document.head.appendChild(meta);
  }
  meta.setAttribute('content', color);
}

const HomeChecker = () => {
  const pathname = usePathname();
  const { allData } = useAppContext();
  const homeUndertone = resolveHomeUndertone(allData?.homepage?.homeUndertone);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    if (pathname === '/') {
      document.body.classList.add('homeBody');
      document.body.style.setProperty('--home-undertone', homeUndertone);
      document.body.style.setProperty(
        '--home-undertone-overlay',
        homeUndertoneOverlay(homeUndertone)
      );
      setThemeColor(homeUndertone);
    } else {
      document.body.classList.remove('homeBody');
      document.body.style.removeProperty('--home-undertone');
      document.body.style.removeProperty('--home-undertone-overlay');
      setThemeColor(OFF_HOME_THEME_COLOR);
    }

    return () => {
      document.body.classList.remove('homeBody');
      document.body.style.removeProperty('--home-undertone');
      document.body.style.removeProperty('--home-undertone-overlay');
    };
  }, [pathname, homeUndertone]);

  return null;
};

export default HomeChecker;
