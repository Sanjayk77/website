import React from 'react';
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

  return (
    <div className="app">
      <Navbar />
      <main>
        <Page />
      </main>
    </div>
  );
}
