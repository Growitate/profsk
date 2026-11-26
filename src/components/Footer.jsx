import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-[#102A43] text-white w-full py-16 border-t border-[#1F3D5E] mt-auto">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        {/* Scholar Info */}
        <div className="md:col-span-6">
          <Link 
            to="/" 
            className="font-headline-md text-2xl md:text-headline-md text-white mb-2 font-bold tracking-tight inline-flex items-center gap-2 hover:text-[#B28A4A] transition-colors"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-[#B28A4A] inline-block"></span>
            Professor S. K. Mohanty
          </Link>
          <p className="font-body-md text-sm md:text-base text-[#B28A4A] font-semibold mb-3">
            International Trade Economist &amp; Policy Scholar
          </p>
          <div className="space-y-1 font-body-md text-sm text-[#D9E2EC] mb-6">
            <p>Professor, Nalanda University</p>
            <p>Honorary Chairman &amp; Strategic Advisor, Evenautic Consulting</p>
          </div>
          <p className="font-label-sm text-xs text-[#9FB3C8]">
            © {new Date().getFullYear()} Professor S. K. Mohanty. All rights reserved.
          </p>
        </div>

        {/* Navigation Links */}
        <div className="md:col-span-6 flex flex-col md:items-end justify-between mt-8 md:mt-0">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 md:gap-x-4 text-xs sm:text-sm font-body-lg">
            <Link to="/" className="text-[#D9E2EC] hover:text-white transition-colors py-1">
              Home
            </Link>
            <span className="text-[#243B53] hidden sm:inline">•</span>
            <Link to="/about" className="text-[#D9E2EC] hover:text-white transition-colors py-1">
              About
            </Link>
            <span className="text-[#243B53] hidden sm:inline">•</span>
            <Link to="/research" className="text-[#D9E2EC] hover:text-white transition-colors py-1">
              Research &amp; Publications
            </Link>
            <span className="text-[#243B53] hidden sm:inline">•</span>
            <Link to="/talks-media" className="text-[#D9E2EC] hover:text-white transition-colors py-1">
              Talks &amp; Media
            </Link>
            <span className="text-[#243B53] hidden sm:inline">•</span>
            <Link to="/contact" className="text-[#D9E2EC] hover:text-white transition-colors py-1">
              Contact
            </Link>
          </div>

          <div className="mt-8 md:mt-0 text-left md:text-right">
            <span className="font-label-sm text-xs text-[#B28A4A] uppercase tracking-widest block mb-1 font-semibold">
              Academic &amp; Policy Inquiries
            </span>
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 text-sm text-white hover:text-[#B28A4A] transition-colors font-medium min-h-[36px]"
            >
              <span>Direct Academic &amp; Institutional Contact</span>
              <span className="material-symbols-outlined text-base">arrow_forward</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
