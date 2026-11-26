import React from 'react';
import { Link } from 'react-router-dom';
import profPhoto from '../assets/prof-sk-mohanty.png';

export default function About() {
  const teachingAreas = [
    'International Trade',
    'Emerging Economies',
    'Industrial Policy',
    'Global Economic Integration'
  ];

  const careerTimeline = [
    {
      period: '2026 – Present',
      role: 'Professor',
      institution: 'Nalanda University'
    },
    {
      period: 'October 2022 – March 2026',
      role: 'Distinguished Fellow',
      institution: 'Research and Information System for Developing Countries (RIS)'
    },
    {
      period: 'August 2008 – October 2022',
      role: 'Professor',
      institution: 'Research and Information System for Developing Countries (RIS)'
    },
    {
      period: 'August 2003 – August 2008',
      role: 'Fellow',
      institution: 'Research and Information System for Developing Countries (RIS)'
    },
    {
      period: 'August 1991 – August 2003',
      role: 'Research Associate',
      institution: 'Research and Information System for Developing Countries (RIS)'
    },
    {
      period: 'March 1990 – March 1991',
      role: 'Assistant Professor',
      institution: 'Jawaharlal Nehru University'
    },
    {
      period: 'June 1986 – March 1990',
      role: 'Research Associate',
      institution: 'Research and Information System for Developing Countries (RIS)'
    }
  ];

  const education = [
    {
      degree: 'Ph.D.',
      institution: 'Sardar Patel Institute, Ahmedabad / Gujarat University'
    },
    {
      degree: 'M.Phil.',
      institution: 'School of Social Sciences, Jawaharlal Nehru University'
    },
    {
      degree: 'M.A. Economics',
      institution: 'Berhampur University'
    },
    {
      degree: 'B.A. (Hons.) Economics',
      institution: 'Berhampur University'
    }
  ];

  const policyContributions = [
    {
      role: 'Member, Inter-Ministerial Committee on the Action Plan for Improvement of Trade Statistics in India',
      year: '2024'
    },
    {
      role: 'Co-Chair, G20 Trade and Investment Working Group — Academic Track, Indian Presidency',
      year: '2023'
    },
    {
      role: 'Member, Committee on the Draft Policy Framework on India’s Blue Economy',
      year: '2020'
    },
    {
      role: 'Member, India–Mauritius Joint Study Group on an FTA',
      year: ''
    },
    {
      role: 'Member, India–COMESA Joint Study Group on an FTA',
      year: ''
    },
    {
      role: 'Chair, Indian Ocean Rim Academic Group during India’s Presidency of the regional grouping',
      year: '2011'
    },
    {
      role: 'Convener, IOR-ARC Academic Group, Indian Chapter',
      year: '2007–2024'
    },
    {
      role: 'Member, India–Canada Joint Study Group on an FTA',
      year: ''
    }
  ];

  return (
    <div className="flex-grow pt-24 pb-section-gap bg-white">
      {/* Page Header */}
      <header className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop pt-12 pb-12 mb-16 border-b border-outline-variant">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
          <div className="md:col-span-10 lg:col-span-8 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F0F4F8] border border-[#D9E2EC] text-xs font-label-sm text-[#102A43] font-semibold mb-4 w-fit">
              <span className="w-2 h-2 rounded-full bg-[#B28A4A] inline-block"></span>
              <span>Academic Profile &amp; Biography</span>
            </div>
            <h1 className="font-display-lg text-4xl md:text-display-lg text-[#102A43] mb-stack-lg leading-tight font-bold">
              About Professor S. K. Mohanty
            </h1>
            <div className="space-y-4 font-body-lg text-body-lg text-[#1F2933] leading-relaxed">
              <p>
                Professor S. K. Mohanty is an international trade economist and policy scholar specialising in international trade, regional economic integration, industrial policy and development economics.
              </p>
              <p className="text-[#102A43] font-semibold">
                He is currently Professor at Nalanda University and Honorary Chairman &amp; Strategic Advisor at Evenautic Consulting.
              </p>
              <p>
                His academic and policy research spans international trade and investment, WTO and multilateralism, free trade agreements, regionalism, North-South and South-South cooperation, global value chains, technology and employment, agriculture, manufacturing, fisheries, maritime trade and the Blue Economy.
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop w-full">
        {/* Portrait & Current Academic Role */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-gutter mb-section-gap items-start">
        {/* Sticky Portrait Sidebar */}
        <div className="md:col-span-5 lg:col-span-4 sticky top-28 mb-8 md:mb-0">
          <div className="bg-white p-3.5 rounded-xl relative overflow-hidden group shadow-warm-md border border-outline-variant">
            <div className="aspect-[4/5] overflow-hidden rounded-lg bg-surface-container relative">
              <img
                className="w-full h-full object-cover object-top transition-all duration-700 group-hover:scale-105"
                alt="Prof. S.K. Mohanty Portrait"
                src={profPhoto}
              />
            </div>
            <div className="p-4 bg-[#F8FAFC] mt-3 rounded-lg border border-outline-variant">
              <h3 className="font-headline-md text-xl text-[#102A43] font-bold">Prof. S. K. Mohanty</h3>
              <p className="font-body-md text-sm text-[#486581] font-medium mt-0.5">International Trade Economist &amp; Policy Scholar</p>
            </div>
          </div>
          <div className="mt-stack-md flex flex-wrap gap-2">
            <span className="font-label-sm text-xs uppercase text-[#102A43] border border-[#D9E2EC] px-3 py-1.5 rounded-full bg-[#F0F4F8] font-semibold">
              Ph.D. Economics
            </span>
            <a
              href="https://nalandauniv.edu.in/faculties/professor-s-k-mohanty/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-label-sm text-xs uppercase text-[#102A43] border border-[#D9E2EC] px-3 py-1.5 rounded-full bg-[#F0F4F8] font-semibold hover:bg-[#102A43] hover:text-white transition-colors inline-flex items-center gap-1"
            >
              <span>Nalanda University</span>
              <span className="material-symbols-outlined text-xs">open_in_new</span>
            </a>
            <a
              href="https://evenautic.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-label-sm text-xs uppercase text-[#102A43] border border-[#D9E2EC] px-3 py-1.5 rounded-full bg-[#F0F4F8] font-semibold hover:bg-[#102A43] hover:text-white transition-colors inline-flex items-center gap-1"
            >
              <span>Evenautic Consulting</span>
              <span className="material-symbols-outlined text-xs">open_in_new</span>
            </a>
          </div>
        </div>

        {/* Current Academic Role & Education */}
        <div className="md:col-span-7 lg:col-span-7 lg:col-start-6 space-y-stack-lg pt-2 md:pt-0">
          {/* Current Academic Role */}
          <div className="bg-white p-6 md:p-8 rounded-xl border border-outline-variant shadow-warm-xs">
            <span className="font-label-sm text-xs text-[#B28A4A] uppercase tracking-widest block mb-1 font-bold">
              Current Engagement
            </span>
            <h2 className="font-headline-md text-2xl md:text-3xl text-[#102A43] font-bold mb-4">
              Current Academic Role
            </h2>
            <div className="font-body-lg text-body-lg text-[#1F2933] space-y-4 leading-relaxed">
              <p className="font-semibold text-[#102A43]">
                Professor, Nalanda University
              </p>
              <p>
                His current academic engagement includes teaching and research in areas including:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-3">
                {teachingAreas.map((area, i) => (
                  <div key={i} className="flex items-center gap-2 bg-[#F8FAFC] px-3.5 py-2 rounded-lg border border-outline-variant text-sm font-medium text-[#102A43]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#B28A4A] shrink-0"></span>
                    <span>{area}</span>
                  </div>
                ))}
              </div>
              <p className="text-sm md:text-base pt-2 text-[#1F2933]">
                His wider teaching and lecturing experience has included engagement with university students, doctoral researchers, diplomats and professional training programmes. His record includes teaching/supervision at Jawaharlal Nehru University and lectures through programmes associated with RIS, Jamia Millia Islamia, the Institute of Economic Growth, the Indian Institute of Foreign Trade and the Sushma Swaraj Institute of Foreign Service.
              </p>
            </div>
          </div>

          {/* Education */}
          <div className="bg-white p-6 md:p-8 rounded-xl border border-outline-variant shadow-warm-xs">
            <span className="font-label-sm text-xs text-[#B28A4A] uppercase tracking-widest block mb-1 font-bold">
              Academic Background
            </span>
            <h2 className="font-headline-md text-2xl text-[#102A43] font-bold mb-4">
              Education
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {education.map((edu, idx) => (
                <div key={idx} className="p-4 rounded-lg bg-[#F8FAFC] border border-outline-variant">
                  <span className="font-headline-md text-base text-[#102A43] font-bold block mb-1">
                    {edu.degree}
                  </span>
                  <span className="font-body-md text-xs text-[#486581] leading-snug block">
                    {edu.institution}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Academic & Professional Career (Timeline) */}
      <section className="mb-section-gap">
        <div className="mb-8 border-b border-outline-variant pb-4">
          <span className="font-label-sm text-xs text-[#B28A4A] uppercase tracking-widest font-bold block mb-1">
            Professional Trajectory
          </span>
          <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-[#102A43] font-bold">
            Academic &amp; Professional Career
          </h2>
          <p className="font-body-lg text-body-lg text-[#1F2933] max-w-3xl mt-2 leading-relaxed">
            Before joining Nalanda University, Professor Mohanty had a long association with the Research and Information System for Developing Countries (RIS), New Delhi, where he served in a progression of research and academic positions over several decades.
          </p>
        </div>

        <div className="relative timeline-line pl-8 md:pl-12 py-4 space-y-6 max-w-4xl">
          {careerTimeline.map((item, index) => (
            <div key={index} className="relative group">
              <div className="absolute -left-8 md:-left-12 top-2 w-8 h-8 rounded-full bg-white border-2 border-[#102A43] flex items-center justify-center z-10 shadow-warm-xs transition-transform group-hover:scale-110">
                <div className="w-2.5 h-2.5 rounded-full bg-[#102A43]"></div>
              </div>
              <div className="bg-white p-5 md:p-6 rounded-xl border border-outline-variant shadow-warm-xs group-hover:border-[#102A43]/40 transition-all">
                <span className="font-label-sm text-xs text-[#102A43] font-bold bg-[#F0F4F8] border border-[#D9E2EC] px-2.5 py-0.5 rounded inline-block mb-2">
                  {item.period}
                </span>
                <h4 className="font-headline-md text-lg text-[#102A43] font-bold">{item.role}</h4>
                <p className="font-body-md text-sm text-[#486581] mt-0.5">{item.institution}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Research Perspective */}
      <section className="mb-section-gap bg-[#F8FAFC] p-8 md:p-12 rounded-2xl border border-outline-variant">
        <div className="mb-6 border-b border-outline-variant pb-4">
          <span className="font-label-sm text-xs text-[#B28A4A] uppercase tracking-widest font-bold block mb-1">
            Intellectual Framework
          </span>
          <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-[#102A43] font-bold">
            Research Perspective
          </h2>
        </div>
        <div className="space-y-4 font-body-lg text-body-lg text-[#1F2933] max-w-4xl leading-relaxed mb-6">
          <p>
            Professor Mohanty’s work combines empirical economic analysis with broader questions of international trade, regional integration and development.
          </p>
          <p>
            A recurring theme across his research is how changes in trade flows, production systems, technology, regional cooperation and global economic governance affect the development choices available to emerging and developing economies.
          </p>
          <p>
            His research has addressed South Asia, BIMSTEC, IORA, BRICS, IBSA, the GCC, Africa, Latin America and Asia, alongside broader questions concerning the Global South.
          </p>
        </div>
        <div className="flex flex-wrap gap-4 pt-2 border-t border-outline-variant">
          <Link
            to="/research"
            className="inline-flex items-center gap-1.5 text-xs font-label-sm text-[#102A43] font-bold uppercase tracking-wider hover:text-[#B28A4A] transition-colors"
          >
            <span>Explore Research &amp; Publications</span>
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </Link>
          <span className="text-outline-variant hidden sm:inline">•</span>
          <Link
            to="/talks-media"
            className="inline-flex items-center gap-1.5 text-xs font-label-sm text-[#102A43] font-bold uppercase tracking-wider hover:text-[#B28A4A] transition-colors"
          >
            <span>View Talks &amp; Media Engagements</span>
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </Link>
        </div>
      </section>

      {/* Selected Policy & Institutional Contributions */}
      <section className="mb-section-gap">
        <div className="mb-8 border-b border-outline-variant pb-4">
          <span className="font-label-sm text-xs text-[#B28A4A] uppercase tracking-widest font-bold block mb-1">
            Advisory &amp; Policy Leadership
          </span>
          <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-[#102A43] font-bold">
            Selected Policy &amp; Institutional Contributions
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {policyContributions.map((contrib, idx) => (
            <div key={idx} className="bg-white p-5 rounded-xl border border-outline-variant shadow-warm-xs flex flex-col justify-between">
              <p className="font-body-md text-sm md:text-base text-[#102A43] font-medium leading-snug">
                {contrib.role}
              </p>
              {contrib.year && (
                <div className="mt-3 pt-2 border-t border-outline-variant">
                  <span className="font-label-sm text-xs text-[#B28A4A] font-bold">
                    {contrib.year}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="bg-[#F8FAFC] p-5 rounded-xl border border-outline-variant text-sm text-[#1F2933]">
          <p>
            His institutional record also includes work connected with trade in services, technology-intensive trade and national statistical frameworks.
          </p>
        </div>
      </section>

      {/* Academic Correspondence CTA */}
      <section className="bg-[#102A43] text-white rounded-2xl p-8 md:p-12 grid grid-cols-1 md:grid-cols-12 gap-gutter items-center border border-[#1F3D5E] shadow-warm-md">
        <div className="md:col-span-8">
          <h2 className="font-headline-lg text-2xl md:text-3xl text-white mb-stack-sm font-bold">
            Academic &amp; Professional Correspondence
          </h2>
          <p className="font-body-lg text-body-lg text-[#D9E2EC]">
            For scholarly collaborations, policy research dialogues, conference invitations, and institutional engagements.
          </p>
        </div>
        <div className="md:col-span-4 flex justify-start md:justify-end mt-4 md:mt-0">
          <Link
            to="/contact"
            className="inline-flex items-center justify-center bg-white text-[#102A43] font-label-sm text-label-sm px-8 py-4 rounded hover:bg-[#F0F4F8] transition-colors duration-300 font-bold tracking-wider uppercase shadow-warm-md"
          >
            <span>Contact Professor Mohanty</span>
            <span className="material-symbols-outlined ml-2 text-lg">arrow_forward</span>
          </Link>
        </div>
      </section>
      </main>
    </div>
  );
}
