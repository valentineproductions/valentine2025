'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';

const SIZE_MAX = {
  standard: 778,
  large: 1000,
  xlarge: 1200,
};

const MOBILE_MQ = '(max-width: 575px)';
const TABLET_MQ = '(min-width: 576px) and (max-width: 1023px)';
const ROW_STAGGER = 0.7;

function toCols(value, fallback) {
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? n : fallback;
}

function logoScale(logo) {
  if (!logo?.scaleMode || logo.scaleMode === 'none') return 1;
  const amount = Number(logo?.scaleAmount);
  if (!Number.isFinite(amount) || amount <= 0) return 1;
  if (logo.scaleMode === 'reduce') return 1 / amount;
  if (logo.scaleMode === 'enlarge') return amount;
  return 1;
}

function LegacyLogoSheets({ desktop, mobile, alt }) {
  return (
    <div className="logos-image-container">
      <Image
        src={desktop}
        alt={alt}
        width={1000}
        height={60}
        quality={100}
        className="logos-image desktop-logos"
      />
      <Image
        src={mobile}
        alt={alt}
        width={500}
        height={30}
        quality={100}
        className="logos-image mobile-logos"
      />
    </div>
  );
}

export default function PartnerLogos({
  logos = [],
  colsMobile = 3,
  colsTablet = 4,
  colsDesktop = 5,
  containerSize = 'standard',
  rowGap = 50,
  fallbackDesktop,
  fallbackMobile,
  fallbackAlt = 'Partner logos',
}) {
  const items = (logos || []).filter((logo) => logo?.logoImage?.asset?.url);
  const gridRef = useRef(null);
  const playedRef = useRef(false);

  const mobileCols = toCols(colsMobile, 3);
  const tabletCols = toCols(colsTablet, 4);
  const desktopCols = toCols(colsDesktop, 5);
  const maxWidth = SIZE_MAX[containerSize] || SIZE_MAX.standard;
  const verticalGap = toCols(rowGap, 50);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || items.length === 0) return undefined;

    const cells = grid.querySelectorAll('.partner-logo-cell');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const currentCols = () => {
      if (window.matchMedia(MOBILE_MQ).matches) return mobileCols;
      if (window.matchMedia(TABLET_MQ).matches) return tabletCols;
      return desktopCols;
    };

    const animate = () => {
      if (playedRef.current) return;
      playedRef.current = true;
      if (reduceMotion) {
        gsap.set(cells, { opacity: 1, y: 0 });
        return;
      }
      const cols = currentCols();
      cells.forEach((cell, index) => {
        const row = Math.floor(index / cols);
        gsap.to(cell, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: row * ROW_STAGGER,
          ease: 'power2.out',
        });
      });
    };

    gsap.set(cells, { opacity: reduceMotion ? 1 : 0, y: reduceMotion ? 0 : 20 });

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          animate();
          observer.disconnect();
        }
      },
      { root: null, rootMargin: '0px', threshold: 0.25 }
    );

    observer.observe(grid);
    return () => observer.disconnect();
  }, [items.length, mobileCols, tabletCols, desktopCols]);

  if (items.length === 0) {
    if (!fallbackDesktop || !fallbackMobile) return null;
    return <LegacyLogoSheets desktop={fallbackDesktop} mobile={fallbackMobile} alt={fallbackAlt} />;
  }

  return (
    <div
      className="logos-image-container partner-logos-container"
      style={{
        '--logo-cols-mobile': mobileCols,
        '--logo-cols-tablet': tabletCols,
        '--logo-cols-desktop': desktopCols,
        '--logo-container-max': `${maxWidth}px`,
        '--logo-row-gap': `${verticalGap}px`,
      }}
    >
      <div className="partner-logos-grid" ref={gridRef} role="list">
        {items.map((logo, index) => {
          const url = logo.logoImage.asset.url;
          const width = logo.logoImage.asset.metadata?.dimensions?.width || 200;
          const height = logo.logoImage.asset.metadata?.dimensions?.height || 80;
          const alt = String(logo.title || '').trim() || 'Partner logo';
          const scale = logoScale(logo);
          return (
            <div
              className="partner-logo-cell"
              key={logo._key || `${alt}-${index}`}
              role="listitem"
              style={{ '--logo-scale': scale }}
            >
              <Image
                src={url}
                alt={alt}
                width={width}
                height={height}
                quality={100}
                className="partner-logo-image"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
