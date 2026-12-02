'use client';

import styles from './HomeFooter.module.css';

function isEmailAddress(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export default function HomeFooter({ homePageData }) {
  const leftText = (homePageData?.locations || '').trim();
  const email = homePageData?.email;

  if (!leftText && !email) return null;

  return (
    <div className={`${styles.root} ${styles.column}`}>
      {leftText && <div className={styles.left}>{leftText}</div>}
      {email && (
        <div className={styles.right}>
          {isEmailAddress(String(email).trim()) ? (
            <a href={`mailto:${String(email).trim()}`}>{email}</a>
          ) : (
            email
          )}
        </div>
      )}
    </div>
  );
}
