import React from 'react';
import Footer from '../components/Footer';
import whatsappIcon from '../assets/whatsapp.png';
import facebookIcon from '../assets/facebook.png';
import instagramIcon from '../assets/instagram.png';
import tiktokIcon from '../assets/tiktok.png';
import './SubPages.css';

const SOCIAL_LINKS = [
  {
    name: 'WhatsApp',
    href: 'https://wa.me/61404294948',
    ariaLabel: 'Chat with Saraz Rental on WhatsApp at 0404 294 948',
    icon: whatsappIcon,
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/Sarahzdecor',
    ariaLabel: 'Visit Saraz Rental on Facebook',
    icon: facebookIcon,
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/sarazrental/',
    ariaLabel: 'Visit @sarazrental on Instagram',
    icon: instagramIcon,
  },
  {
    name: 'TikTok',
    href: 'https://www.tiktok.com/@sarazrental?_r=1&_t=ZS-9BE5vu2SgMu',
    ariaLabel: 'Visit @sarazrental on TikTok',
    icon: tiktokIcon,
  },
];

export default function ContactPage() {
  return (
    <>
      <div className="subpage">
        <header className="subpage__header">
          <p className="subpage__eyebrow">Your date is special</p>
          <h1>Let’s plan your Pasni</h1>
          <p>Get in touch to ask about availability, packages, or individual items.</p>
        </header>
        <section className="contact-social" aria-labelledby="contact-social-heading">
          <h2 className="contact-social__heading" id="contact-social-heading">Connect with us on</h2>
          <nav className="contact-social__links" aria-label="Connect with Saraz Rental">
            {SOCIAL_LINKS.map(({ name, href, ariaLabel, icon }) => (
              <a
                className={`contact-social__link contact-social__link--${name.toLowerCase()}`}
                href={href}
                key={name}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={ariaLabel}
              >
                <span className="contact-social__icon">
                  <img src={icon} alt="" />
                </span>
                <span>{name}</span>
              </a>
            ))}
          </nav>
        </section>
        <p className="contact-page__location">Serving families across Melbourne, Australia.</p>
      </div>
      <Footer />
    </>
  );
}
