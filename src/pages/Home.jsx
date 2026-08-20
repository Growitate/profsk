import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="flex-grow pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center px-margin-mobile md:px-margin-desktop py-20 overflow-hidden border-b border-outline-variant/20">
        {/* Background Overlay */}
        <div 
          className="absolute inset-0 opacity-15 pointer-events-none bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1920&auto=format&fit=crop')`
          }}
        />
        <div className="max-w-container-max mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-gutter relative z-10">
          <div className="md:col-span-10 lg:col-span-8">
            <span className="font-label-sm text-label-sm text-primary uppercase tracking-widest block mb-4">
              Nalanda University • Evenautic Consulting
            </span>
            <h1 className="font-display-lg text-4xl md:text-display-lg text-on-surface mb-stack-lg leading-tight">
              Professor S. K. Mohanty <br />
              <span className="text-primary opacity-90 font-headline-lg text-2xl md:text-headline-lg block mt-2">
                International Trade Economist &amp; Policy Scholar
              </span>
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-stack-lg max-w-3xl leading-relaxed">
              Professor at Nalanda University and Honorary Chairman &amp; Strategic Advisor at Evenautic Consulting, with several decades of research and policy engagement across international trade, WTO frameworks, and the Blue Economy.
            </p>
            <div className="flex flex-wrap gap-4 items-center">
              <Link
                to="/research"
                className="inline-flex items-center gap-2 bg-[#F5F5F7] text-primary-container px-8 py-4 rounded font-label-sm text-label-sm hover:bg-white transition-all uppercase tracking-wider font-semibold shadow-lg hover:shadow-primary/10"
              >
                Explore Research &amp; Publications
                <span className="material-symbols-outlined text-lg">arrow_forward</span>
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 border border-outline-variant text-on-surface px-8 py-4 rounded font-label-sm text-label-sm hover:bg-white/5 transition-all uppercase tracking-wider font-semibold"
              >
                View Biography
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Specializations Bento Grid */}
      <section className="px-margin-mobile md:px-margin-desktop py-section-gap bg-surface-container-low/50">
        <div className="max-w-container-max mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter mb-stack-lg items-end">
            <div className="md:col-span-4">
              <span className="font-label-sm text-label-sm text-primary uppercase tracking-widest block mb-2">Core Focus</span>
              <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">
                Core Specializations
              </h2>
            </div>
            <div className="md:col-span-8">
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl">
                Combining quantitative trade modeling with strategic policy advisories to address critical global economic challenges.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
            {/* Card 1 */}
            <div className="glass-panel p-stack-lg rounded-lg transition-all duration-300 hover:border-primary/50 flex flex-col justify-between">
              <div>
                <span className="material-symbols-outlined text-primary mb-stack-md text-4xl">public</span>
                <h3 className="font-headline-md text-xl md:text-headline-md text-on-surface mb-stack-sm font-semibold">
                  International Trade
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                  Extensive analysis of global trade dynamics, policy frameworks, and economic impact across emerging markets.
                </p>
              </div>
              <Link to="/research" className="inline-flex items-center text-primary font-label-sm text-label-sm mt-6 hover:underline gap-1">
                Read Papers <span className="material-symbols-outlined text-sm">chevron_right</span>
              </Link>
            </div>

            {/* Card 2 */}
            <div className="glass-panel p-stack-lg rounded-lg transition-all duration-300 hover:border-primary/50 flex flex-col justify-between">
              <div>
                <span className="material-symbols-outlined text-primary mb-stack-md text-4xl">water</span>
                <h3 className="font-headline-md text-xl md:text-headline-md text-on-surface mb-stack-sm font-semibold">
                  Blue Economy
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                  Pioneering research on sustainable ocean resource utilization and coastal economic development strategies.
                </p>
              </div>
              <Link to="/research" className="inline-flex items-center text-primary font-label-sm text-label-sm mt-6 hover:underline gap-1">
                Read Papers <span className="material-symbols-outlined text-sm">chevron_right</span>
              </Link>
            </div>

            {/* Card 3 */}
            <div className="glass-panel p-stack-lg rounded-lg transition-all duration-300 hover:border-primary/50 flex flex-col justify-between">
              <div>
                <span className="material-symbols-outlined text-primary mb-stack-md text-4xl">handshake</span>
                <h3 className="font-headline-md text-xl md:text-headline-md text-on-surface mb-stack-sm font-semibold">
                  Global South
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                  Advancing cooperation paradigms and strategic economic alliances among developing nations.
                </p>
              </div>
              <Link to="/talks-media" className="inline-flex items-center text-primary font-label-sm text-label-sm mt-6 hover:underline gap-1">
                View Policy Impact <span className="material-symbols-outlined text-sm">chevron_right</span>
              </Link>
            </div>

            {/* Card 4 */}
            <div className="glass-panel p-stack-lg rounded-lg transition-all duration-300 hover:border-primary/50 flex flex-col justify-between">
              <div>
                <span className="material-symbols-outlined text-primary mb-stack-md text-4xl">factory</span>
                <h3 className="font-headline-md text-xl md:text-headline-md text-on-surface mb-stack-sm font-semibold">
                  Industrial Policy
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                  Advising on robust industrial frameworks that stimulate domestic growth and global competitiveness.
                </p>
              </div>
              <Link to="/talks-media" className="inline-flex items-center text-primary font-label-sm text-label-sm mt-6 hover:underline gap-1">
                View Engagements <span className="material-symbols-outlined text-sm">chevron_right</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Decades of Impact Section */}
      <section className="px-margin-mobile md:px-margin-desktop py-section-gap">
        <div className="max-w-container-max mx-auto grid grid-cols-1 md:grid-cols-12 gap-gutter items-center">
          <div className="md:col-span-5">
            <div className="aspect-[4/5] rounded-lg bg-surface-container-highest relative overflow-hidden glass-panel group">
              <img
                className="w-full h-full object-cover mix-blend-luminosity opacity-85 group-hover:scale-105 transition-transform duration-700"
                alt="Institutional architecture depicting strategic strength and academic leadership"
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <span className="font-label-sm text-label-sm text-primary uppercase">Institutional Advisory</span>
                <p className="font-headline-md text-lg text-white font-semibold mt-1">Bridging Theory & Governance</p>
              </div>
            </div>
          </div>
          <div className="md:col-span-1 hidden md:block"></div>
          <div className="md:col-span-6">
            <span className="font-label-sm text-label-sm text-primary uppercase tracking-widest block mb-3">Career Vision</span>
            <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-stack-lg leading-tight">
              Decades of Impact at the Intersection of Research &amp; Policy
            </h2>
            <div className="space-y-stack-md font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
              <p>
                Professor Mohanty’s career is defined by the rigorous pursuit of economic truth applied directly to global policy frameworks. His work bridges the gap between academic theory and actionable governance.
              </p>
              <p>
                Having advised major governmental bodies and international organizations, his insights have been instrumental in shaping trade negotiations, particularly within the context of the WTO and emerging economic blocs.
              </p>
              <p>
                His unique proposition lies in translating complex econometric data into strategic narratives that empower nations, particularly in the Global South, to navigate complex international trade landscapes.
              </p>
            </div>
            <div className="mt-8">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-primary font-label-sm text-label-sm uppercase tracking-wider hover:underline font-semibold"
              >
                Read Full Biography &amp; Academic Timeline
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Consultation Banner */}
      <section className="px-margin-mobile md:px-margin-desktop py-stack-lg border-y border-outline-variant bg-surface-container-lowest">
        <div className="max-w-container-max mx-auto flex flex-col md:flex-row justify-between items-center gap-stack-md">
          <div className="flex items-center gap-stack-md">
            <span className="material-symbols-outlined text-primary text-4xl">forum</span>
            <div>
              <h3 className="font-headline-md text-2xl text-on-surface font-semibold">Available for Strategic Consultation</h3>
              <p className="font-body-md text-on-surface-variant text-sm mt-1">Advising governments, institutions, and multilateral organizations.</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-stack-md">
            <div className="flex flex-col text-right hidden sm:block">
              <span className="font-label-sm text-xs text-on-surface-variant uppercase tracking-widest">Direct Contact</span>
              <a href="tel:9650562574" className="font-body-lg text-body-lg text-primary font-semibold hover:underline">
                9650562574
              </a>
            </div>
            <Link
              to="/contact"
              className="bg-[#F5F5F7] text-primary-container px-6 py-3 rounded font-label-sm text-label-sm hover:bg-white transition-all uppercase font-semibold tracking-wider"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
