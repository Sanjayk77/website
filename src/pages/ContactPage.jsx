import React from 'react';
import Footer from '../components/Footer';
import './SubPages.css';

export default function ContactPage() {
  return (
    <>
      <div className="subpage">
        <header className="subpage__header">
          <p className="subpage__eyebrow">Your date is special</p>
          <h1>Let’s plan your Pasni</h1>
          <p>Get in touch to ask about availability, packages, or individual items.</p>
        </header>
        <section className="contact-page" aria-label="Contact Saraz Pasni Rental">
          <a
            className="contact-page__card"
            href="https://wa.me/61404294948"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="contact-page__label contact-page__label--whatsapp">
              <svg viewBox="0 0 32 32" aria-hidden="true">
                <path
                  d="M16 2.5a13.3 13.3 0 0 0-11.4 20.2L3 29l6.5-1.7A13.5 13.5 0 1 0 16 2.5Z"
                  fill="#25D366"
                />
                <path
                  d="M12.1 9.5c-.4-.8-.8-.8-1.2-.8h-1c-.4 0-.9.2-1.3.7-.5.5-1.7 1.7-1.7 4.1s1.8 4.8 2 5.1c.3.3 3.5 5.6 8.6 7.6 4.2 1.7 5.1 1.4 6 .8.9-.5 1.5-2.2 1.7-3 .2-.8.2-1.4-.1-1.6-.3-.3-.6-.4-1.2-.7l-3.5-1.7c-.5-.2-.9-.4-1.2.4-.4.8-1.4 1.7-1.7 2.1-.3.4-.6.5-1.1.2-.5-.2-2.1-.8-4-2.5-1.5-1.3-2.5-3-2.8-3.5-.3-.5 0-.8.2-1 .2-.2.5-.6.8-.9.3-.3.4-.5.5-.8.2-.3.1-.6 0-.9l-1.7-4Z"
                  fill="#fff"
                />
              </svg>
              Message us
            </span>
            <span className="contact-page__value">0404 294 948</span>
            <span className="contact-page__detail">Chat with us about your celebration.</span>
          </a>
          <a
            className="contact-page__card"
            href="https://www.facebook.com/Sarahzdecor"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="contact-page__label">Facebook</span>
            <span className="contact-page__value">Saraz Rental</span>
            <span className="contact-page__detail">Visit our Facebook page and send us a message.</span>
          </a>
          <a
            className="contact-page__card"
            href="https://www.instagram.com/sarazrental/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="contact-page__label">Instagram</span>
            <span className="contact-page__value">@sarazrental</span>
            <span className="contact-page__detail">See our latest setups and send a message.</span>
          </a>
        </section>
        <p className="contact-page__location">Serving families across Melbourne, Australia.</p>
      </div>
      <Footer />
    </>
  );
}
