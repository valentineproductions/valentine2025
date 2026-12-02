'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './LocationsAndEmail.module.css';

function isEmailAddress(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export default function LocationsAndEmail({ locations, email }) {
  const hasLocations = locations?.trim();
  const hasEmail = email?.trim();
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      {
        threshold: 0.08,
        /* Top inset: mark “out of view” slightly sooner when scrolling back up */
        rootMargin: '-28px 0px 0px 0px',
      }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (!hasLocations && !hasEmail) return null;

  return (
    <div
      ref={ref}
      className={`${styles.root} ${isVisible ? styles.visible : ''}`}
      data-locations-email
    >
      {hasLocations && (
        <div className={styles.locationsCodes}>
          <p>{locations.trim()}</p>
        </div>
      )}
      {hasEmail && (
        <div className={styles.email}>
          {isEmailAddress(email.trim()) ? (
            <a href={`mailto:${email.trim()}`}>{email.trim()}</a>
          ) : (
            email.trim()
          )}
        </div>
      )}
    </div>
  );
}
