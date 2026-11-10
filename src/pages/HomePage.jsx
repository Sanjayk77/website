import React from 'react';
import Hero from '../components/Hero';
import Footer from '../components/Footer';
import FeaturesSection from '../components/FeaturesSection';
import TraditionSection from '../components/TraditionSection';

export default function HomePage() {
  return (
    <>
      <Hero />
      <TraditionSection />
      <FeaturesSection />
      <Footer />
    </>
  );
}
