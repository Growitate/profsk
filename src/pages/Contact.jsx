import React, { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    inquiryType: 'Strategic Policy Advisory',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [activeFaq, setActiveFaq] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setSubmitted(true);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const faqs = [
    {
      q: 'How can I schedule a strategic policy consultation with Prof. Mohanty?',
      a: 'You can submit the consultation request form on this page or call the direct contact line at 9650562574. Our team will review the scope of engagement and respond within 1-2 business days.'
    },
    {
      q: 'Is Prof. Mohanty available for keynote addresses and international panels?',
      a: 'Yes, Professor Mohanty regularly delivers keynotes and participates in panels on International Trade, WTO issues, Regional Economic Integration, and the Blue Economy.'
    },
    {
      q: 'How can researchers request offprints or research collaboration?',
      a: 'Academic researchers and policy analysts can send an offprint request specifying the publication title or topic of interest via the contact form.'
    }
  ];

  return (
    <main className="flex-grow pt-28 pb-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full">
      {/* Header */}
      <section className="mb-12 border-b border-outline-variant/30 pb-8">
        <span className="font-label-sm text-label-sm text-primary uppercase tracking-widest block mb-3">
          Direct Line & Inquiries
        </span>
        <h1 className="font-display-lg text-4xl md:text-display-lg text-on-surface mb-4">
          Contact &amp; Consultations
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl leading-relaxed">
          For policy advisories, institutional engagements, keynote lectures, or academic research inquiries.
        </p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter mb-section-gap">
        {/* Contact Details & Direct Line Card */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass-panel p-8 rounded-xl border border-outline-variant/30">
            <span className="font-label-sm text-xs text-primary uppercase tracking-widest block mb-2">
              Direct Contact Line
            </span>
            <h3 className="font-headline-md text-2xl text-on-surface font-semibold mb-4">
              Get in Touch Directly
            </h3>
            
            <div className="space-y-6 mt-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded bg-primary/10 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-primary text-xl">phone</span>
                </div>
                <div>
                  <span className="font-label-sm text-xs text-on-surface-variant uppercase">Phone</span>
                  <a href="tel:9650562574" className="font-body-lg text-xl text-primary font-semibold block hover:underline">
                    9650562574
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded bg-primary/10 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-primary text-xl">location_city</span>
                </div>
                <div>
                  <span className="font-label-sm text-xs text-on-surface-variant uppercase">Academic Office</span>
                  <p className="font-body-md text-sm text-on-surface font-medium">Nalanda University</p>
                  <p className="font-body-md text-xs text-on-surface-variant">Rajgir, Bihar, India</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded bg-primary/10 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-primary text-xl">business_center</span>
                </div>
                <div>
                  <span className="font-label-sm text-xs text-on-surface-variant uppercase">Strategic Advisory</span>
                  <p className="font-body-md text-sm text-on-surface font-medium">Evenautic Consulting</p>
                  <p className="font-body-md text-xs text-on-surface-variant">Honorary Chairman & Strategic Advisor</p>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card p-6 rounded-xl">
            <h4 className="font-headline-md text-lg text-on-surface font-semibold mb-2">Office Hours & Availability</h4>
            <p className="font-body-md text-sm text-on-surface-variant leading-relaxed">
              Consultation slots are arranged by appointment. Priority is given to governmental advisories, multilateral organizations, and academic invitations.
            </p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7">
          <div className="glass-panel p-8 md:p-10 rounded-xl border border-outline-variant/30">
            <h3 className="font-headline-md text-2xl text-on-surface font-semibold mb-2">
              Send a Message
            </h3>
            <p className="font-body-md text-sm text-on-surface-variant mb-6">
              Fill out the form below and we will respond to your inquiry promptly.
            </p>

            {submitted ? (
              <div className="bg-primary/10 border border-primary/40 rounded-lg p-8 text-center space-y-4 animate-in fade-in duration-300">
                <span className="material-symbols-outlined text-5xl text-primary">check_circle</span>
                <h4 className="font-headline-md text-2xl text-on-surface font-semibold">Thank You</h4>
                <p className="font-body-md text-on-surface-variant max-w-md mx-auto">
                  Your message has been received successfully. We will get back to you shortly regarding your consultation request.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: '', email: '', organization: '', inquiryType: 'Strategic Policy Advisory', message: '' });
                  }}
                  className="bg-[#F5F5F7] text-primary-container px-6 py-2.5 rounded font-label-sm text-xs uppercase font-semibold hover:bg-white transition-all mt-4"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-label-sm text-xs text-on-surface uppercase mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Dr. Jane Doe"
                      className="w-full bg-surface-container-high/60 border border-outline-variant/50 rounded p-3 text-on-surface placeholder:text-outline/60 focus:outline-none focus:border-primary transition-colors text-sm"
                    />
                  </div>
                  <div>
                    <label className="block font-label-sm text-xs text-on-surface uppercase mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="jane.doe@organization.org"
                      className="w-full bg-surface-container-high/60 border border-outline-variant/50 rounded p-3 text-on-surface placeholder:text-outline/60 focus:outline-none focus:border-primary transition-colors text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-label-sm text-xs text-on-surface uppercase mb-2">
                      Organization / Institution
                    </label>
                    <input
                      type="text"
                      name="organization"
                      value={formData.organization}
                      onChange={handleChange}
                      placeholder="Ministry, Think Tank, University..."
                      className="w-full bg-surface-container-high/60 border border-outline-variant/50 rounded p-3 text-on-surface placeholder:text-outline/60 focus:outline-none focus:border-primary transition-colors text-sm"
                    />
                  </div>
                  <div>
                    <label className="block font-label-sm text-xs text-on-surface uppercase mb-2">
                      Inquiry Type
                    </label>
                    <select
                      name="inquiryType"
                      value={formData.inquiryType}
                      onChange={handleChange}
                      className="w-full bg-surface-container-high/90 border border-outline-variant/50 rounded p-3 text-on-surface focus:outline-none focus:border-primary transition-colors text-sm"
                    >
                      <option value="Strategic Policy Advisory">Strategic Policy Advisory</option>
                      <option value="Keynote Address / Panel">Keynote Address / Panel</option>
                      <option value="Academic Collaboration">Academic Collaboration</option>
                      <option value="Media Inquiry">Media Inquiry</option>
                      <option value="General Inquiry">General Inquiry</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-label-sm text-xs text-on-surface uppercase mb-2">
                    Message / Proposal *
                  </label>
                  <textarea
                    name="message"
                    required
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Please outline the nature of your inquiry or consultation request..."
                    className="w-full bg-surface-container-high/60 border border-outline-variant/50 rounded p-3 text-on-surface placeholder:text-outline/60 focus:outline-none focus:border-primary transition-colors text-sm"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#F5F5F7] text-primary-container py-4 rounded font-label-sm text-sm uppercase tracking-wider font-semibold hover:bg-white transition-all shadow-lg"
                >
                  Submit Inquiry Request
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* FAQ Accordion */}
      <section className="glass-panel p-8 rounded-xl border border-outline-variant/30">
        <h3 className="font-headline-md text-2xl text-on-surface font-semibold mb-6">
          Frequently Asked Questions
        </h3>
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="border-b border-outline-variant/20 pb-4">
              <button
                onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                className="w-full text-left flex justify-between items-center py-2 font-headline-md text-lg text-on-surface hover:text-primary transition-colors font-semibold"
              >
                <span>{faq.q}</span>
                <span className="material-symbols-outlined text-primary text-xl">
                  {activeFaq === idx ? 'expand_less' : 'expand_more'}
                </span>
              </button>
              {activeFaq === idx && (
                <p className="font-body-md text-sm text-on-surface-variant pt-2 leading-relaxed animate-in fade-in duration-200">
                  {faq.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
