'use client';

import styles from './PageFooter.module.css';

export default function PageFooter({ pageNote, clearContact = false }) {
  if (!pageNote) return null;

  return (
    <footer className={`${styles.footer}${clearContact ? ` ${styles.clearContact}` : ''}`}>
      <div className={styles.pageNote}>
        <div className={styles.leftSide}>
          {(pageNote.workTitle || pageNote.workDescription) && (
            <div className={styles.workSection}>
              {pageNote.workTitle && (
                <h2 className={styles.pageNoteTitle}>{pageNote.workTitle}</h2>
              )}
              {pageNote.workDescription && (() => {
                const tokens = (pageNote.workDescription || '')
                  .split(/[,\n/]+/)
                  .map(s => s.trim())
                  .filter(Boolean);
                return (
                  <p className={styles.workInline}>
                    {tokens.length > 0
                      ? tokens.map((t, idx) => (
                          <span key={`${t}-${idx}`} className={styles.centerItem}>
                            {t}
                          </span>
                        ))
                      : pageNote.workDescription}
                  </p>
                );
              })()}
            </div>
          )}
        </div>
        <div className={styles.centerSide}>
          {Array.isArray(pageNote.connectLinks) && pageNote.connectLinks.length > 0 && (
            <div className={styles.connectSection}>
              {pageNote.connectTitle && (
                <h2 className={styles.pageNoteTitle}>{pageNote.connectTitle}</h2>
              )}
              <p className={styles.connectInline}>
                {pageNote.connectLinks.map((link, index) => {
                  const isEmail =
                    link.linkUrl &&
                    link.linkUrl.includes('@') &&
                    !link.linkUrl.startsWith('http://') &&
                    !link.linkUrl.startsWith('https://');
                  const href = isEmail ? `mailto:${link.linkUrl}` : link.linkUrl;
                  const target = !isEmail && link.openNewTab ? '_blank' : undefined;
                  const rel = !isEmail && link.openNewTab ? 'noopener noreferrer' : undefined;
                  const key = link._key || `${link.linkUrl || ''}-${link.linkTitle || ''}-${index}`;
                  const isSocial = /instagram\.com|linkedin\.com/i.test(String(link.linkUrl || ''));
                  return (
                    <span key={key} className={styles.contactItem}>
                      <a
                        href={href}
                        className={isSocial ? `${styles.contactLink} ${styles.contactLinkDark}` : styles.contactLink}
                        target={target}
                        rel={rel}
                      >
                        {link.linkTitle}
                      </a>
                    </span>
                  );
                })}
              </p>
            </div>
          )}
        </div>
        {pageNote.copyrightText && (
          <div className={styles.copyRight}>
            <p className={styles.copyRightText}>
              <b>{pageNote.copyrightBrandName}</b> {pageNote.copyrightText} {pageNote.copyrightYear} {pageNote.copyrightBrandName}
            </p>
          </div>
        )}
      </div>
    </footer>
  );
}
