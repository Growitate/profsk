import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Research() {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = [
    'All',
    'International Trade',
    'WTO Issues & FTAs',
    'Global Value Chains',
    'Maritime & Blue Economy'
  ];

  const featuredBooks = [
    {
      id: 1,
      title: 'Navigating Global Value Chains',
      type: 'Monograph',
      year: '2023',
      category: 'Global Value Chains',
      image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=600&auto=format&fit=crop',
      description: 'An in-depth quantitative analysis of supply chain resilience, tariff rationalization, and structural industrial transformation in the post-pandemic global economy.'
    },
    {
      id: 2,
      title: 'The Blue Economy Paradigm',
      type: 'Co-Authored Volume',
      year: '2021',
      category: 'Maritime & Blue Economy',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=600&auto=format&fit=crop',
      description: 'Comprehensive policy frameworks exploring sustainable ocean resource governance, coastal maritime corridors, and South-South economic partnerships.'
    },
    {
      id: 3,
      title: 'Multilateral Trade Negotiations & The Global South',
      type: 'Edited Volume',
      year: '2019',
      category: 'WTO Issues & FTAs',
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=600&auto=format&fit=crop',
      description: 'Evaluating trade policy choices, non-tariff barrier dynamics, and collective bargaining power for developing nations under WTO frameworks.'
    }
  ];

  const publications = [
    {
      id: 101,
      title: 'Restructuring Global Value Chains: Opportunities for Emerging Economies',
      outlet: 'Journal of International Economic Studies',
      year: '2023',
      category: 'Global Value Chains',
      abstract: 'Examines the empirical relocation of manufacturing value chains across Asian economies following supply disruption shocks.'
    },
    {
      id: 102,
      title: 'Sustainable Coastal Resource Management in the Indian Ocean Region',
      outlet: 'Marine Policy & Development Review',
      year: '2022',
      category: 'Maritime & Blue Economy',
      abstract: 'Proposes an integrated maritime policy model balancing biodiversity preservation with sustainable port infrastructure expansion.'
    },
    {
      id: 103,
      title: 'Tariff Rationalization & Non-Tariff Barriers in Regional Trade Accords',
      outlet: 'World Trade & Economic Journal',
      year: '2021',
      category: 'WTO Issues & FTAs',
      abstract: 'Evaluates the economic welfare impact of tariff harmonization across bilateral trade agreements in South Asia.'
    },
    {
      id: 104,
      title: 'Empirical Assessment of South-South Trade Synergies',
      outlet: 'Global Economic Cooperation Quarterly',
      year: '2020',
      category: 'International Trade',
      abstract: 'Quantifies trade complementarity indices among developing nations to identify underutilized bilateral export avenues.'
    },
    {
      id: 105,
      title: 'Blue Economy & Maritime Logistics: A Policy Roadmap',
      outlet: 'Oceanic Governance Papers',
      year: '2019',
      category: 'Maritime & Blue Economy',
      abstract: 'Provides a strategic framework for maritime transport corridors, port efficiency, and sustainable coastal economic zones.'
    }
  ];

  const filteredBooks = activeCategory === 'All' 
    ? featuredBooks 
    : featuredBooks.filter(book => book.category === activeCategory);

  const filteredPublications = activeCategory === 'All'
    ? publications
    : publications.filter(pub => pub.category === activeCategory);

  return (
    <div className="flex-grow pt-24 pb-section-gap">
      {/* Page Header (Hero) */}
      <header className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop pt-12 pb-stack-lg border-b border-outline-variant/30">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
          <div className="col-span-1 md:col-span-8">
            <span className="font-label-sm text-label-sm text-primary uppercase tracking-widest block mb-3">
              Academic Corpus & Policy Studies
            </span>
            <h1 className="font-display-lg text-4xl md:text-display-lg text-on-surface mb-stack-md">
              Research &amp; Publications
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl leading-relaxed">
              Exploring global trade dynamics, maritime economics, WTO frameworks, and industrial policy through rigorous quantitative modeling and empirical analysis.
            </p>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
          {/* Sidebar: Interactive Category Filters */}
          <aside className="col-span-1 md:col-span-3 mb-8 md:mb-0">
            <div className="sticky top-28">
              <h3 className="font-label-sm text-label-sm uppercase tracking-widest mb-stack-md text-primary font-semibold">
                Focus Areas
              </h3>
              <ul className="flex flex-col gap-1">
                {categories.map((cat) => (
                  <li key={cat}>
                    <button
                      onClick={() => setActiveCategory(cat)}
                      className={`w-full text-left py-2.5 px-3 rounded transition-all duration-200 font-body-md text-sm border-l-2 ${
                        activeCategory === cat
                          ? 'border-primary text-primary bg-white/5 font-semibold'
                          : 'border-transparent text-on-surface-variant hover:text-on-surface hover:bg-white/5'
                      }`}
                    >
                      {cat}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Main Content: Books & Papers */}
          <div className="col-span-1 md:col-span-9 flex flex-col gap-section-gap">
            {/* Featured Books Section */}
            {filteredBooks.length > 0 && (
              <section>
                <div className="flex justify-between items-end mb-stack-lg border-b border-outline-variant/30 pb-4">
                  <h2 className="font-headline-lg text-2xl md:text-headline-lg text-on-surface font-semibold">
                    Featured Books &amp; Volumes
                  </h2>
                  <span className="font-label-sm text-xs text-primary">{filteredBooks.length} Publications</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter">
                  {filteredBooks.map((book) => (
                    <div
                      key={book.id}
                      className="group relative flex flex-col bg-surface-container-low border border-outline-variant/30 rounded-lg p-stack-md hover:border-primary/50 transition-all duration-300 glass-card"
                    >
                      <div className="w-full aspect-[3/4] mb-stack-md overflow-hidden rounded bg-surface-container-highest relative">
                        <img
                          src={book.image}
                          alt={book.title}
                          className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute top-3 left-3">
                          <span className="font-label-sm text-[10px] uppercase bg-background/90 text-primary px-2 py-1 rounded backdrop-blur">
                            {book.type}
                          </span>
                        </div>
                      </div>
                      <span className="font-label-sm text-xs text-primary mb-1 uppercase font-semibold">
                        Published • {book.year}
                      </span>
                      <h3 className="font-headline-md text-xl text-on-surface mb-stack-sm font-semibold leading-snug">
                        {book.title}
                      </h3>
                      <p className="font-body-md text-sm text-on-surface-variant flex-grow leading-relaxed">
                        {book.description}
                      </p>
                      <div className="mt-4 pt-4 border-t border-outline-variant/20 flex items-center justify-between">
                        <span className="font-label-sm text-xs text-outline">{book.category}</span>
                        <Link to="/contact" className="text-primary hover:underline text-xs font-label-sm">
                          Inquire Copy &rarr;
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Peer-Reviewed Articles Section */}
            <section>
              <div className="flex justify-between items-end mb-stack-lg border-b border-outline-variant/30 pb-4">
                <h2 className="font-headline-lg text-2xl md:text-headline-lg text-on-surface font-semibold">
                  Selected Journal Articles &amp; Papers
                </h2>
                <span className="font-label-sm text-xs text-primary">{filteredPublications.length} Papers</span>
              </div>
              <div className="space-y-4">
                {filteredPublications.map((pub) => (
                  <div
                    key={pub.id}
                    className="glass-card p-6 rounded-lg border border-outline-variant/20 hover:border-primary/40 transition-all flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
                  >
                    <div className="space-y-1 max-w-2xl">
                      <div className="flex items-center gap-3">
                        <span className="font-label-sm text-xs text-primary font-semibold bg-primary/10 px-2 py-0.5 rounded">
                          {pub.year}
                        </span>
                        <span className="font-label-sm text-xs text-on-surface-variant uppercase">
                          {pub.category}
                        </span>
                      </div>
                      <h3 className="font-headline-md text-lg text-on-surface font-semibold pt-1">
                        {pub.title}
                      </h3>
                      <p className="font-body-md text-sm text-primary/90 italic">
                        {pub.outlet}
                      </p>
                      <p className="font-body-md text-xs text-on-surface-variant pt-1 leading-relaxed">
                        {pub.abstract}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0 self-end md:self-center">
                      <Link
                        to="/contact"
                        className="inline-flex items-center gap-1 text-xs font-label-sm bg-white/5 border border-outline-variant text-on-surface px-4 py-2 rounded hover:bg-white/10 transition-colors"
                      >
                        <span className="material-symbols-outlined text-sm">download</span>
                        Request Offprint
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
