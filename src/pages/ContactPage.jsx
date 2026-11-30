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
    href: 'https://www.instagram.com/sarazpasni_rental',
    ariaLabel: 'Visit @sarazpasni_rental on Instagram',
    icon: instagramIcon,
  },
  {
    name: 'TikTok',
    href: 'https://www.tiktok.com/@sarazrental?_r=1&_t=ZS-9BE5vu2SgMu',
    ariaLabel: 'Visit @sarazrental on TikTok',
    icon: tiktokIcon,
  },
];

function handleEnquirySubmit(event) {
  event.preventDefault();

  const formData = new FormData(event.currentTarget);
  const email = formData.get('email');
  const details = formData.get('details');
  const message = [
    'Pasni Rental Enquiry',
    `Name: ${formData.get('name')}`,
    `Email: ${email || 'Not provided'}`,
    `Phone: ${formData.get('phone')}`,
    `Event date: ${formData.get('eventDate')}`,
    `Interested in: ${formData.get('interest')}`,
    `Celebration details: ${details || 'Not provided'}`,
  ].join('\n');

  window.open(
    `https://wa.me/61404294948?text=${encodeURIComponent(message)}`,
    '_blank',
    'noopener,noreferrer',
  );
}

export default function ContactPage() {
  return (
    <>
      <div className="subpage">
        <header className="subpage__header" data-scroll-reveal>
          <p className="subpage__eyebrow">Your date is special</p>
          <h1>Let’s plan your Pasni</h1>
          <p>Get in touch to ask about availability, packages, or individual items.</p>
        </header>
        <section className="contact-enquiry" aria-labelledby="contact-enquiry-heading" data-scroll-reveal>
          <h2 className="contact-enquiry__heading" id="contact-enquiry-heading">
            Send an enquiry
          </h2>
          <form className="contact-enquiry__form" onSubmit={handleEnquirySubmit}>
            <div className="contact-enquiry__field">
              <label htmlFor="enquiry-name">Your name</label>
              <input
                autoComplete="name"
                id="enquiry-name"
                name="name"
                placeholder="Full name"
                required
              />
            </div>
            <div className="contact-enquiry__field">
              <label htmlFor="enquiry-email">Email</label>
              <input
                autoComplete="email"
                id="enquiry-email"
                name="email"
                placeholder="you@email.com"
                type="email"
              />
            </div>
            <div className="contact-enquiry__field">
              <label htmlFor="enquiry-phone">Phone</label>
              <input
                autoComplete="tel"
                id="enquiry-phone"
                name="phone"
                placeholder="04xx xxx xxx"
                required
                type="tel"
              />
            </div>
            <div className="contact-enquiry__field">
              <label htmlFor="enquiry-date">Event date</label>
              <input id="enquiry-date" name="eventDate" required type="date" />
            </div>
            <div className="contact-enquiry__field contact-enquiry__field--full">
              <label htmlFor="enquiry-interest">I’m interested in</label>
              <select id="enquiry-interest" name="interest" defaultValue="Not sure yet">
                <option>Not sure yet</option>
                <option>Pasni package</option>
                <option>Backdrop package</option>
                <option>Pasni and backdrop packages</option>
                <option>Individual items or add-ons</option>
              </select>
            </div>
            <div className="contact-enquiry__field contact-enquiry__field--full">
              <label htmlFor="enquiry-details">Tell us about your celebration</label>
              <textarea
                id="enquiry-details"
                name="details"
                placeholder="Date, location, and anything you’d like us to know..."
                rows="5"
              />
            </div>
            <div className="contact-enquiry__submit-wrap">
              <button className="contact-enquiry__submit" type="submit">
                Send enquiry
              </button>
              <p className="contact-enquiry__note">
                This opens WhatsApp with your enquiry ready to send.
              </p>
            </div>
          </form>
        </section>
        <section className="contact-social" aria-labelledby="contact-social-heading" data-scroll-reveal>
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
        <p className="contact-page__location" data-scroll-reveal>
          Serving families across Melbourne, Australia.
        </p>
      </div>
      <Footer />
    </>
  );
}
