import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-surface-container-lowest w-full py-16 border-t border-outline-variant/30 mt-auto">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        {/* Brand & Copyright */}
        <div className="md:col-span-5">
          <div className="font-headline-md text-headline-md text-on-surface mb-stack-md font-semibold">
            Prof. S.K. Mohanty
          </div>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-md mb-stack-md">
            Professor at Nalanda University & Honorary Chairman & Strategic Advisor at Evenautic Consulting. Specializing in International Trade, WTO, and the Blue Economy.
          </p>
          <p className="font-label-sm text-label-sm text-on-surface-variant/70">
            © {new Date().getFullYear()} Professor S. K. Mohanty. All rights reserved.
          </p>
        </div>

        {/* Focus Areas & Quick Navigation */}
        <div className="md:col-span-7 flex flex-wrap justify-between gap-8 mt-8 md:mt-0">
          <div className="flex flex-col gap-stack-sm">
            <span className="font-label-sm text-label-sm text-primary uppercase tracking-widest mb-2 font-semibold">
              Quick Links
            </span>
            <Link to="/" className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors">
              Home
            </Link>
            <Link to="/about" className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors">
              About & Biography
            </Link>
            <Link to="/research" className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors">
              Research & Publications
            </Link>
            <Link to="/talks-media" className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors">
              Talks & Media
            </Link>
            <Link to="/contact" className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors">
              Contact
            </Link>
          </div>

          <div className="flex flex-col gap-stack-sm">
            <span className="font-label-sm text-label-sm text-primary uppercase tracking-widest mb-2 font-semibold">
              Research Specializations
            </span>
            <span className="font-body-md text-body-md text-on-surface-variant">International Trade & WTO</span>
            <span className="font-body-md text-body-md text-on-surface-variant">Maritime & Blue Economy</span>
            <span className="font-body-md text-body-md text-on-surface-variant">Global South Cooperation</span>
            <span className="font-body-md text-body-md text-on-surface-variant">Industrial Value Chains</span>
          </div>

          <div className="flex flex-col gap-stack-sm">
            <span className="font-label-sm text-label-sm text-primary uppercase tracking-widest mb-2 font-semibold">
              Contact & Inquiries
            </span>
            <a href="tel:9650562574" className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors flex items-center gap-2">
              <span className="material-symbols-outlined text-sm">phone</span> 9650562574
            </a>
            <Link to="/contact" className="font-body-md text-body-md text-primary hover:underline underline-offset-4 flex items-center gap-2 mt-2">
              <span className="material-symbols-outlined text-sm">mail</span> Direct Consultation
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
