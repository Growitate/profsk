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
    <nav className="fixed top-0 w-full z-50 bg-[#102A43]/95 backdrop-blur-xl border-b border-[#1F3D5E]/80 shadow-warm-md transition-all">
      <div className="flex justify-between items-center px-margin-mobile md:px-margin-desktop h-20 max-w-container-max mx-auto">
        {/* Brand */}
        <Link 
          to="/" 
          className="group flex items-center gap-2 sm:gap-2.5 transition-opacity hover:opacity-95 min-w-0"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-[#B28A4A] ring-4 ring-[#B28A4A]/20 transition-transform group-hover:scale-110 shrink-0 inline-block"></span>
          <span className="font-headline-md text-lg sm:text-xl md:text-2xl font-bold text-white tracking-tight truncate">
            Prof. S.K. Mohanty
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-1.5 xl:gap-2">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `relative font-body-lg text-[14.5px] font-medium px-4 py-2 rounded-lg transition-all duration-200 ${
                  isActive
                    ? 'text-white font-semibold bg-white/[0.12] shadow-sm'
                    : 'text-[#D9E2EC] hover:text-white hover:bg-white/[0.06]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.name}</span>
                  {isActive && (
                    <span className="absolute bottom-1 left-4 right-4 h-[2px] bg-[#B28A4A] rounded-full animate-in fade-in duration-300"></span>
                  )}
                </>
              )}
            </NavLink>
          ))}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden text-white p-2.5 rounded-lg hover:bg-white/10 focus:outline-none transition-colors shrink-0"
          aria-label="Toggle menu"
          aria-expanded={mobileMenuOpen}
        >
          <span className="material-symbols-outlined text-2xl select-none">
            {mobileMenuOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#102A43]/98 backdrop-blur-2xl border-b border-[#1F3D5E] px-margin-mobile py-4 flex flex-col gap-1.5 shadow-warm-lg animate-in slide-in-from-top-2 max-h-[calc(100vh-80px)] overflow-y-auto">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `font-body-lg text-[15px] py-3.5 px-4 rounded-lg font-medium transition-all flex items-center justify-between min-h-[44px] ${
                  isActive
                    ? 'text-white font-semibold bg-white/[0.12] border-l-4 border-[#B28A4A]'
                    : 'text-[#D9E2EC] hover:text-white hover:bg-white/[0.06]'
                }`
              }
            >
              <span>{item.name}</span>
              <span className="material-symbols-outlined text-sm opacity-60">arrow_forward_ios</span>
            </NavLink>
          ))}
        </div>
      )}
    </nav>
  );
}
