import React from 'react';
import Footer from '../components/Footer';
import pasniSet from '../assets/hero-image.jpg';
import './SubPages.css';

export default function GalleryPage() {
  return (
    <>
      <div className="subpage">
        <header className="subpage__header">
          <p className="subpage__eyebrow">A glimpse of the celebration</p>
          <h1>Our Gallery</h1>
          <p>Traditional details and thoughtful Pasni setups, prepared with care.</p>
        </header>
        <section className="gallery-page__grid" aria-label="Pasni rental gallery">
          <figure className="gallery-page__item">
            <img src={pasniSet} alt="Burgundy velvet traditional Pasni seating set with brass pieces" />
            <figcaption>Traditional Pasni set</figcaption>
          </figure>
        </section>
        <p className="gallery-page__note">
          Follow <a href="https://instagram.com/sarazpasnirental" target="_blank" rel="noopener noreferrer">@sarazpasnirental</a> to see more of our setups.
        </p>
      </div>
      <Footer />
    </>
  );
}
