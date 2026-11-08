import React, { useEffect, useRef, useState } from 'react';
import './Footer.css';

const EXPLORE_LINKS = [
  { label: 'Home',     href: '/' },
  { label: 'Packages', href: '/packages' },
  { label: 'Gallery',  href: '/gallery' },
  { label: 'About',    href: '/about' },
  { label: 'Contact',  href: '/contact' },
];

export default function Footer() {
  const [shareOpen, setShareOpen] = useState(false);
  const [shareMessage, setShareMessage] = useState('');
  const shareDialog = useRef(null);
  const shareUrl = `${window.location.origin}/`;
  const shareText = `Take a look at Saraz Pasni Rental: ${shareUrl}`;

  useEffect(() => {
    const dialog = shareDialog.current;
    if (!dialog) return;

    if (shareOpen && !dialog.open) {
      dialog.showModal();
    } else if (!shareOpen && dialog.open) {
      dialog.close();
    }
  }, [shareOpen]);

  async function copyWebsiteLink() {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setShareMessage('Website link copied. Share it with a friend!');
    } catch {
      setShareMessage('Could not copy the link. Please try another sharing option.');
    }
  }

  async function shareWithDevice() {
    try {
      await navigator.share({
        title: 'Saraz Pasni Rental',
        text: 'Take a look at Saraz Pasni Rental.',
        url: shareUrl,
      });
      setShareOpen(false);
    } catch (error) {
      if (error.name !== 'AbortError') {
        setShareMessage('Unable to open the device share menu. Please choose another option.');
      }
    }
  }

  return (
    <footer className="footer">
      <div className="footer__inner">

        {/* ── Column 1: Brand ── */}
        <div className="footer__brand">
          <a href="/" className="footer__logo" aria-label="Saraz Pasni Rental Home">
            <div className="footer__logo-icon" aria-hidden="true">
              <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="20" cy="20" r="20" fill="rgba(255,255,255,0.15)"/>
                <circle cx="20" cy="20" r="6" fill="rgba(255,255,255,0.9)" opacity="0.9"/>
                <ellipse cx="20" cy="11" rx="2.5" ry="5" fill="rgba(255,255,255,0.7)" opacity="0.7"/>
                <ellipse cx="20" cy="29" rx="2.5" ry="5" fill="rgba(255,255,255,0.7)" opacity="0.7"/>
                <ellipse cx="11" cy="20" rx="5" ry="2.5" fill="rgba(255,255,255,0.7)" opacity="0.7"/>
                <ellipse cx="29" cy="20" rx="5" ry="2.5" fill="rgba(255,255,255,0.7)" opacity="0.7"/>
                <ellipse cx="14" cy="14" rx="2" ry="4.5" fill="rgba(255,255,255,0.5)" opacity="0.5"
                  transform="rotate(-45 14 14)"/>
                <ellipse cx="26" cy="26" rx="2" ry="4.5" fill="rgba(255,255,255,0.5)" opacity="0.5"
                  transform="rotate(-45 26 26)"/>
                <ellipse cx="26" cy="14" rx="2" ry="4.5" fill="rgba(255,255,255,0.5)" opacity="0.5"
                  transform="rotate(45 26 14)"/>
                <ellipse cx="14" cy="26" rx="2" ry="4.5" fill="rgba(255,255,255,0.5)" opacity="0.5"
                  transform="rotate(45 14 26)"/>
                <circle cx="20" cy="20" r="3" fill="#C4832A"/>
              </svg>
            </div>
            <div className="footer__logo-text">
              <span className="footer__logo-name">Saraz</span>
              <span className="footer__logo-tagline">PASNI RENTAL</span>
            </div>
          </a>

          <p className="footer__desc">
            Beautiful, authentic and affordable Pasni sets with elegant
            backdrop decorations, available across Melbourne.
          </p>

          <p className="footer__tagline">TRADITION · CULTURE · LOVE</p>
          <button
            className="footer__share-button"
            type="button"
            onClick={() => {
              setShareMessage('');
              setShareOpen(true);
            }}
          >
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M12.5 3.5h4v4M16.5 3.5l-7 7" />
              <path d="M9 5H5.5A1.5 1.5 0 0 0 4 6.5v8A1.5 1.5 0 0 0 5.5 16h8a1.5 1.5 0 0 0 1.5-1.5V11" />
            </svg>
            Refer to a friend
          </button>
          {shareMessage && <p className="footer__share-message" role="status">{shareMessage}</p>}
          <dialog
            className="share-dialog"
            ref={shareDialog}
            aria-labelledby="share-dialog-title"
            onClose={() => setShareOpen(false)}
            onClick={(event) => {
              if (event.target === event.currentTarget) setShareOpen(false);
            }}
          >
            <div className="share-dialog__content">
              <button
                className="share-dialog__close"
                type="button"
                aria-label="Close sharing options"
                onClick={() => setShareOpen(false)}
              >
                ×
              </button>
              <p className="share-dialog__eyebrow">Spread the joy</p>
              <h2 id="share-dialog-title">Share with a friend</h2>
              <p className="share-dialog__description">Choose how you’d like to share Saraz Pasni Rental.</p>
              <div className="share-dialog__options">
                <a
                  className="share-option"
                  href={`https://wa.me/?text=${encodeURIComponent(shareText)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setShareOpen(false)}
                >
                  <span className="share-option__icon share-option__icon--whatsapp" aria-hidden="true">W</span>
                  WhatsApp
                </a>
                <a
                  className="share-option"
                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setShareOpen(false)}
                >
                  <span className="share-option__icon share-option__icon--facebook" aria-hidden="true">f</span>
                  Facebook
                </a>
                <a
                  className="share-option"
                  href={`mailto:?subject=${encodeURIComponent('Saraz Pasni Rental')}&body=${encodeURIComponent(shareText)}`}
                  onClick={() => setShareOpen(false)}
                >
                  <span className="share-option__icon share-option__icon--email" aria-hidden="true">@</span>
                  Email
                </a>
                <button className="share-option" type="button" onClick={copyWebsiteLink}>
                  <span className="share-option__icon share-option__icon--copy" aria-hidden="true">↗</span>
                  Copy link
                </button>
                {typeof navigator.share === 'function' && (
                  <button className="share-option share-option--device" type="button" onClick={shareWithDevice}>
                    <span className="share-option__icon share-option__icon--device" aria-hidden="true">•••</span>
                    More options
                  </button>
                )}
              </div>
              {shareMessage && <p className="share-dialog__message" role="status">{shareMessage}</p>}
            </div>
          </dialog>
        </div>

        {/* ── Column 2: Explore Links ── */}
        <nav className="footer__nav" aria-label="Footer navigation">
          <h3 className="footer__nav-title">EXPLORE</h3>
          <ul className="footer__nav-list">
            {EXPLORE_LINKS.map(({ label, href }) => (
              <li key={label}>
                <a href={href} className="footer__nav-link">{label}</a>
              </li>
            ))}
          </ul>
        </nav>

        {/* ── Column 3: Contact ── */}
        <div className="footer__contact">
          <h3 className="footer__nav-title">CONTACT</h3>
          <ul className="footer__contact-list">
            <li>
              <a href="tel:0404294948" className="footer__contact-link">
                0404 294 948
              </a>
            </li>
            <li>
              <a
                href="https://www.instagram.com/sarazrental/"
                target="_blank"
                rel="noopener noreferrer"
                className="footer__contact-link"
              >
                @sarazrental
              </a>
            </li>
            <li>
              <a
                href="https://maps.app.goo.gl/MNK9DCka4Q74Gwer7?g_st=ic"
                target="_blank"
                rel="noopener noreferrer"
                className="footer__contact-link"
              >
                Melbourne, Australia
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* ── Bottom Bar ── */}
      <div className="footer__bottom">
        <p className="footer__copyright">
          © 2026 Saraz Pasni Rental. Made with respect for tradition.
        </p>
      </div>
    </footer>
  );
}
