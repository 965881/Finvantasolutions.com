import { useState } from 'react';
import heroBackgroundImage from '../assets/images/automation_workflow_contrast_1798641054274.jpg';
import { WHO_WE_SUPPORT } from '../data/servicesData';

export default function HeroSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="top"
      className="relative pt-14 pb-16 sm:pt-20 sm:pb-20 lg:pt-24 lg:pb-24 overflow-hidden bg-[#0B0818] text-white"
    >
      {/* Full-bleed contrasting workflow background image */}
      {!imageError && (
        <img
          src={heroBackgroundImage}
          alt="Abstract dark glass and glowing violet, coral, and amber pathways representing accounting and business process automation"
          width={1376}
          height={768}
          fetchPriority="high"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center opacity-75 scale-[1.02]"
        />
      )}

      {/* Measured contrast scrims so white text stays crisp while glowing pathways shine through */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B0818]/95 via-[#110D24]/82 to-[#1B1245]/52"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0818]/90 via-transparent to-[#0B0818]/50"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-[520px] h-[520px] rounded-full bg-[#E8436A]/20 blur-[110px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-3xl animate-subtle-rise">
          <p className="font-sans text-sm sm:text-[15px] font-medium tracking-[0.015em] leading-relaxed mb-4">
            <span className="text-[#E2DCF3]">finvantasolutions.com</span>
            <span aria-hidden="true" className="mx-2.5 text-white/40">
              ·
            </span>
            <span className="text-[#FBBF24]">Business Process Automation</span>
          </p>

          <h1
            className="font-display font-extrabold tracking-tight text-white leading-[1.08]"
            style={{
              fontSize: 'clamp(2.45rem, 5vw, 4.15rem)',
              textWrap: 'balance',
            }}
          >
            Automate Your Business.{' '}
            <span className="bg-gradient-to-r from-[#FF7597] via-[#E8436A] to-[#FBBF24] bg-clip-text text-transparent">
              Focus on What Matters.
            </span>
          </h1>

          {/* Signature coral-to-amber hairline rule */}
          <div
            className="w-16 h-[3px] bg-gradient-to-r from-[#4F46E5] via-[#E8436A] to-[#FBBF24] rounded-full my-6"
            aria-hidden="true"
          />

          <p className="font-sans text-base sm:text-lg font-normal text-[#EAE5F5] leading-relaxed max-w-[60ch]">
            We help businesses eliminate repetitive manual work through AI-powered
            automation, intelligent workflows and business process integration.
          </p>

          <div className="mt-6 pt-6 border-t border-white/15 max-w-[60ch]">
            <h2 className="font-sans text-sm sm:text-[15px] font-medium tracking-[0.015em] text-[#FBBF24] mb-2">
              Services We Provide
            </h2>
            <p className="font-sans text-base sm:text-lg font-normal text-[#EAE5F5] leading-relaxed">
              Practical digital solutions for accounting firms and growing businesses.
              We help streamline operations through accounting automation, insightful
              reporting, custom software and website solutions.
            </p>
          </div>
        </div>

        {/* Clean typographic Who We Support row */}
        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
          <span className="font-sans text-sm font-medium text-[#FBBF24] whitespace-nowrap shrink-0">
            Who We Support
          </span>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 font-sans text-sm font-medium text-[#F3F0FA]">
            {WHO_WE_SUPPORT.map((group, idx) => (
              <span key={group} className="inline-flex items-center gap-3">
                <span>{group}</span>
                {idx < WHO_WE_SUPPORT.length - 1 && (
                  <span aria-hidden="true" className="text-white/35 font-normal">
                    ·
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
