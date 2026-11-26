import React from 'react';

export default function Contact() {
  const correspondenceAreas = [
    {
      title: 'Academic Collaboration',
      description: 'Research collaboration, scholarly exchanges and academic initiatives.',
      icon: 'school'
    },
    {
      title: 'Policy & Institutional Engagement',
      description: 'Policy dialogues, institutional research discussions and economic-policy engagements.',
      icon: 'account_balance'
    },
    {
      title: 'Conferences & Lectures',
      description: 'Academic conferences, seminars, panel discussions and invited lectures.',
      icon: 'record_voice_over'
    },
    {
      title: 'Media Enquiries',
      description: 'Requests relating to international trade, global economic policy, FTAs, regional integration, the Global South, industrial policy and the Blue Economy.',
      icon: 'campaign'
    }
  ];

  const professionalProfiles = [
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/sk-mohanty-716b4b430',
      icon: 'link'
    },
    {
      name: 'Nalanda University',
      url: 'https://nalandauniv.edu.in/faculties/professor-s-k-mohanty/',
      icon: 'school'
    },
    {
      name: 'RIS Profile',
      url: 'https://www.ris.org.in/en/people/professor-sk-mohanty',
      icon: 'library_books'
    },
    {
      name: 'Evenautic Consulting',
      url: 'https://evenautic.com',
      icon: 'public'
    }
  ];

  return (
    <div className="flex-grow pt-24 pb-section-gap bg-white">
      {/* Page Header (Centered) */}
      <header className="max-w-4xl mx-auto px-margin-mobile md:px-margin-desktop pt-12 pb-12 mb-14 border-b border-outline-variant w-full text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F0F4F8] border border-[#D9E2EC] text-xs font-label-sm text-[#102A43] font-semibold mb-4 mx-auto">
          <span className="w-2 h-2 rounded-full bg-[#B28A4A] inline-block"></span>
          <span>ACADEMIC &amp; PROFESSIONAL CORRESPONDENCE</span>
        </div>
        <h1 className="font-display-lg text-4xl md:text-display-lg text-[#102A43] mb-stack-md font-bold">
          Contact
        </h1>
        <p className="font-body-lg text-body-lg text-[#1F2933] leading-relaxed max-w-2xl mx-auto">
          For academic collaboration, policy and institutional engagement, conferences, lectures, media enquiries and other professional correspondence, please contact Professor S. K. Mohanty by email.
        </p>
      </header>

      {/* Main Content Area */}
      <main className="max-w-4xl mx-auto px-margin-mobile md:px-margin-desktop flex flex-col items-center">
        {/* Primary Action: Direct Email Card (Centered) */}
        <section className="mb-16 w-full">
          <div className="bg-white p-6 sm:p-8 md:p-10 rounded-2xl border border-outline-variant shadow-warm-md hover:border-[#102A43]/40 transition-all text-center flex flex-col items-center">
            <span className="font-label-sm text-xs uppercase tracking-widest text-[#B28A4A] font-bold block mb-2">
              Direct Email Correspondence
            </span>
            <a
              href="mailto:profskmohanty@gmail.com"
              className="font-headline-md text-xl sm:text-2xl md:text-3xl lg:text-4xl text-[#102A43] font-bold hover:text-[#B28A4A] transition-colors block mb-2 break-all sm:break-normal"
            >
              profskmohanty@gmail.com
            </a>
            <p className="font-body-md text-sm text-[#1F2933] max-w-md mx-auto mb-6">
              Primary contact channel for all professional, academic, and policy correspondence.
            </p>
            <a
              href="mailto:profskmohanty@gmail.com"
              className="inline-flex items-center justify-center gap-2 bg-[#102A43] text-white px-6 sm:px-8 py-3.5 sm:py-4 rounded-lg font-label-sm text-xs uppercase font-bold hover:bg-[#0A1C2E] transition-all shadow-warm-sm hover:shadow-warm-md w-full sm:w-auto"
            >
              <span>Email Professor Mohanty</span>
              <span className="material-symbols-outlined text-base">arrow_forward</span>
            </a>
          </div>
        </section>

        {/* Current Affiliations (Centered layout) */}
        <section className="mb-16 w-full">
          <div className="mb-8 border-b border-outline-variant pb-4 text-center">
            <span className="font-label-sm text-xs text-[#B28A4A] uppercase tracking-widest font-bold block mb-1">
              Institutional Presence
            </span>
            <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-[#102A43] font-bold">
              Current Affiliations
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter w-full">
            {/* Nalanda University */}
            <div className="bg-white p-6 md:p-8 rounded-2xl border border-outline-variant shadow-warm-xs flex flex-col justify-between text-center items-center">
              <div>
                <span className="font-label-sm text-xs text-[#B28A4A] uppercase font-bold block mb-1">
                  Academic Appointment
                </span>
                <h3 className="font-headline-md text-xl md:text-2xl text-[#102A43] font-bold mb-1">
                  Professor
                </h3>
                <p className="font-body-md text-base text-[#102A43] font-semibold">
                  Nalanda University
                </p>
                <p className="font-body-md text-xs text-[#486581] mt-0.5 mb-6">
                  Rajgir, Bihar, India
                </p>
              </div>
              <div className="pt-4 border-t border-outline-variant w-full">
                <a
                  href="https://nalandauniv.edu.in/faculties/professor-s-k-mohanty/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 text-xs font-label-sm text-[#102A43] font-bold hover:text-[#B28A4A] transition-colors"
                >
                  <span>View Nalanda University Profile</span>
                  <span className="material-symbols-outlined text-sm">open_in_new</span>
                </a>
              </div>
            </div>

            {/* Evenautic Consulting */}
            <div className="bg-white p-6 md:p-8 rounded-2xl border border-outline-variant shadow-warm-xs flex flex-col justify-between text-center items-center">
              <div>
                <span className="font-label-sm text-xs text-[#B28A4A] uppercase font-bold block mb-1">
                  Strategic Advisory
                </span>
                <h3 className="font-headline-md text-xl md:text-2xl text-[#102A43] font-bold mb-1">
                  Honorary Chairman &amp; Strategic Advisor
                </h3>
                <p className="font-body-md text-base text-[#102A43] font-semibold mb-6">
                  Evenautic Consulting
                </p>
              </div>
              <div className="pt-4 border-t border-outline-variant w-full">
                <a
                  href="https://evenautic.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 text-xs font-label-sm text-[#102A43] font-bold hover:text-[#B28A4A] transition-colors"
                >
                  <span>Visit Evenautic Consulting</span>
                  <span className="material-symbols-outlined text-sm">open_in_new</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Areas of Correspondence */}
        <section className="mb-16 w-full">
          <div className="mb-8 border-b border-outline-variant pb-4 text-center">
            <span className="font-label-sm text-xs text-[#B28A4A] uppercase tracking-widest font-bold block mb-1">
              Engagement Scopes
            </span>
            <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-[#102A43] font-bold">
              Areas of Correspondence
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter w-full">
            {correspondenceAreas.map((area, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-xl border border-outline-variant shadow-warm-xs hover:border-[#102A43]/40 transition-all text-center flex flex-col items-center"
              >
                <div className="w-12 h-12 rounded-xl bg-[#F0F4F8] text-[#102A43] flex items-center justify-center mb-3">
                  <span className="material-symbols-outlined text-2xl">{area.icon}</span>
                </div>
                <h3 className="font-headline-md text-lg text-[#102A43] font-bold mb-1.5">
                  {area.title}
                </h3>
                <p className="font-body-md text-sm text-[#1F2933] leading-relaxed">
                  {area.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Professional Profiles (Centered) */}
        <section className="bg-[#F8FAFC] rounded-2xl p-8 md:p-10 border border-outline-variant shadow-warm-xs w-full text-center">
          <div className="mb-6 border-b border-outline-variant pb-3">
            <span className="font-label-sm text-xs text-[#B28A4A] uppercase tracking-widest font-bold block mb-1">
              External Directories
            </span>
            <h2 className="font-headline-lg text-2xl text-[#102A43] font-bold">
              Professional Profiles
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl mx-auto">
            {professionalProfiles.map((profile, index) => (
              <a
                key={index}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white p-4 rounded-xl border border-outline-variant hover:border-[#102A43]/50 transition-all flex items-center justify-between shadow-warm-xs group"
              >
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-[#102A43] text-xl">{profile.icon}</span>
                  <span className="font-headline-md text-sm font-bold text-[#102A43] group-hover:text-[#102A43] transition-colors">
                    {profile.name}
                  </span>
                </div>
                <span className="material-symbols-outlined text-sm text-[#102A43] group-hover:text-[#B28A4A] group-hover:translate-x-0.5 transition-all">
                  arrow_forward
                </span>
              </a>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
