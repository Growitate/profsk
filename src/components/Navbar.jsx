import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Research & Publications', path: '/research' },
    { name: 'Talks & Media', path: '/talks-media' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-xl border-b border-white/10">
      <div className="flex justify-between items-center px-margin-mobile md:px-margin-desktop h-20 max-w-container-max mx-auto">
        {/* Brand */}
        <Link to="/" className="font-headline-md text-headline-md font-semibold text-on-surface tracking-tight hover:text-primary transition-colors">
          Prof. S.K. Mohanty
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex gap-6 items-center">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `font-label-sm text-label-sm transition-all duration-200 px-3 py-2 rounded ${
                  isActive
                    ? 'text-primary font-semibold border-b-2 border-primary bg-white/5'
                    : 'text-on-surface-variant hover:text-primary hover:bg-white/5'
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
          <Link
            to="/contact"
            className="bg-[#F5F5F7] text-primary-container px-5 py-2 rounded font-label-sm text-label-sm hover:bg-white transition-all ml-2 font-medium"
          >
            Consultation
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden text-on-surface p-2 rounded hover:bg-white/5 focus:outline-none"
          aria-label="Toggle menu"
        >
          <span className="material-symbols-outlined text-2xl">
            {mobileMenuOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-surface-container-high/95 backdrop-blur-2xl border-b border-white/10 px-margin-mobile py-6 flex flex-col gap-4 animate-in slide-in-from-top-2">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `font-label-sm text-label-sm py-2 px-4 rounded transition-all ${
                  isActive
                    ? 'text-primary font-semibold bg-white/10'
                    : 'text-on-surface-variant hover:text-primary hover:bg-white/5'
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
          <Link
            to="/contact"
            className="bg-[#F5F5F7] text-primary-container text-center py-3 rounded font-label-sm text-label-sm font-semibold mt-2"
          >
            Request Consultation
          </Link>
        </div>
      )}
    </nav>
  );
}
