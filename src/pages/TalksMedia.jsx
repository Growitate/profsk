import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import profPhoto from '../assets/prof-sk-mohanty-talks.jpg';

export default function TalksMedia() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');

  const [activeCategory, setActiveCategory] = useState(categoryParam || 'All');

  const categories = [
    'All',
    'International Trade & Regional Integration',
    'WTO, Tariffs & FTAs',
    'Global South & Development Cooperation',
    'Global Value Chains & Industrial Policy',
    'Maritime & Blue Economy'
  ];

  const institutionalMilestones = [
    {
      year: '2024',
      role: 'Member, Inter-Ministerial Committee on Improvement of Trade Statistics in India',
      description: 'Member of the Government of India committee on the Action Plan for Improvement of Trade Statistics in India, constituted under the chairpersonship of the Secretary, Ministry of Statistics and Programme Implementation.',
      tags: ['International Trade & Regional Integration', 'Trade Policy']
    },
    {
      year: '2023',
      role: 'Co-Chair, G20 Trade and Investment Working Group — Academic Track',
      description: 'Served as Co-Chair of the Trade and Investment Working Group Academic Track during India’s G20 Presidency.',
      tags: ['International Trade & Regional Integration', 'Global South & Development Cooperation']
    },
    {
      year: '2023',
      role: 'Lead Investigator, Oman–India Joint Study Group',
      description: 'Served as Lead Investigator for the Oman–India Joint Study Group research undertaken by RIS as the lead institution from India.',
      tags: ['WTO, Tariffs & FTAs', 'International Trade & Regional Integration']
    },
    {
      year: '2020',
      role: 'Member, Committee on India’s Blue Economy Policy Framework',
      description: 'Member of the committee responsible for the Draft Policy Framework on India’s Blue Economy, submitted to the Economic Advisory Council to the Prime Minister.',
      tags: ['Maritime & Blue Economy']
    },
    {
      year: '2007–2024',
      role: 'Convener, IOR-ARC Academic Group — Indian Chapter',
      description: 'Served as Convener of the Indian Chapter of the IOR-ARC Academic Group, contributing to academic and policy dialogue on Indian Ocean regional cooperation.',
      tags: ['Maritime & Blue Economy', 'International Trade & Regional Integration']
    }
  ];

  const talksData = [
    // 2026
    {
      id: 1,
      year: '2026',
      title: 'BIMSTEC Pathways to a Sustainable Blue Economy Policy Framework',
      event: '4th Bay of Bengal Economic Dialogue',
      location: 'Research and Information System for Developing Countries, New Delhi',
      date: '16–17 January 2026',
      tags: ['Maritime & Blue Economy', 'International Trade & Regional Integration'],
      link: ''
    },
    {
      id: 2,
      year: '2026',
      title: 'The Changing Global Landscape of Trade and Investment',
      event: 'Inception Seminar of the World Development Cooperation Report',
      location: 'Research and Information System for Developing Countries, New Delhi',
      date: '30 January 2026',
      tags: ['International Trade & Regional Integration', 'Global South & Development Cooperation'],
      link: ''
    },

    // 2025
    {
      id: 3,
      year: '2025',
      title: 'The New Tariff Regime with Trump 2.0: Policy Options for India',
      event: '105th Foundation Day Celebration',
      location: 'Jamia Millia Islamia University, New Delhi',
      date: '3 November 2025',
      tags: ['WTO, Tariffs & FTAs', 'International Trade & Regional Integration'],
      link: ''
    },
    {
      id: 4,
      year: '2025',
      title: 'WTO Negotiations on Trade and Technology: Insights from Simulation-Based Evidence',
      event: 'SSI Training Programme',
      location: 'India Habitat Centre / RIS, New Delhi',
      date: '6 August 2025',
      tags: ['WTO, Tariffs & FTAs', 'Global Value Chains & Industrial Policy'],
      link: ''
    },
    {
      id: 5,
      year: '2025',
      title: 'Trump’s Trade Policies Peril Global Economic Stability',
      event: 'Brainstorming Session on Trump and Tariff',
      location: 'Research and Information System for Developing Countries, New Delhi',
      date: '28 February 2025',
      tags: ['WTO, Tariffs & FTAs', 'International Trade & Regional Integration'],
      link: ''
    },
    {
      id: 6,
      year: '2025',
      title: 'Tariff Shocks and India’s Trade Options in a Changing Global Order',
      event: '24th IASSI Annual Conference',
      location: '',
      date: '12 October 2025',
      tags: ['WTO, Tariffs & FTAs', 'International Trade & Regional Integration'],
      link: ''
    },
    {
      id: 7,
      year: '2025',
      title: 'Trade Policy in Trump 2.0: Policy Options for India',
      event: 'Third Conference on India’s Industrial Transformation',
      location: 'Institute for Studies in Industrial Development, New Delhi',
      date: '29–31 October 2025',
      tags: ['WTO, Tariffs & FTAs', 'Global Value Chains & Industrial Policy'],
      link: ''
    },
    {
      id: 8,
      year: '2025',
      title: 'India–GCC and Oman Trade Relations',
      event: 'India and Middle East Economic Cooperation Seminar',
      location: 'Research and Information System for Developing Countries, New Delhi',
      date: '18 February 2025',
      tags: ['International Trade & Regional Integration'],
      link: ''
    },
    {
      id: 9,
      year: '2025',
      title: 'The Rise of the Global South: New Horizons in Trade Cooperation',
      event: 'High-Level Brainstorming Workshop on the Changing Landscape of Global Trade',
      location: 'Research and Information System for Developing Countries, New Delhi',
      date: '22 September 2025',
      tags: ['Global South & Development Cooperation', 'International Trade & Regional Integration'],
      link: ''
    },
    {
      id: 10,
      year: '2025',
      title: 'Harnessing the Blue Economy in IORA: Growth and Sustainability',
      event: 'Seminar on Relevance of Blue Economy in IORA',
      location: 'Indian Council of World Affairs, New Delhi',
      date: '25 March 2025',
      tags: ['Maritime & Blue Economy', 'International Trade & Regional Integration'],
      link: ''
    },

    // 2024
    {
      id: 11,
      year: '2024',
      title: 'Addressing Implementation Challenges of Blue Economy Strategies in IORA',
      event: 'Workshop on Blue Economy for IORA Participants',
      location: 'Perth, Australia',
      date: '26–30 August 2024',
      tags: ['Maritime & Blue Economy'],
      link: ''
    },
    {
      id: 12,
      year: '2024',
      title: 'Global Value Chains in India and ASEAN: For Rising Regional Integration',
      event: 'ASEAN–India Network of Think Tanks',
      location: 'Singapore',
      date: '7–8 November 2024',
      tags: ['Global Value Chains & Industrial Policy', 'International Trade & Regional Integration'],
      link: ''
    },
    {
      id: 13,
      year: '2024',
      title: 'Agricultural Trade in the BIMSTEC Region',
      event: '6th Meeting of the BIMSTEC Network of Policy Think Tanks',
      location: 'Research and Information System for Developing Countries, New Delhi',
      date: '9 July 2024',
      tags: ['International Trade & Regional Integration'],
      link: ''
    },
    {
      id: 14,
      year: '2024',
      title: 'Towards Equitable Growth in Southern Trade: The Rising Influence of Southern Countries in GVCs',
      event: 'Global Conclave 2024: Advancing Human Development in the Global South',
      location: 'RIS / IHD / NITI Aayog, New Delhi',
      date: '11–13 January 2024',
      tags: ['Global South & Development Cooperation', 'Global Value Chains & Industrial Policy'],
      link: ''
    },
    {
      id: 15,
      year: '2024',
      title: 'Navigating India’s FTA Strategy: Charting the Future',
      event: '107th Annual Conference of the Indian Economic Association',
      location: '',
      date: '21–23 December 2024',
      tags: ['WTO, Tariffs & FTAs', 'International Trade & Regional Integration'],
      link: ''
    },

    // 2023
    {
      id: 16,
      year: '2023',
      title: 'India–China Trade Relations',
      event: 'MP-IDSA–Sichuan University Virtual Bilateral Dialogue',
      location: '',
      date: '23–24 March 2023',
      tags: ['International Trade & Regional Integration'],
      link: ''
    },
    {
      id: 17,
      year: '2023',
      title: 'India and its Experiment with New Regionalism',
      event: '106th Annual Conference of the Indian Economic Association',
      location: 'New Delhi',
      date: '21–23 December 2023',
      tags: ['International Trade & Regional Integration'],
      link: ''
    },
    {
      id: 18,
      year: '2023',
      title: 'Indo-Pacific Economic Framework: Issues and Way Forward',
      event: 'ISAS–RIS Discussion Meeting',
      location: 'Research and Information System for Developing Countries, New Delhi',
      date: '7 August 2023',
      tags: ['WTO, Tariffs & FTAs', 'International Trade & Regional Integration'],
      link: ''
    },
    {
      id: 19,
      year: '2023',
      title: 'Blue Economy: An Alternate Source of Energy',
      event: 'Conference on Blue Economy — India’s G20 Presidency',
      location: '',
      date: '27 February 2023',
      tags: ['Maritime & Blue Economy'],
      link: ''
    },

    // 2022
    {
      id: 20,
      year: '2022',
      title: 'Invigorating Trade Cooperation among Regional Economies in South Asia',
      event: 'Nepal Institute for International Cooperation and Engagement',
      location: 'Kathmandu, Nepal',
      date: '6 May 2022',
      tags: ['International Trade & Regional Integration', 'Global South & Development Cooperation'],
      link: 'https://niice.org.np/events/invigorating-trade-cooperation-among-regional-economies-in-south-asia'
    },
    {
      id: 21,
      year: '2022',
      title: 'Deepening India and ASEAN Economic Partnership: Review of Bilateral FTA',
      event: 'Delhi Dialogue XII — Building Bridges in Indo-Pacific',
      location: '',
      date: '16–17 June 2022',
      tags: ['WTO, Tariffs & FTAs', 'International Trade & Regional Integration'],
      link: ''
    },
    {
      id: 22,
      year: '2022',
      title: 'India–GCC Trade Relations',
      event: 'India and Middle East Economic Cooperation Discussion',
      location: 'Ministry of Commerce and Industry / RIS',
      date: '23 November 2022',
      tags: ['International Trade & Regional Integration'],
      link: ''
    }
  ];

  const featuredMedia = [
    {
      id: 'm1',
      title: 'Invigorating Trade Cooperation among Regional Economies in South Asia',
      source: 'Nepal Institute for International Cooperation and Engagement',
      tags: ['International Trade & Regional Integration', 'Global South & Development Cooperation'],
      link: 'https://niice.org.np/events/invigorating-trade-cooperation-among-regional-economies-in-south-asia',
      linkText: 'Watch Discussion →'
    },
    {
      id: 'm2',
      title: 'Impact of Geopolitical Factors on Economy and Trade',
      source: 'Public Policy Forum / Lecture Recording',
      tags: ['International Trade & Regional Integration'],
      link: 'https://www.youtube.com/watch?v=b7uG8S9uxh0',
      linkText: 'Watch Video →'
    },
    {
      id: 'm3',
      title: 'Blue Economy — International Relations Conference 2016',
      source: 'International Relations Conference Keynote',
      tags: ['Maritime & Blue Economy'],
      link: 'https://www.youtube.com/watch?v=D5w9XmkcC1s',
      linkText: 'Watch Video →'
    }
  ];

  const filteredTalks = useMemo(() => {
    if (activeCategory === 'All') return talksData;
    return talksData.filter(talk => talk.tags.includes(activeCategory));
  }, [activeCategory]);

  const filteredMilestones = useMemo(() => {
    if (activeCategory === 'All') return institutionalMilestones;
    return institutionalMilestones.filter(m => m.tags.includes(activeCategory));
  }, [activeCategory]);

  const filteredMedia = useMemo(() => {
    if (activeCategory === 'All') return featuredMedia;
    return featuredMedia.filter(m => m.tags.includes(activeCategory));
  }, [activeCategory]);

  useEffect(() => {
    if (categoryParam && categories.includes(categoryParam)) {
      setActiveCategory(categoryParam);
    } else if (!categoryParam) {
      setActiveCategory('All');
    }
  }, [categoryParam]);

  const handleCategorySelect = (cat) => {
    setActiveCategory(cat);
    if (cat === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };

  return (
    <div className="flex-grow pt-24 pb-section-gap bg-white">
      {/* Page Header (H1: Talks & Media) */}
      <header className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop pt-12 pb-12 mb-12 border-b border-outline-variant">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-center">
          <div className="md:col-span-8">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F0F4F8] border border-[#D9E2EC] text-xs font-label-sm text-[#102A43] font-semibold mb-4 w-fit">
              <span className="w-2 h-2 rounded-full bg-[#B28A4A] inline-block"></span>
              <span>POLICY IMPACT &amp; HIGH-LEVEL ENGAGEMENT</span>
            </div>
            <h1 className="font-display-lg text-4xl md:text-display-lg text-[#102A43] mb-3 font-bold">
              Talks &amp; Media
            </h1>
            <h2 className="text-[#102A43] font-headline-lg text-2xl md:text-3xl font-medium mb-6 opacity-90">
              Bridging Economic Research &amp; Global Trade Policy
            </h2>
            <div className="space-y-3 font-body-lg text-body-lg text-[#1F2933] max-w-3xl leading-relaxed">
              <p>
                Selected academic lectures, conference presentations, policy dialogues and public discussions spanning international trade, WTO and trade policy, regional economic integration, Global South cooperation, global value chains, industrial development, maritime economics and the Blue Economy.
              </p>
              <p>
                Professor S. K. Mohanty has engaged with universities, government institutions, think tanks, regional organisations and international policy forums in India and abroad. His work connects empirical economic research with contemporary questions of trade policy, regional cooperation and development.
              </p>
            </div>
          </div>
          {/* Main Visual */}
          <div className="md:col-span-4 flex justify-center md:justify-end mt-6 md:mt-0">
            <div className="w-full max-w-xs sm:max-w-sm bg-white p-3 rounded-2xl border border-outline-variant shadow-warm-md">
              <div className="aspect-[608/372] rounded-xl overflow-hidden bg-surface-container relative">
                <img
                  src={profPhoto}
                  alt="Prof. S. K. Mohanty Policy Forums & Keynotes"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="p-3 text-center mt-1">
                <span className="font-headline-md text-sm font-bold text-[#102A43] block">Prof. S. K. Mohanty</span>
                <span className="font-label-sm text-[10px] text-[#B28A4A] block mt-0.5 uppercase tracking-wider font-semibold">Policy Forums &amp; Keynotes</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop w-full">
        {/* Focus Areas Filter Bar */}
        <section className="mb-12">
        <div className="bg-white p-5 md:p-6 rounded-2xl border border-outline-variant shadow-warm-xs">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4 pb-3 border-b border-outline-variant">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#B28A4A] text-xl">filter_alt</span>
              <span className="font-label-sm text-xs uppercase tracking-widest text-[#102A43] font-bold">
                Focus Areas
              </span>
            </div>
            <span className="font-label-sm text-xs text-[#486581] font-medium">
              Showing {filteredTalks.length} engagements {activeCategory !== 'All' && `in ${activeCategory}`}
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategorySelect(cat)}
                className={`py-2 px-4 rounded-lg transition-all duration-200 font-label-sm text-xs md:text-sm font-semibold border ${
                  activeCategory === cat
                    ? 'bg-[#102A43] text-white border-[#102A43] shadow-warm-xs'
                    : 'bg-[#F0F4F8] text-[#1F2933] border-[#D9E2EC] hover:border-[#102A43]/40 hover:bg-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Institutional Engagement Section */}
      <section className="mb-16">
        <div className="mb-8 border-b border-outline-variant pb-4">
          <span className="font-label-sm text-xs text-[#B28A4A] uppercase tracking-widest font-bold block mb-1">
            Government &amp; Multilateral Leadership
          </span>
          <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-[#102A43] font-bold">
            Institutional Engagement
          </h2>
          <p className="font-body-lg text-body-lg text-[#1F2933] max-w-3xl mt-2 leading-relaxed">
            Professor Mohanty’s academic research has been accompanied by sustained participation in government committees, regional initiatives, trade-policy studies and international economic-policy processes.
          </p>
        </div>

        <div className="relative timeline-line pl-8 md:pl-12 py-4 space-y-6 max-w-4xl">
          {filteredMilestones.map((item, index) => (
            <div key={index} className="relative group">
              <div className="absolute -left-8 md:-left-12 top-2 w-8 h-8 rounded-full bg-white border-2 border-[#102A43] flex items-center justify-center z-10 shadow-warm-xs transition-transform group-hover:scale-110">
                <div className="w-2.5 h-2.5 rounded-full bg-[#102A43]"></div>
              </div>
              <div className="bg-white p-5 md:p-6 rounded-xl border border-outline-variant shadow-warm-xs group-hover:border-[#102A43]/40 transition-all">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="font-label-sm text-xs text-[#102A43] font-bold bg-[#F0F4F8] border border-[#D9E2EC] px-2.5 py-0.5 rounded">
                    {item.year}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="font-label-sm text-[10px] uppercase bg-[#E4E7EB] text-[#102A43] font-medium px-2 py-0.5 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <h4 className="font-headline-md text-lg text-[#102A43] font-bold mb-2">
                  {item.role}
                </h4>
                <p className="font-body-md text-sm text-[#1F2933] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Selected Talks & Academic Engagements */}
      <section className="mb-16">
        <div className="mb-8 border-b border-outline-variant pb-4">
          <span className="font-label-sm text-xs text-[#B28A4A] uppercase tracking-widest font-bold block mb-1">
            Conferences, Seminars &amp; Keynotes
          </span>
          <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-[#102A43] font-bold">
            Selected Talks &amp; Academic Engagements
          </h2>
        </div>

        <div className="space-y-4">
          {filteredTalks.map((talk) => (
            <div
              key={talk.id}
              className="bg-white p-5 md:p-6 rounded-xl border border-outline-variant hover:border-[#102A43]/40 transition-all shadow-warm-xs hover:shadow-warm-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4 group"
            >
              <div className="space-y-1.5 max-w-3xl">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="font-label-sm text-xs text-[#102A43] font-bold bg-[#F0F4F8] border border-[#D9E2EC] px-2.5 py-0.5 rounded">
                    {talk.year}
                  </span>
                  {talk.date && (
                    <span className="font-body-md text-xs text-[#486581] font-medium">
                      • {talk.date}
                    </span>
                  )}
                  <div className="flex flex-wrap gap-1.5">
                    {talk.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="font-label-sm text-[10px] uppercase bg-[#E4E7EB] text-[#102A43] font-medium px-2 py-0.5 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <h3 className="font-headline-md text-base md:text-lg text-[#102A43] font-bold leading-snug group-hover:text-[#102A43] transition-colors">
                  {talk.title}
                </h3>
                <p className="font-body-md text-sm text-[#102A43] font-semibold">
                  {talk.event}
                </p>
                {talk.location && (
                  <p className="font-body-md text-xs text-[#486581]">
                    {talk.location}
                  </p>
                )}
              </div>

              {talk.link && (
                <div className="shrink-0 self-end md:self-center">
                  <a
                    href={talk.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-label-sm bg-[#102A43] text-white px-3.5 py-1.5 rounded-lg hover:bg-[#0A1C2E] transition-all font-semibold shadow-warm-xs"
                  >
                    <span>Watch Discussion</span>
                    <span className="material-symbols-outlined text-xs">open_in_new</span>
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Featured Video & Public Discussions */}
      {filteredMedia.length > 0 && (
        <section className="mb-16">
          <div className="mb-8 border-b border-outline-variant pb-4">
            <span className="font-label-sm text-xs text-[#B28A4A] uppercase tracking-widest font-bold block mb-1">
              Audio-Visual &amp; Public Dialogue
            </span>
            <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-[#102A43] font-bold">
              Featured Video &amp; Public Discussions
            </h2>
            <p className="font-body-lg text-body-lg text-[#1F2933] max-w-3xl mt-2 leading-relaxed">
              Selected recorded discussions highlighting Professor Mohanty’s engagement with international trade, regional economic cooperation and the Blue Economy.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
            {filteredMedia.map((media) => (
              <div
                key={media.id}
                className="bg-white p-6 rounded-xl border border-outline-variant shadow-warm-xs hover:border-[#102A43]/40 hover:shadow-warm-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-lg bg-[#F0F4F8] text-[#102A43] flex items-center justify-center mb-4">
                    <span className="material-symbols-outlined text-2xl">play_circle</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {media.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="font-label-sm text-[10px] uppercase bg-[#F0F4F8] text-[#102A43] font-medium px-2 py-0.5 rounded-full border border-[#D9E2EC]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="font-headline-md text-base md:text-lg text-[#102A43] font-bold mb-2 leading-snug">
                    {media.title}
                  </h3>
                  <p className="font-body-md text-xs text-[#486581] mb-6">
                    {media.source}
                  </p>
                </div>
                <div className="pt-4 border-t border-outline-variant">
                  <a
                    href={media.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-label-sm text-[#102A43] font-bold hover:text-[#B28A4A] transition-colors"
                  >
                    <span>{media.linkText}</span>
                    <span className="material-symbols-outlined text-sm">open_in_new</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Explore More Academic Engagements */}
      <section className="bg-[#102A43] text-white rounded-2xl p-8 md:p-12 border border-[#1F3D5E] shadow-warm-md">
        <div className="max-w-3xl">
          <span className="font-label-sm text-xs text-[#B28A4A] uppercase tracking-widest font-bold block mb-1">
            Archival Record
          </span>
          <h2 className="font-headline-lg text-2xl md:text-3xl text-white font-bold mb-3">
            Explore More Academic Engagements
          </h2>
          <p className="font-body-lg text-body-lg text-[#D9E2EC] mb-6 leading-relaxed">
            Professor Mohanty’s wider record includes lectures, seminars, conference presentations, training programmes and policy discussions extending across several decades.
          </p>
          <a
            href="https://www.ris.org.in/en/lecturesseminarsconference-presentations-prof-sk-mohanty"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white text-[#102A43] px-7 py-3.5 rounded-lg font-label-sm text-xs uppercase font-bold hover:bg-[#F0F4F8] transition-all shadow-warm-xs"
          >
            <span>View Additional Lectures, Seminars &amp; Conference Presentations at RIS</span>
            <span className="material-symbols-outlined text-base">arrow_forward</span>
          </a>
        </div>
      </section>
      </main>
    </div>
  );
}
