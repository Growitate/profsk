import React from 'react';
import { Link } from 'react-router-dom';

export default function TalksMedia() {
  const milestones = [
    {
      year: '2021 - Present',
      role: 'Lead Advisor, Joint Study Group on Bilateral Trade',
      icon: 'account_balance',
      description: 'Spearheading analytical frameworks for proposed bilateral economic partnership agreements. Focusing on tariff rationalization, non-tariff barrier mitigation, and trade complementarity metrics.'
    },
    {
      year: '2018 - 2021',
      role: 'Senior Policy Consultant, Blue Economy Regional Initiative',
      icon: 'water',
      description: 'Advised coastal state delegations on formulating sustainable maritime trade policies, coastal port infrastructure, and blue carbon economic accounting.'
    },
    {
      year: '2015 - 2018',
      role: 'Expert Member, Multilateral Trade Advisory Council',
      icon: 'public',
      description: 'Provided strategic briefings to international economic bodies on South-South trade integration, tariff concessions, and rules of origin.'
    }
  ];

  const keynotes = [
    {
      title: 'Rethinking Global Value Chains in the Global South',
      event: 'International Economic Association Summit',
      location: 'Geneva / Online',
      date: 'November 2023',
      type: 'Keynote Address',
      summary: 'Delivered keynote insights on supply chain relocation and building industrial resilience across developing trade corridors.'
    },
    {
      title: 'Harnessing Maritime Potential: Blue Economy Strategies',
      event: 'Indian Ocean Regional Trade Forum',
      location: 'Colombo',
      date: 'March 2023',
      type: 'Plenary Presentation',
      summary: 'Presented empirical findings on coastal economic integration and port development strategies.'
    },
    {
      title: 'WTO & Negotiating Strategies for Emerging Market Economies',
      event: 'Global Trade Policy Conference',
      location: 'New Delhi',
      date: 'October 2022',
      type: 'Panel Chair & Speaker',
      summary: 'Chaired session on multilateral negotiations, non-tariff measures, and dispute settlement mechanisms.'
    }
  ];

  const mediaHighlights = [
    {
      outlet: 'Economic & Policy Review',
      title: 'Op-Ed: Rebuilding Multilateral Trade Architecture for the 2030s',
      date: '2023',
      linkText: 'Read Analysis'
    },
    {
      outlet: 'Global Maritime Journal',
      title: 'Interview: Unlocking the Strategic Value of Ocean Economies',
      date: '2022',
      linkText: 'View Feature'
    },
    {
      outlet: 'International Trade Podcast',
      title: 'Podcast Episode: Deep Dive into South-South Trade Alliances',
      date: '2022',
      linkText: 'Listen Episode'
    }
  ];

  return (
    <main className="flex-grow pt-28 pb-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full">
      {/* Hero Section */}
      <section className="mb-section-gap grid grid-cols-1 md:grid-cols-12 gap-gutter items-end border-b border-outline-variant/30 pb-12">
        <div className="md:col-span-8">
          <span className="font-label-sm text-label-sm text-primary uppercase tracking-widest block mb-4">
            Policy Impact & High-Level Engagement
          </span>
          <h1 className="font-headline-lg-mobile md:font-display-lg text-headline-lg-mobile md:text-display-lg text-on-surface mb-6 leading-tight">
            Bridging Economic Theory &amp; Global Trade Policy
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl leading-relaxed">
            Translating rigorous academic research into actionable frameworks for international trade, focusing on South-South cooperation, emerging maritime economies, and strategic industrial development across the Global South.
          </p>
        </div>
        <div className="md:col-span-4 hidden md:flex justify-end">
          <div className="w-24 h-1 bg-primary/30 rounded-full"></div>
        </div>
      </section>

      {/* Strategic Focus Areas */}
      <section className="mb-section-gap">
        <h2 className="font-headline-md text-2xl md:text-headline-md text-on-surface mb-stack-lg border-b border-outline-variant pb-4 font-semibold">
          Strategic Focus Areas
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
          {/* Card 1 */}
          <div className="md:col-span-8 glass-card p-8 rounded-lg relative overflow-hidden group">
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div>
                <span className="inline-block px-3 py-1 border border-outline-variant text-primary font-label-sm text-xs rounded-full mb-4 uppercase">
                  Core Framework
                </span>
                <h3 className="font-headline-md text-2xl text-on-surface mb-4 font-semibold">
                  South-South Cooperation
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant max-w-xl leading-relaxed">
                  Developing robust economic models to enhance trade synergies among developing nations. Establishing frameworks that promote equitable resource sharing and mutual industrial growth outside traditional North-South paradigms.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-4">
                <span className="font-label-sm text-xs text-outline flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px]">description</span> Joint Study Groups
                </span>
                <span className="font-label-sm text-xs text-outline flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px]">public</span> Regional Pacts
                </span>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="md:col-span-4 glass-card p-8 rounded-lg flex flex-col justify-between">
            <div>
              <span className="inline-block px-3 py-1 border border-outline-variant text-primary font-label-sm text-xs rounded-full mb-4 uppercase">
                Emerging Sector
              </span>
              <h3 className="font-headline-md text-2xl text-on-surface mb-4 font-semibold">
                Maritime &amp; Blue Economy
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                Policy formulation for sustainable ocean resource utilization. Balancing ecological preservation with economic expansion in coastal and island developing states.
              </p>
            </div>
            <div className="mt-8">
              <span className="material-symbols-outlined text-4xl text-primary/50">water</span>
            </div>
          </div>
        </div>
      </section>

      {/* Institutional Timeline */}
      <section className="mb-section-gap grid grid-cols-1 md:grid-cols-12 gap-gutter">
        <div className="md:col-span-4">
          <div className="sticky top-28">
            <span className="font-label-sm text-label-sm text-primary uppercase tracking-widest block mb-2">Milestones</span>
            <h2 className="font-headline-md text-2xl md:text-headline-md text-on-surface mb-4 font-semibold">
              Institutional Engagement
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
              A trajectory of sustained involvement with key multilateral organizations and national governments, shaping the architecture of international trade agreements.
            </p>
          </div>
        </div>
        <div className="md:col-span-8 relative timeline-line pl-8 md:pl-12 py-4 space-y-8">
          {milestones.map((item, index) => (
            <div key={index} className="relative group">
              <div className="absolute -left-8 md:-left-12 top-1 w-8 h-8 rounded-full bg-surface border-2 border-primary flex items-center justify-center z-10 transition-transform group-hover:scale-110">
                <div className="w-2.5 h-2.5 rounded-full bg-primary"></div>
              </div>
              <div className="glass-card p-6 rounded-lg">
                <div className="flex justify-between items-start mb-2">
                  <span className="font-label-sm text-xs text-primary font-semibold">{item.year}</span>
                  <span className="material-symbols-outlined text-outline text-xl">{item.icon}</span>
                </div>
                <h4 className="font-headline-md text-xl text-on-surface font-semibold mb-2">{item.role}</h4>
                <p className="font-body-md text-sm text-on-surface-variant leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Keynotes & High-Level Talks */}
      <section className="mb-section-gap">
        <h2 className="font-headline-md text-2xl md:text-headline-md text-on-surface mb-stack-lg border-b border-outline-variant pb-4 font-semibold">
          Keynote Talks &amp; Conference Presentations
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          {keynotes.map((talk, idx) => (
            <div key={idx} className="glass-card p-6 rounded-lg flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center mb-3">
                  <span className="font-label-sm text-[10px] uppercase bg-primary/10 text-primary px-2.5 py-1 rounded">
                    {talk.type}
                  </span>
                  <span className="font-label-sm text-xs text-on-surface-variant">{talk.date}</span>
                </div>
                <h3 className="font-headline-md text-lg text-on-surface font-semibold mb-2 leading-snug">
                  {talk.title}
                </h3>
                <p className="font-body-md text-xs text-primary mb-3">{talk.event} • {talk.location}</p>
                <p className="font-body-md text-xs text-on-surface-variant leading-relaxed">
                  {talk.summary}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-outline-variant/20 flex items-center justify-between">
                <span className="font-label-sm text-[11px] text-outline">Proceedings Available</span>
                <Link to="/contact" className="text-primary text-xs font-label-sm hover:underline">
                  Request Deck &rarr;
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Media & Press Highlights */}
      <section className="glass-panel p-8 md:p-12 rounded-xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 pb-4 border-b border-outline-variant/30 gap-4">
          <div>
            <h2 className="font-headline-md text-2xl text-on-surface font-semibold">Media Commentary &amp; Interviews</h2>
            <p className="font-body-md text-sm text-on-surface-variant">Expert commentary on global economics, trade agreements, and ocean resources.</p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 border border-outline-variant text-on-surface px-5 py-2.5 rounded font-label-sm text-xs uppercase hover:bg-white/5 transition-all font-semibold shrink-0"
          >
            Media Inquiry
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {mediaHighlights.map((media, i) => (
            <div key={i} className="p-4 rounded bg-surface-container/50 border border-outline-variant/20">
              <span className="font-label-sm text-xs text-primary font-semibold">{media.outlet} • {media.date}</span>
              <h4 className="font-headline-md text-base text-on-surface font-semibold mt-2 mb-3">{media.title}</h4>
              <Link to="/contact" className="font-label-sm text-xs text-primary hover:underline">
                {media.linkText} &rarr;
              </Link>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
