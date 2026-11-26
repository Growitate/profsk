import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Research from './pages/Research';
import TalksMedia from './pages/TalksMedia';
import Contact from './pages/Contact';

// Scroll to top on route navigation
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-background text-on-background">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/research" element={<Research />} />
          <Route path="/talks-media" element={<TalksMedia />} />
          <Route path="/contact" element={<Contact />} />
          {/* Aliases & Fallbacks */}
          <Route path="/publications" element={<Navigate to="/research" replace />} />
          <Route path="/publication" element={<Navigate to="/research" replace />} />
          <Route path="/talks" element={<Navigate to="/talks-media" replace />} />
          <Route path="/media" element={<Navigate to="/talks-media" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}
