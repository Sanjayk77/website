import React, { useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import './index.css';
import './App.css';
import HomePage from './pages/HomePage';
import PackagesPage from './pages/PackagesPage';
import GalleryPage from './pages/GalleryPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';

const PAGES = {
  '/': HomePage,
  '/packages': PackagesPage,
  '/gallery': GalleryPage,
  '/about': AboutPage,
  '/contact': ContactPage,
};

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  const Page = PAGES[path] || HomePage;
  const mainRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!('IntersectionObserver' in window)) return;

    const revealElements = mainRef.current.querySelectorAll('[data-scroll-reveal]');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('scroll-reveal--visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px',
    });

    revealElements.forEach((element) => {
      element.classList.add('scroll-reveal');
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="app">
      <Navbar />
      <main ref={mainRef}>
        <Page />
      </main>
    </div>
  );
}
