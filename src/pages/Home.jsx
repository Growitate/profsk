import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  const specializations = [
    {
      title: 'International Trade, WTO & Trade Policy',
      description: 'Research on tariffs, market access, multilateral trade, WTO issues, trade competitiveness and changing international trade-policy regimes.',
      icon: 'public',
      link: '/research?category=WTO%20Issues%20%26%20FTAs'
    },
    {
      title: 'FTAs & Regional Economic Integration',
      description: 'Analysis of bilateral and regional trade agreements, regional trading arrangements, economic integration and India’s trade relations with major partner economies.',
      icon: 'hub',
      link: '/research?category=International%20Trade%20%26%20Regional%20Integration'
    },
    {
      title: 'Global South & South-South Cooperation',
      description: 'Research on trade, investment and economic cooperation among emerging and developing economies and the changing role of the Global South.',
      icon: 'handshake',
      link: '/talks-media?category=Global%20South%20%26%20Development%20Cooperation'
    },
    {
      title: 'Industrial Policy & Global Value Chains',
      description: 'Work on manufacturing, technology-intensive trade, competitiveness, production networks, industrial development and structural transformation.',
      icon: 'factory',
      link: '/research?category=Global%20Value%20Chains%20%26%20Industrial%20Policy'
    },
    {
      title: 'Agriculture, Food & Fisheries',
      description: 'Research covering agricultural trade, food systems, regional value chains, fisheries and their wider relationship with trade and development.',
      icon: 'agriculture',
      link: '/research?category=International%20Trade%20%26%20Regional%20Integration'
    },
    {
      title: 'Maritime Economy & Blue Economy',
      description: 'Analysis of maritime commerce, fisheries, ocean-based development, Indian Ocean cooperation and sustainable Blue Economy frameworks.',
      icon: 'water',
      link: '/research?category=Maritime%20%26%20Blue%20Economy'
    }
  ];

  const recentPublications = [
    {
      title: 'Trade and Investment Convergences in Global North and Global South: Implications for WTO MC14',
      outlet: 'RIS Discussion Paper No. 323',
      year: '2026',
      link: '/research?category=WTO%20Issues%20%26%20FTAs'
    },
    {
      title: 'Recalibrating Global South–Global North Engagement in WTO for Global Recovery',
      outlet: 'RIS Policy Brief No. 142',
      year: '2026',
      link: '/research?category=WTO%20Issues%20%26%20FTAs'
    },
    {
      title: 'New Frontier of Trade Opening Through India–Oman Bilateral CEPA',
      outlet: 'RIS',
      year: '2026',
      link: '/research?category=WTO%20Issues%20%26%20FTAs'
    },
    {
      title: 'Trump’s Return: Trade Implications for India and the Global Economy',
      outlet: 'India Foundation Journal',
      year: '2025',
      link: '/research?category=WTO%20Issues%20%26%20FTAs'
    },
    {
      title: 'Exploring Trade, GVCs, and Technology Goods in India’s FTAs',
      outlet: 'Economic & Political Weekly',
      year: '2024',
      link: '/research?category=Global%20Value%20Chains%20%26%20Industrial%20Policy'
    },
    {
      title: 'Prospects of the Blue Economy in India: Emerging Policy Challenges and the Way Forward',
      outlet: 'Current Science',
      year: '2024',
      link: '/research?category=Maritime%20%26%20Blue%20Economy'
    }
  ];

  const selectedTalks = [
    {
      title: 'BIMSTEC Pathways to a Sustainable Blue Economy Policy Framework',
      event: '4th Bay of Bengal Economic Dialogue',
      year: '2026'
    },
    {
      title: 'The Changing Global Landscape of Trade and Investment',
      event: 'World Development Cooperation Report Inception Seminar',
      year: '2026'
    },
    {
      title: 'The New Tariff Regime with Trump 2.0: Policy Options for India',
      event: 'Jamia Millia Islamia University',
      year: '2025'
    },
    {
      title: 'The Rise of the Global South: New Horizons in Trade Cooperation',
      event: 'RIS',
      year: '2025'
    },
    {
      title: 'Navigating India’s FTA Strategy: Charting the Future',
      event: 'Indian Economic Association',
      year: '2024'
    }
  ];

  return (
    <div className="flex-grow pt-24 bg-white">
      {/* Hero Section */}
      <section className="relative min-h-[75vh] flex items-center px-margin-mobile md:px-margin-desktop pt-12 pb-20 overflow-hidden border-b border-outline-variant bg-warm-hero">
        <div className="absolute top-1/4 right-10 w-96 h-96 rounded-full bg-primary/5 blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-10 left-10 w-80 h-80 rounded-full bg-[#F0F4F8] blur-2xl pointer-events-none"></div>

        <div className="max-w-container-max mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-gutter relative z-10">
          <div className="md:col-span-11 lg:col-span-9">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F0F4F8] border border-[#D9E2EC] text-xs font-label-sm text-[#102A43] font-semibold mb-6">
              <span className="w-2 h-2 rounded-full bg-[#B28A4A] inline-block"></span>
              <span>Professor, Nalanda University | Honorary Chairman &amp; Strategic Advisor, Evenautic Consulting</span>
            </div>

            <h1 className="font-display-lg text-4xl sm:text-5xl md:text-display-lg text-[#102A43] mb-stack-lg leading-tight font-bold">
              Professor S. K. Mohanty <br />
              <span className="text-[#102A43] font-headline-lg text-2xl sm:text-3xl md:text-headline-lg block mt-3 font-medium opacity-90">
                International Trade Economist &amp; Policy Scholar
              </span>
            </h1>

            <div className="space-y-4 mb-stack-lg max-w-3xl">
              <p className="font-body-lg text-body-lg text-[#1F2933] leading-relaxed">
                Professor S. K. Mohanty is an international trade economist and policy scholar with several decades of experience in academic research, teaching and policy analysis. His work spans international trade, WTO and trade policy, free trade agreements, regional economic integration, trade and investment, Global South cooperation, industrial policy, global value chains, agriculture, manufacturing, fisheries, maritime economy and the Blue Economy.
              </p>
              <p className="font-body-lg text-body-lg text-[#1F2933] leading-relaxed">
                His research has examined the changing structure of international trade and production, regional and bilateral economic cooperation, trade policy reforms, emerging economies and the implications of global economic change for developing countries.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 items-center pt-2">
              <Link
                to="/research"
                className="inline-flex items-center gap-2 bg-[#102A43] text-white px-8 py-4 rounded font-label-sm text-label-sm hover:bg-[#0A1C2E] transition-all uppercase tracking-wider font-semibold shadow-warm-md hover:shadow-warm-lg"
              >
                <span>Explore Research &amp; Publications</span>
                <span className="material-symbols-outlined text-lg">arrow_forward</span>
              </Link>
              <Link
                to="/talks-media"
                className="inline-flex items-center gap-2 border-2 border-[#102A43] bg-white text-[#102A43] px-8 py-4 rounded font-label-sm text-label-sm hover:bg-[#F0F4F8] transition-all uppercase tracking-wider font-semibold shadow-warm-xs"
              >
                <span>View Talks &amp; Media</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Core Specializations */}
      <section className="px-margin-mobile md:px-margin-desktop py-section-gap bg-[#F8FAFC] border-b border-outline-variant">
        <div className="max-w-container-max mx-auto">
          <div className="mb-stack-lg border-b border-outline-variant pb-4">
            <span className="font-label-sm text-xs text-[#B28A4A] uppercase tracking-widest block mb-1 font-bold">
              Research Domains
            </span>
            <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-[#102A43] font-bold">
              Core Specializations
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
            {specializations.map((spec, index) => (
              <Link
                key={index}
                to={spec.link}
                className="glass-card p-6 md:p-7 rounded-xl flex flex-col justify-between group hover:border-[#102A43]/50 transition-all shadow-warm-xs hover:shadow-warm-md cursor-pointer"
              >
                <div>
                  <div className="w-12 h-12 rounded-lg bg-[#F0F4F8] text-[#102A43] flex items-center justify-center mb-stack-md group-hover:bg-[#102A43] group-hover:text-white transition-colors duration-300">
                    <span className="material-symbols-outlined text-2xl">{spec.icon}</span>
                  </div>
                  <h3 className="font-headline-md text-xl text-[#102A43] mb-stack-sm font-bold leading-snug group-hover:text-[#102A43] transition-colors">
                    {spec.title}
                  </h3>
                  <p className="font-body-md text-sm text-[#1F2933] leading-relaxed mb-4">
                    {spec.description}
                  </p>
                </div>
                <div className="pt-3 border-t border-outline-variant flex items-center gap-1.5 text-xs font-label-sm text-[#102A43] font-bold group-hover:text-[#B28A4A] transition-colors">
                  <span>Explore Publications</span>
                  <span className="material-symbols-outlined text-sm group-hover:translate-x-0.5 transition-transform">arrow_forward</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Selected Recent Publications */}
      <section className="px-margin-mobile md:px-margin-desktop py-section-gap border-b border-outline-variant bg-white">
        <div className="max-w-container-max mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 border-b border-outline-variant pb-4 gap-4">
            <div>
              <span className="font-label-sm text-xs text-[#B28A4A] uppercase tracking-widest font-bold block mb-1">
                Recent Corpus
              </span>
              <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-[#102A43] font-bold">
                Selected Recent Publications
              </h2>
            </div>
            <Link
              to="/research"
              className="inline-flex items-center gap-1 text-[#102A43] font-label-sm text-xs uppercase tracking-wider font-bold hover:text-[#B28A4A] transition-colors shrink-0"
            >
              <span>View Research &amp; Publications</span>
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
            {recentPublications.map((pub, idx) => (
              <Link
                key={idx}
                to={pub.link}
                className="bg-white p-6 rounded-xl border border-outline-variant hover:border-[#102A43]/40 transition-all flex flex-col justify-between shadow-warm-xs hover:shadow-warm-sm group cursor-pointer"
              >
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-label-sm text-xs text-[#102A43] font-bold bg-[#F0F4F8] border border-[#D9E2EC] px-2.5 py-0.5 rounded">
                      {pub.year}
                    </span>
                    <span className="font-body-md text-xs text-[#486581] font-medium">
                      {pub.outlet}
                    </span>
                  </div>
                  <h3 className="font-headline-md text-lg text-[#102A43] font-bold leading-snug group-hover:text-[#102A43] transition-colors mb-3">
                    {pub.title}
                  </h3>
                </div>
                <div className="pt-3 border-t border-outline-variant flex items-center gap-1 text-xs font-label-sm text-[#102A43] font-bold group-hover:text-[#B28A4A] transition-colors">
                  <span>View in Research Archive</span>
                  <span className="material-symbols-outlined text-sm group-hover:translate-x-0.5 transition-transform">arrow_forward</span>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-8 text-center sm:hidden">
            <Link
              to="/research"
              className="inline-flex items-center gap-2 bg-[#102A43] text-white px-6 py-3 rounded font-label-sm text-xs uppercase font-semibold hover:bg-[#0A1C2E]"
            >
              <span>View Research &amp; Publications</span>
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Selected Talks & Academic Engagements */}
      <section className="px-margin-mobile md:px-margin-desktop py-section-gap bg-[#F8FAFC] border-b border-outline-variant">
        <div className="max-w-container-max mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 border-b border-outline-variant pb-4 gap-4">
            <div>
              <span className="font-label-sm text-xs text-[#B28A4A] uppercase tracking-widest font-bold block mb-1">
                Conferences &amp; Dialogues
              </span>
              <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-[#102A43] font-bold">
                Selected Talks &amp; Academic Engagements
              </h2>
            </div>
            <Link
              to="/talks-media"
              className="inline-flex items-center gap-1 text-[#102A43] font-label-sm text-xs uppercase tracking-wider font-bold hover:text-[#B28A4A] transition-colors shrink-0"
            >
              <span>View Talks &amp; Media</span>
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </Link>
          </div>

          <div className="space-y-4">
            {selectedTalks.map((talk, index) => (
              <div
                key={index}
                className="bg-white p-5 md:p-6 rounded-xl border border-outline-variant hover:border-[#102A43]/40 transition-all flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-warm-xs hover:shadow-warm-sm group"
              >
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="font-label-sm text-xs text-[#102A43] font-bold bg-[#F0F4F8] border border-[#D9E2EC] px-2.5 py-0.5 rounded">
                      {talk.year}
                    </span>
                    <span className="font-body-md text-xs text-[#486581] font-medium">
                      {talk.event}
                    </span>
                  </div>
                  <h3 className="font-headline-md text-base md:text-lg text-[#102A43] font-bold leading-snug group-hover:text-[#102A43] transition-colors">
                    {talk.title}
                  </h3>
                </div>
                <Link
                  to="/talks-media"
                  className="inline-flex items-center gap-1 text-xs font-label-sm text-[#102A43] font-bold hover:text-[#B28A4A] transition-colors shrink-0"
                >
                  <span>Details</span> &rarr;
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center sm:hidden">
            <Link
              to="/talks-media"
              className="inline-flex items-center gap-2 bg-[#102A43] text-white px-6 py-3 rounded font-label-sm text-xs uppercase font-semibold hover:bg-[#0A1C2E]"
            >
              <span>View Talks &amp; Media</span>
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Academic Correspondence Banner */}
      <section className="px-margin-mobile md:px-margin-desktop py-12 bg-white">
        <div className="max-w-container-max mx-auto bg-[#102A43] text-white rounded-2xl p-8 md:p-12 border border-[#1F3D5E] shadow-warm-md flex flex-col md:flex-row justify-between items-center gap-stack-md">
          <div className="flex items-center gap-stack-md">
            <div className="w-14 h-14 rounded-xl bg-white/10 text-[#B28A4A] flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-3xl">mail</span>
            </div>
            <div>
              <h3 className="font-headline-md text-2xl text-white font-bold">Academic &amp; Policy Correspondence</h3>
              <p className="font-body-md text-[#D9E2EC] text-sm mt-1">For institutional research dialogues, keynote invitations, media queries, and scholarly collaboration.</p>
            </div>
          </div>
          <div className="flex items-center gap-stack-md shrink-0">
            <Link
              to="/contact"
              className="bg-white text-[#102A43] px-7 py-3.5 rounded font-label-sm text-label-sm hover:bg-[#F0F4F8] transition-all uppercase font-bold tracking-wider shadow-warm-sm hover:shadow-warm-md"
            >
              Contact Professor Mohanty
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
