import React from 'react';
import { Link } from 'react-router-dom';

export default function About() {
  return (
    <main className="flex-grow pt-28 pb-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full">
      {/* Page Header */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-gutter mb-section-gap border-b border-outline-variant/30 pb-12">
        <div className="md:col-span-10 lg:col-span-8 flex flex-col justify-center">
          <span className="font-label-sm text-label-sm text-primary uppercase tracking-widest block mb-4">
            Biography & Academic Leadership
          </span>
          <h1 className="font-display-lg text-4xl md:text-display-lg text-on-surface mb-stack-lg leading-tight">
            A Global Perspective on Trade &amp; Economics
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl leading-relaxed">
            Professor S. K. Mohanty is a distinguished economist specializing in international trade, regional economic cooperation, and the Blue Economy. With decades of experience advising governments and intergovernmental organizations, his work bridges the gap between rigorous academic research and actionable global policy.
          </p>
        </div>
      </section>

      {/* Portrait & Narrative */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-gutter mb-section-gap items-start">
        {/* Sticky Portrait Sidebar */}
        <div className="md:col-span-5 lg:col-span-4 sticky top-28">
          <div className="glass-panel p-3 rounded-lg relative overflow-hidden group shadow-2xl">
            <div className="aspect-[3/4] overflow-hidden rounded bg-surface-container-highest">
              <img
                className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
                alt="Prof. S.K. Mohanty Portrait"
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop"
              />
            </div>
            <div className="p-4 bg-surface-container/60 mt-2 rounded">
              <h3 className="font-headline-md text-xl text-on-surface font-semibold">Prof. S. K. Mohanty</h3>
              <p className="font-body-md text-sm text-primary">Senior International Trade Economist</p>
            </div>
          </div>
          <div className="mt-stack-md flex flex-wrap gap-2">
            <span className="font-label-sm text-xs uppercase text-on-surface border border-outline-variant px-3 py-1.5 rounded-full bg-white/5">
              Ph.D. Economics
            </span>
            <span className="font-label-sm text-xs uppercase text-on-surface border border-outline-variant px-3 py-1.5 rounded-full bg-white/5">
              Global Trade Expert
            </span>
            <span className="font-label-sm text-xs uppercase text-on-surface border border-outline-variant px-3 py-1.5 rounded-full bg-white/5">
              Blue Economy Advisor
            </span>
          </div>
        </div>

        {/* Narrative Content */}
        <div className="md:col-span-7 lg:col-span-7 lg:col-start-6 space-y-stack-lg pt-4 md:pt-0">
          <div>
            <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary border-b border-outline-variant pb-stack-sm mb-6">
              The Journey
            </h2>
            <div className="font-body-lg text-body-lg text-on-surface-variant space-y-6 leading-relaxed">
              <p>
                Professor S.K. Mohanty’s illustrious career is marked by a deep commitment to understanding the complexities of international trade and translating that understanding into policies that foster equitable global growth. His academic foundation is rooted in rigorous economic theory, which he has successfully applied to real-world scenarios affecting the Global South.
              </p>
              <p>
                He has been instrumental in shaping dialogues around regional economic cooperation, actively participating in and advising on critical trade negotiations. His expertise is frequently sought by prominent international bodies, reflecting the high regard in which his analytical capabilities are held.
              </p>
            </div>
          </div>

          <div className="pt-6">
            <h3 className="font-headline-md text-2xl md:text-headline-md text-on-surface mb-4 font-semibold text-primary">
              Pioneering the Blue Economy
            </h3>
            <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
              A significant portion of Prof. Mohanty's recent work has focused on the emerging concept of the Blue Economy. He has championed the sustainable use of ocean resources for economic growth, improved livelihoods, and jobs while preserving the health of ocean ecosystems. His research in this area provides vital strategic frameworks for nations looking to sustainably harness their maritime potential.
            </p>
          </div>

          <div className="pt-6">
            <h3 className="font-headline-md text-2xl md:text-headline-md text-on-surface mb-4 font-semibold text-primary">
              Advising the Global South
            </h3>
            <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
              Beyond academic publications, Prof. Mohanty's legacy is defined by his extensive policy advisory roles. He has worked closely with governments across Asia and Africa, providing strategic guidance on navigating the complexities of the World Trade Organization (WTO) and optimizing bilateral and multilateral trade agreements.
            </p>
          </div>
        </div>
      </section>

      {/* Institutional Credentials & Affiliations */}
      <section className="mb-section-gap bg-surface-container-low/40 p-8 md:p-12 rounded-xl border border-outline-variant/30">
        <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-8 border-b border-outline-variant pb-4">
          Current Positions & Key Roles
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
          <div className="glass-panel p-6 rounded-lg">
            <span className="font-label-sm text-xs text-primary uppercase">Academic Leadership</span>
            <h3 className="font-headline-md text-xl text-on-surface font-semibold mt-1 mb-2">Professor, Nalanda University</h3>
            <p className="font-body-md text-on-surface-variant">
              Leading research programs on international trade economics, global value chains, and regional trade policy frameworks.
            </p>
          </div>
          <div className="glass-panel p-6 rounded-lg">
            <span className="font-label-sm text-xs text-primary uppercase">Strategic Advisory</span>
            <h3 className="font-headline-md text-xl text-on-surface font-semibold mt-1 mb-2">
              Honorary Chairman & Strategic Advisor, Evenautic Consulting
            </h3>
            <p className="font-body-md text-on-surface-variant">
              Providing strategic direction on maritime economic frameworks, industrial value chain integration, and trade policy strategy.
            </p>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="glass-panel rounded-xl p-8 md:p-12 grid grid-cols-1 md:grid-cols-12 gap-gutter items-center">
        <div className="md:col-span-8">
          <h2 className="font-headline-lg text-2xl md:text-headline-lg text-on-surface mb-stack-sm font-semibold">
            Engage with Expertise
          </h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            For strategic consulting, keynotes, or academic collaborations.
          </p>
        </div>
        <div className="md:col-span-4 flex justify-start md:justify-end mt-4 md:mt-0">
          <Link
            to="/contact"
            className="inline-flex items-center justify-center bg-[#F5F5F7] text-primary-container font-label-sm text-label-sm px-8 py-4 rounded hover:bg-white transition-colors duration-300 font-semibold tracking-wider uppercase"
          >
            Get in Touch
            <span className="material-symbols-outlined ml-2 text-lg">arrow_forward</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
