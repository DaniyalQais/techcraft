import React from 'react';
import { motion } from 'framer-motion';

const Partnerships: React.FC = () => {
  const logos = [
    { name: 'Nordic Start Labs', country: '🇸🇪 Sweden' },
    { name: 'Berlin Tech Studio', country: '🇩🇪 Germany' },
    { name: 'Paris Innovators', country: '🇫🇷 France' },
    { name: 'Lisbon Foundry', country: '🇵🇹 Portugal' },
    { name: 'Toronto Seed Co', country: '🇨🇦 Canada' },
    { name: 'Sydney Beta Hub', country: '🇦🇺 Australia' },
  ];

  const benefits = [
    'White‑label development for your clients',
    'Flexible engagement: fixed‑price or retainer',
    'Timezone overlap and async-friendly delivery',
    'Clean code, reviews, and documentation',
    'Direct Slack/Teams collaboration',
    'NDA and IP protection guaranteed',
  ];

  return (
    <section id="partners" className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 sm:opacity-10 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(circle at 25% 25%, #3b82f6 1px, transparent 1px),\n               radial-gradient(circle at 75% 75%, #8b5cf6 1px, transparent 1px)',
            backgroundSize: '22px 22px',
            backgroundPosition: '0 0, 11px 11px',
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-10 sm:mb-14 lg:mb-16">
          <div className="inline-block px-3 py-1.5 sm:px-4 sm:py-2 bg-primary-100 text-primary-700 rounded-full text-xs sm:text-sm font-semibold mb-4">
            🤝 Agency Partnerships
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Trusted by Startup Tech Companies Worldwide
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-2">
            We collaborate with foreign startup tech companies as their outsourced web development partner. You bring the
            client and product vision—we deliver the design and engineering execution under your brand.
          </p>
        </div>

        {/* Logos / Companies */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6 lg:gap-8 items-center mb-12 sm:mb-16">
          {logos.map((l, i) => (
            <div
              key={i}
              className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 p-4 sm:p-6 text-center border border-gray-100"
            >
              <div className="text-lg sm:text-xl">{l.country}</div>
              <div className="mt-1 text-sm sm:text-base font-semibold text-gray-800 truncate">{l.name}</div>
            </div>
          ))}
        </div>

        {/* What partners get */}
        <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-10 items-start mb-12 sm:mb-16">
          <div className="bg-gradient-to-br from-primary-50 to-primary-100 rounded-2xl p-6 sm:p-8">
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">How We Work With You</h3>
            <p className="text-gray-700 leading-relaxed">
              We embed seamlessly into your process as a white‑label partner. From discovery, estimates, and sprint planning to
              development, QA, and deployment—we handle delivery while you manage the client relationship.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="bg-white text-primary-700 px-3 py-1 rounded-full text-xs font-semibold border border-primary-200">
                Frontend: React + Tailwind
              </span>
              <span className="bg-white text-primary-700 px-3 py-1 rounded-full text-xs font-semibold border border-primary-200">
                Backend: FastAPI/Django
              </span>
              <span className="bg-white text-primary-700 px-3 py-1 rounded-full text-xs font-semibold border border-primary-200">
                Hosting: Vercel / AWS / Render
              </span>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 border border-gray-100">
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">Why Partner With Us</h3>
            <ul className="space-y-3">
              {benefits.map((b, i) => (
                <li key={i} className="flex items-start text-gray-700">
                  <span className="text-green-600 mr-3 mt-1">✓</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-8 sm:p-10 text-white">
            <h3 className="text-2xl sm:text-3xl font-bold mb-3">Have a project to outsource?</h3>
            <p className="text-white/90 max-w-2xl mx-auto mb-6">
              Let’s collaborate. We’ll deliver on time, within scope, and under your brand.
            </p>
            <a
              href="#contact"
              className="inline-block bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-6 rounded-lg transition-colors duration-200 shadow-lg text-sm sm:text-base"
            >
              Discuss Partnership
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Partnerships;
