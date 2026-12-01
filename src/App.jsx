import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Seo from './components/Seo.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import Book from './pages/Book.jsx';
import ComingSoon from './pages/ComingSoon.jsx';
import Legal from './pages/Legal.jsx';
import { PRIVACY, TERMS } from './data/legal.js';

export default function App() {
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
  }, [pathname, hash, key]);
  useEffect(() => {
    if (!window.location.hash) window.scrollTo(0, 0);
  }, [pathname]);
  return (
    <>
      <Seo />
      <a className="skip" href="#main">Skip to content</a>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/book" element={<Book />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Legal doc={PRIVACY} />} />
          <Route path="/terms" element={<Legal doc={TERMS} />} />
          <Route path="/services" element={<ComingSoon title="Services" />} />
          <Route path="/partners" element={<ComingSoon title="Partners" />} />
          <Route path="/careers" element={<ComingSoon title="Careers" />} />
          <Route path="*" element={<ComingSoon title="Page not found" line="Nothing lives at this address." />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
